"""Draws the free wallpapers in this folder. Needs Python with Pillow and numpy:  python free/draw.py [id ...]"""
import base64, io, json, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1920, 1080
HERE = os.path.dirname(os.path.abspath(__file__))
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)


def rgb(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def sky(*stops):
    ys, cs = zip(*stops); y = np.linspace(0, 1, H)
    return np.repeat(np.stack([np.interp(y, ys, [rgb(c)[k] for c in cs]) for k in range(3)], 1)[:, None], W, 1).astype(np.float32)


def fbm(r, cols, rows, octaves=5, fall=.5):
    out = np.zeros((H, W), np.float32); amp = tot = 1.
    for o in range(octaves):
        g = r.random((max(2, int(rows * 2 ** o)) + 3, max(2, int(cols * 2 ** o)) + 3)).astype(np.float32)
        out += amp * np.asarray(Image.fromarray(g).resize((W, H), Image.BICUBIC)); tot += amp if o else 0; amp *= fall
    return out / tot


def line(r, n, octaves=7, fall=.5):
    x = np.linspace(0, 1, W); out = np.zeros(W); amp = tot = 1.
    for o in range(octaves):
        k = int(n * 2 ** o) + 3; p = r.random(k); t = x * (k - 1); i = np.minimum(t.astype(int), k - 2); f = t - i
        f = f * f * (3 - 2 * f); out += amp * (p[i] * (1 - f) + p[i + 1] * f); tot += amp if o else 0; amp *= fall
    return out / tot * 2 - 1


def mix(a, c, m): m = np.clip(m, 0, 1)[..., None]; return a * (1 - m) + (rgb(c) if isinstance(c, str) else c) * m
def glow(a, x, y, r, c, k): return a + rgb(c) * (k * np.exp(-(((X - x * W) ** 2 + (Y - y * H) ** 2) / (r * H) ** 2)))[..., None]
def disc(a, x, y, r, c, soft=1.5): return mix(a, c, (r * H - np.hypot(X - x * W, Y - y * H)) / soft + .5)


def clouds(a, r, c, low, high, k=.8, cover=.5, cols=2, rows=6):
    n = fbm(r, cols, rows, 6, .55); y = Y / H; band = np.clip((y - low) / .1, 0, 1) * np.clip((high - y) / .1, 0, 1)
    return mix(a, c, np.clip((n - cover) * 5, 0, 1) * band * k)


def ridge(a, top, c, foot=None, fade=.3):
    d = Y / H - top[None]; m = np.clip(d * H + .5, 0, 1)
    body = rgb(c)[None, None] if foot is None else rgb(c) + (rgb(foot) - rgb(c)) * np.clip(d / fade, 0, 1)[..., None]
    return a * (1 - m[..., None]) + body * m[..., None]


def pines(r, top, count, lo, hi):
    """Adds a line of fir trees to a ridge."""
    base = top; top = top.copy(); xs = np.arange(W)
    for _ in range(count):
        x = r.integers(0, W); h = r.uniform(lo, hi) * H; w = h * r.uniform(.2, .28); d = np.abs(xs - x); near = d < w
        t = 1 - d[near] / w; jag = .055 * np.sin(t * 34 + r.uniform(0, 6))
        top[near] = np.minimum(top[near], base[x] - np.clip(t ** 1.15 + jag * (1 - t), 0, 1) * h / H + .008)
    return top


def stars(a, r, n, below=.6):
    im = Image.new('L', (W, H)); d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y, s = r.uniform(0, W), r.uniform(0, below * H), r.choice([.6, .9, 1.4], p=[.7, .24, .06])
        d.ellipse([x - s, y - s, x + s, y + s], fill=int(r.uniform(70, 240)))
    return a + (np.asarray(im, np.float32) / 255 * .85)[..., None]


def water(a, level, c, r, k=.45, wave=10):
    l = int(level * H); n = H - l; y = np.arange(n); shift = np.sin(y[:, None] ** .8 * .9 + line(r, 5)[None] * 5) * (y[:, None] / n) * wave
    src = np.clip(l - 1 - y[:, None] * .9 + shift * .6, 0, l - 1).astype(int); xs = np.clip(np.arange(W)[None] + shift, 0, W - 1).astype(int)
    a = a.copy(); f = a[src, xs]; a[l:] = f * (1 - k) + rgb(c) * k
    return a


def field(a, r, start, colours, n, size=9):
    """Flowers, small and dense far away, large and sparse close up."""
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for t in np.sort(r.random(n) ** 1.7):
        y = (start + (1.04 - start) * t) * H; x = r.uniform(-20, W + 20); s = .8 + t * size * r.uniform(.6, 1.2)
        c = rgb(colours[r.integers(len(colours))]) * r.uniform(.6, 1.05) * (.95 - .45 * t); col = tuple(int(v) for v in np.clip(c, 0, 1) * 255)
        if s > 3:
            d.line([x, y, x + r.uniform(-3, 3), y + s * 5], fill=(34, 24, 32), width=max(1, int(s / 5)))
            for q in range(5): u = q * 1.257 + x; px, py = x + np.cos(u) * s * .62, y + np.sin(u) * s * .4; d.ellipse([px - s * .55, py - s * .4, px + s * .55, py + s * .4], fill=col)
        else: d.ellipse([x - s, y - s * .6, x + s, y + s * .6], fill=col)
    return np.asarray(im, np.float32) / 255


def city(a, r, base, lo, hi, c, light=None, wide=(35, 110), lit=.25):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im); x = -20; col = tuple(int(v * 255) for v in rgb(c))
    while x < W:
        w = int(r.integers(*wide)); h = r.uniform(lo, hi) * H * r.uniform(.6, 1); t = base * H - h; d.rectangle([x, t, x + w, H], fill=col)
        if r.random() < .25: d.line([x + w / 2, t, x + w / 2, t - h * .16], fill=col, width=3)
        if light:
            for wy in range(int(t) + 10, int(base * H) - 6, 13):
                for wx in range(x + 7, x + w - 8, 11):
                    if r.random() < lit: d.rectangle([wx, wy, wx + 4, wy + 6], fill=tuple(int(v * 255 * r.uniform(.45, 1)) for v in rgb(light[r.integers(len(light))])))
        x += w + int(r.integers(-6, 10))
    return np.asarray(im, np.float32) / 255


def fall(a, r, n, length, slant, k, dots=False):
    im = Image.new('L', (W, H)); d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y, s = r.uniform(0, W), r.uniform(0, H), r.random()
        if dots: q = 1 + s ** 4 * 5; d.ellipse([x - q, y - q, x + q, y + q], fill=int(90 + 130 * (1 - s)))
        else: d.line([x, y, x - slant * s * length, y + s * length], fill=int(50 + 120 * s), width=1 + int(s > .9))
    return a + (np.asarray(im.filter(ImageFilter.GaussianBlur(.7)), np.float32) / 255 * k)[..., None]


def finish(a, r, grain=.012, edge=.25):
    v = 1 - edge * np.clip(np.hypot((X / W - .5) * 1.1, Y / H - .5) - .25, 0, 1) ** 1.5 * 2
    return a * v[..., None] + r.normal(0, grain, (H, W, 1))


def pink(r):
    a = sky((0, '#352a4c'), (.25, '#7d4a70'), (.45, '#e08a90'), (.58, '#ffc9a6'), (1, '#ffc9a6')); a = glow(a, .62, .55, .4, '#ff9a80', .35)
    a = clouds(a, r, '#f7a3a5', .02, .5, .75, .5); a = clouds(a, r, '#54365f', 0, .36, .6, .55); a = disc(a, .62, .53, .035, '#fff0d8', 3)
    for b, m, c, f in ((.56, .05, '#b26c86', '#e8a09a'), (.6, .035, '#7a466a', '#b5718a')): a = ridge(a, b + m * line(r, 3), c, f, .1)
    a = ridge(a, pines(r, .635 + .012 * line(r, 3), 110, .02, .085), '#40284a', '#573450', .15); a = ridge(a, .665 + .012 * line(r, 2), '#6b3f5d', '#2a1a2c', .33)
    return field(a, r, .67, ['#ffd7dc', '#f7a9b6', '#ffe9e4', '#e88ca3', '#fff6ef'], 9000, 7)


def harbour(r):
    a = sky((0, '#071329'), (.35, '#103a63'), (.6, '#3f93bd'), (1, '#3f93bd')); a = clouds(a, r, '#0a1f3d', 0, .5, .8, .45); a = glow(a, .4, .6, .35, '#6fd3ff', .3)
    a = city(a, r, .66, .1, .3, '#1c527c'); a = city(a, r, .66, .08, .24, '#0f3153', ['#bfeaff', '#ffe2b0', '#7fd0ff'], lit=.2); a = city(a, r, .665, .03, .13, '#081b33', ['#ffd9a0', '#d8f3ff'], (50, 160), .16)
    return fall(water(a, .665, '#0a2947', r, .4, 14), r, 900, 70, .18, .3)


def pinewood(r):
    a = sky((0, '#0b120f'), (.5, '#1d2f28'), (1, '#2c463b')); a = glow(a, .5, .4, .45, '#3e6855', .28)
    for i, c in enumerate(('#263d34', '#1b2e27', '#12201b', '#0a1310')): a = ridge(a, pines(r, .5 + i * .13 + .03 * line(r, 3), 90 - i * 16, .1 + i * .04, .22 + i * .08), c, ('#3a5a4c', '#2a4539', '#1b2e27', '#080e0c')[i], .25)
    return a


def deepwood(r):
    a = sky((0, '#0c1420'), (.5, '#20405a'), (1, '#4a7a8c')); a = stars(a, r, 500, .4); a = disc(a, .7, .2, .05, '#eaf4ff', 2); a = glow(a, .7, .2, .22, '#8fc0e0', .35)
    for i, c in enumerate(('#2b5064', '#1b3a4c', '#102736', '#081722')): a = ridge(a, pines(r, .56 + i * .12 + .04 * line(r, 3), 100 - i * 18, .07 + i * .04, .16 + i * .09), c, ('#4a7688', '#2f5468', '#183444', '#060f17')[i], .22)
    return a


def ink(r):
    a = sky((0, '#f4f1ea'), (1, '#e9e4da')); a = disc(a, .7, .27, .085, '#c8402f', 2)
    for i, (b, m) in enumerate(((.5, .2), (.62, .16), (.76, .15), (.93, .1))):
        t = b + m * line(r, 4 + i, 8, .53); d = Y / H - t[None]; wash = np.clip(1 - d / (.2 + .03 * i), 0, 1) ** 1.6 * (d > 0); n = fbm(r, 8, 8, 5, .6)
        a = mix(a, '#ece7dd', (d > 0) * .85); a = mix(a, '#1b1b1e', wash * (.2 + .24 * i) * (.6 + n * .8))
    return mix(a, '#8c8579', np.clip(fbm(r, 60, 40, 3) - .62, 0, 1) * .5)


def redsun(r):
    a = sky((0, '#12070c'), (.5, '#5c0f1d'), (.75, '#d2331f'), (1, '#ff7a2a')); a = disc(a, .4, .5, .27, '#ffb43a', 2); a = glow(a, .4, .5, .5, '#ff4a1c', .3)
    for i in range(6): m = (np.abs(Y / H - (.52 + i * .042)) < .003 + i * .0022); a = mix(a, '#a11f1c', m * (np.hypot(X - .4 * W, Y - .5 * H) < .27 * H))
    for b, m, n, c in ((.7, .09, 7, '#6d1420'), (.8, .1, 6, '#3a0b16'), (.92, .09, 5, '#14060b')): a = ridge(a, b + m * line(r, n, 6, .45), c)
    return a


def bluesky(r):
    a = sky((0, '#1f6fc4'), (.6, '#7cc0ee'), (1, '#d8eef8')); a = clouds(a, r, '#ffffff', .1, 1.1, .95, .5, 3, 4); a = clouds(a, r, '#b9d5ea', .4, 1.1, .5, .55, 3, 5)
    return ridge(a, .93 + .03 * line(r, 3), '#3d8a5c', '#256246', .1)


def bigsun(r):
    a = sky((0, '#2b1a4a'), (.4, '#a0407a'), (.62, '#ff8f5a'), (1, '#ffd08a')); a = disc(a, .5, .5, .2, '#fff0c0', 3); a = glow(a, .5, .5, .4, '#ff9050', .35); a = clouds(a, r, '#8a3470', .1, .6, .6, .54)
    a = ridge(a, .63 + .03 * line(r, 5), '#5c2a5c', '#8a4068', .1); return water(a, .68, '#4a2458', r, .3, 18)


def cloudsea(r):
    a = sky((0, '#35508a'), (.35, '#92a6d6'), (.55, '#ffd9c4'), (1, '#f4dfe4')); a = glow(a, .25, .47, .4, '#ffc9a0', .35); a = ridge(a, .5 + .12 * line(r, 4), '#6878a8', '#d6c8d8', .16)
    for i in range(6): a = ridge(a, .56 + i * .075 + .028 * line(r, 5 + i, 6, .55), ('#f6e4e4', '#e6d8e6', '#f8ebe8', '#dcd2e6', '#f3e6ea', '#cfc8e2')[i], ('#d5c6da', '#c6bcd8', '#dccfdf', '#b9b2d4', '#cfc6de', '#aaa6ce')[i], .12)
    return clouds(a, r, '#ffffff', .52, 1.1, .45, .5, 3, 9)


def mist(r):
    a = sky((0, '#8fb4b8'), (.5, '#cfe0da'), (1, '#e4ece4'))
    for i, c in enumerate(('#a2c2c2', '#80aaac', '#5b8b8f', '#386a70', '#1d4a51')): a = ridge(a, .36 + i * .12 + (.13 - i * .012) * line(r, 3 + i), c, ('#d5e4de', '#c4d9d4', '#a8c6c2', '#6f9c9c', '#143a40')[i], .2)
    return a


def valley(r):
    a = sky((0, '#e8c8a0'), (.5, '#f6e2c0'), (1, '#f0dcc0')); a = disc(a, .72, .28, .045, '#fffaf0', 4); a = glow(a, .72, .28, .4, '#ffd9a0', .2)
    for i, c in enumerate(('#c9b89a', '#a3a283', '#74845f', '#47603f', '#24391f')): t = .42 + i * .125 + (.1 - i * .01) * line(r, 3 + i); a = ridge(a, pines(r, t, 60, .03, .02 + i * .03) if i > 2 else t, c, ('#f2dfc0', '#e4d3b0', '#c5c096', '#7d8f62', '#172713')[i], .17)
    return a


def snow(r):
    a = sky((0, '#c3d4e2'), (.5, '#e9eff3'), (1, '#f4f6f8')); a = disc(a, .3, .27, .05, '#ffffff', 6)
    for b, m, c, f in ((.5, .07, '#c2d0dc', '#e9eff3'), (.56, .05, '#a3b6c6', '#dde6ed')): a = ridge(a, b + m * line(r, 5), c, f, .1)
    a = ridge(a, pines(r, .62 + .01 * line(r, 4), 34, .03, .1), '#5f788b', '#a9bccb', .1); a = water(a, .645, '#e6edf2', r, .55, 8)
    a = ridge(a, .87 + .035 * line(r, 3, 4), '#f9fbfc', '#d8e2ea', .16); return fall(a, r, 420, 0, 0, .3, True)


def lights(r):
    a = sky((0, '#0d0a24'), (.45, '#33205c'), (.7, '#a14a86'), (1, '#e88a7c')); a = stars(a, r, 420, .4); a = clouds(a, r, '#5a2e74', .2, .65, .5, .52)
    a = city(a, r, .9, .2, .5, '#4a2a68', ['#f7a8c8', '#ffcf9a'], lit=.05); a = city(a, r, .95, .15, .42, '#2a1a48', ['#ffd590', '#ff9ac0', '#9fdcff'], lit=.2)
    return city(a, r, 1.05, .1, .32, '#120c26', ['#ffcf80', '#ff86b0', '#8fe0ff'], (60, 170), .2)


def liquid(r):
    n = fbm(r, 2, 1.5, 3, .4); m = fbm(r, 2, 2, 3, .4); v = np.sin(n * 13 + m * 6 + X / W * 2) * .5 + .5; a = mix(sky((0, '#1a1036'), (1, '#0d2a52')), '#6a3fd0', v ** 2 * .8)
    a = mix(a, '#ff7ac0', np.sin(n * 13 + m * 9 + 1) ** 8 * .7); return mix(a, '#8fe6ff', np.sin(n * 11 - m * 9) ** 24 * .75)


def foggy(r):
    a = sky((0, '#c9d3d2'), (1, '#dfe5e2'))
    for i, c in enumerate(('#b3c1bf', '#8fa3a0', '#5f7773', '#2f4642')): a = ridge(a, pines(r, .5 + i * .13 + .05 * line(r, 3), 80 - i * 16, .08 + i * .03, .17 + i * .07), c, ('#dbe2df', '#cbd6d3', '#a3b5b1', '#1d312e')[i], .24)
    return a


def meadow(r):
    a = sky((0, '#3a3560'), (.35, '#b0587a'), (.58, '#ffb070'), (1, '#ffd9a0')); a = clouds(a, r, '#ffc890', .1, .5, .6, .52); a = disc(a, .3, .55, .05, '#fff4d0', 3); a = glow(a, .3, .55, .4, '#ff9a50', .3)
    a = ridge(a, .6 + .05 * line(r, 3), '#8a4a60', '#c87860', .1); a = ridge(a, .68 + .02 * line(r, 2), '#7a5030', '#2c1a18', .33); return field(a, r, .69, ['#ffd070', '#ffb84a', '#fff0b8', '#f08848'], 7000, 7)


def rings(r):
    n = fbm(r, 2, 1.2, 3, .4); d = np.hypot(X - .62 * W, Y - .42 * H) / H + n * .5; v = np.sin(d * 46) * .5 + .5
    a = mix(sky((0, '#16060c'), (1, '#2c0812')), '#d6263a', v ** 3 * np.clip(1.5 - d * 1.1, 0, 1)); return mix(a, '#ffb0a0', v ** 26 * np.clip(1.3 - d * 1.1, 0, 1))


def waves(r):
    a = sky((0, '#1c9be6'), (1, '#0f7fd0')); a = disc(a, .68, .34, .15, '#a8f0d8', 2)
    for i, c in enumerate(('#1787d6', '#2a63ae', '#2c4a88', '#2a3264', '#211f42')): a = ridge(a, .42 + i * .125 + (.13 - .012 * i) * line(r, 2 + i * .6, 2), c)
    return a


def dunes(r):
    a = sky((0, '#1c1a19'), (.6, '#5a5551'), (1, '#6b645e')); a = glow(a, .75, .4, .5, '#8a8078', .3)
    for i, (hi, lo) in enumerate((('#7d756e', '#3b3734'), ('#b0a59b', '#24211f'), ('#8c8279', '#121010'), ('#4a443f', '#070606'))): a = ridge(a, .48 + i * .13 + .12 * line(r, 2, 3, .3), hi, lo, .13 + i * .03)
    return a


def cableroom(r):
    a = sky((0, '#0b0e1c'), (.5, '#1c2444'), (1, '#090b16')); a = glow(a, .5, .5, .45, '#4a64b0', .38)
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for x in range(0, W, 160):
        for y in range(330, 860, 132):
            if abs(x + 70 - W / 2) < 260: continue
            v = r.uniform(.6, 1.2); d.rounded_rectangle([x + 6, y, x + 150, y + 122], 6, fill=tuple(int(q * v) for q in (26, 33, 60)), outline=(12, 15, 30), width=3)
            for q in range(int(r.integers(2, 7))): c = [(255, 96, 72), (120, 190, 255), (255, 200, 120), (90, 230, 200)][r.integers(4)]; lx = x + 20 + q * 18; d.ellipse([lx, y + 16, lx + 6, y + 22], fill=c)
            for q in range(4): d.line([x + 20, y + 50 + q * 15, x + 134, y + 50 + q * 15], fill=(14, 18, 36), width=4)
    d.polygon([(0, H), (W, H), (W * .68, 860), (W * .32, 860)], fill=(14, 18, 34))
    for depth in range(3):
        for _ in range(16):
            x1, x2, sag = r.uniform(-200, W + 200), r.uniform(-200, W + 200), r.uniform(120, 480 + depth * 130); t = np.linspace(0, 1, 70)
            d.line(list(zip(x1 + (x2 - x1) * t, -20 + sag * 4 * t * (1 - t))), fill=[(30, 38, 70), (17, 21, 42), (6, 7, 15)][depth], width=int(r.uniform(4, 9 + depth * 7)), joint='curve')
    return np.asarray(im, np.float32) / 255


def beam(r):
    a = sky((0, '#0a0207'), (1, '#1b040c')); n = fbm(r, 3, 3, 5)
    for x, w, k in ((.3, .035, .5), (.46, .11, 1.), (.7, .05, .7)): d = np.abs((X / W - x) - (Y / H - .5) * .55); a = a + rgb('#ff3048') * (k * np.exp(-(d / w) ** 4) * (.35 + .65 * n) * (1.1 - .5 * Y / H))[..., None]
    for i, c in enumerate(('#4a0a18', '#26060e', '#0c0206')): a = ridge(a, pines(r, .7 + i * .1 + .03 * line(r, 3), 70 - i * 12, .06 + i * .03, .13 + i * .07), c)
    return a


def eclipse(r):
    a = sky((0, '#070708'), (1, '#161617')); n = fbm(r, 3, 4, 6, .6); d = np.hypot(X - .62 * W, Y - .42 * H) / H
    a = a + (np.exp(-np.clip(d - .2, 0, 9) * 7) * .75 * (.45 + n * .8))[..., None]; a = disc(a, .62, .42, .2, '#050505', 2); a = clouds(a, r, '#3a3a3c', .35, 1.1, .6, .5)
    for b, c in ((.84, '#101011'), (.93, '#050505')): a = ridge(a, b + .06 * line(r, 6, 7, .55), c)
    return a


def tealdusk(r):
    a = sky((0, '#123c4c'), (.4, '#2c6f7c'), (.6, '#c99a78'), (1, '#c99a78')); a = clouds(a, r, '#1a4a5a', .02, .55, .75, .48); a = clouds(a, r, '#e8b890', .38, .62, .5, .55)
    a = city(a, r, .64, .05, .15, '#1d4a56'); a = city(a, r, .645, .03, .12, '#0f2f3a', ['#d8f0a0', '#ffdc90', '#a8f0d8'], (30, 90), .2); return water(a, .645, '#0d2c36', r, .5, 10)


def river(r):
    a = sky((0, '#3b4668'), (.5, '#8d9bbd'), (1, '#b5bdd2')); a = clouds(a, r, '#4d5878', 0, .5, .75, .46)
    for b, c, f in ((.5, '#6b7898', '#8f9bb8'), (.55, '#46546f', '#5c6b88')): a = ridge(a, pines(r, b + .02 * line(r, 3), 90, .02, .07), c, f, .1)
    for x in np.linspace(.05, .95, 11): a = glow(a, x, .56, .05, '#ff9a5a', .55); a = disc(a, x, .56, .008, '#ffe0b0', 2)
    return fall(water(a, .62, '#39456a', r, .35, 22), r, 1100, 80, .22, .38)


def baretree(r):
    a = sky((0, '#9a9a9a'), (1, '#828282')); a = mix(a, '#c4c4c4', np.clip(fbm(r, 3, 3, 5) - .45, 0, 1) * 1.2); a = disc(a, .56, .36, .17, '#c9c4bd', 2)
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    def grow(x, y, ang, size, wide):
        if size < 9: return
        x2, y2 = x + np.cos(ang) * size, y - np.sin(ang) * size; d.line([x, y, x2, y2], fill=(24, 23, 24), width=max(1, int(wide)))
        if wide > 4: d.ellipse([x2 - wide / 2, y2 - wide / 2, x2 + wide / 2, y2 + wide / 2], fill=(24, 23, 24))
        for turn in (r.uniform(.2, .55), -r.uniform(.15, .5)): grow(x2, y2, ang + turn, size * r.uniform(.72, .86), wide * .68)
    grow(W * .5, H * .93, 1.6, 170, 34); a = np.asarray(im, np.float32) / 255
    return ridge(a, .9 + .03 * line(r, 2, 6), '#1b1a1b')


SCENES = {'w16': ('Pink field', pink), 'w24': ('Rainy harbour', harbour), 'w2': ('Night pines', pinewood), 'w5': ('Red sun', redsun), 'w1': ('Ink hills', ink), 'w13': ('Misty mountains', mist),
          'w17': ('Snow lake', snow), 'w0': ('Moonlit forest', deepwood), 'w3': ('Blue sky', bluesky), 'w6': ('Giant sunset', bigsun), 'w9': ('Sea of clouds', cloudsea), 'w14': ('Valley mist', valley), 'w19': ('City lights', lights), 'w23': ('Liquid', liquid),
          'w7': ('Foggy forest', foggy), 'w20': ('Sunset field', meadow), 'cyborg': ('Red rings', rings),
          'bluegaze': ('Blue waves', waves), 'shadow': ('Grey dunes', dunes), 'cables': ('Quiet machine room', cableroom), 'redlight': ('Red beams', beam), 'chains': ('Eclipse', eclipse),
          'dusk': ('Teal dusk', tealdusk), 'downpour': ('Lamps in the rain', river), 'katana': ('Bare tree', baretree)}


def draw(k):
    r = np.random.default_rng(100 + int(''.join(filter(str.isdigit, k)) or 77)); a = finish(SCENES[k][1](r), r)
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); im.save(os.path.join(HERE, 'walls', k + '.jpg'), quality=88, optimize=True)


if __name__ == '__main__':
    os.makedirs(os.path.join(HERE, 'walls'), exist_ok=True)
    with Pool(4) as p: p.map(draw, sys.argv[1:] or list(SCENES), 1)
    rows = []
    for k, (name, _) in SCENES.items():
        b = io.BytesIO(); Image.open(os.path.join(HERE, 'walls', k + '.jpg')).resize((208, 117), Image.LANCZOS).save(b, 'JPEG', quality=70)
        rows.append(json.dumps({'id': k, 'n': name, 'src': f'walls/{k}.jpg', 'th': 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()}, separators=(',', ':')))
    open(os.path.join(HERE, 'walls.js'), 'w', newline='\n').write('// The free wallpapers, drawn by draw.py, with a tiny preview of each for the colours.\nconst WALLS=[' + ',\n'.join(rows) + '];\n')
