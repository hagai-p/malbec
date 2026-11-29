"""Rearrange the hero photo: Buenos Aires left, sea and sunset in the middle, Tel Aviv right.
The Tel Aviv bay continues left across the middle and meets the Buenos Aires waterfront (the port).
Imported by make-hero.py. Tunable constants at the top."""
import numpy as np
from PIL import Image, ImageFilter

X0 = 744         # where the Tel Aviv slice starts (its bay faces the centre from here)
GLOW = 430       # how far the sunset glow spreads left from the join
Y0 = 404         # bottom of the rearranged band (top of the foreground foliage)
FEATHER_Y = 16
QUAY_Y = 363     # Buenos Aires waterline near the join (base of the buildings)
SEA_X0 = 476     # the sea's left end, tucked behind the red house in front of the blue building
BANK_Y = 391     # near shore of the extended sea (top of the hedgerow in front of the vines)
SUN_X = 744      # sun position, for the glitter path on the water
QUAY_CURVE = [(476, 384), (552, 383.5), (578, 376), (625, 369), (690, 364.5), (744, 363)]  # (x, y) of the water's edge
BANK_DIP, BANK_RUN = 9, 70
# boats moored along the Buenos Aires quay: (centre x, waterline y, hull length, mast height or 0)
BOATS = [(560, 386, 11, 9), (603, 377, 9, 0), (618, 375, 10, 11), (662, 370, 8, 0)]   # past the join the near shore drops BANK_DIP px over BANK_RUN px to the bay's beach

def _smooth_rows(a, sigma):
    img = Image.fromarray(np.clip(a * 64, 0, 255).astype(np.uint8)[:, None, :].repeat(3, axis=1))
    return np.asarray(img.filter(ImageFilter.GaussianBlur(sigma))).astype(np.float32)[:, 1, :] / 64

def _stretched_noise(H, W, sx, sy, seed):
    """Smooth noise stretched horizontally (water ripples): sx, sy are feature sizes in pixels."""
    r = np.random.default_rng(seed).random((max(2, H // sy), max(2, W // sx))).astype(np.float32)
    a = np.asarray(Image.fromarray(r, mode="F").resize((W, H), Image.BICUBIC))
    return (a - a.min()) / (a.max() - a.min() + 1e-6)

def _boats(img):
    """Small boats along the Buenos Aires quay, drawn 4x larger and scaled down so the edges are soft."""
    from PIL import ImageDraw
    k = 4
    out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    for (cx, wy, ln, mast) in BOATS:
        bx0, by0 = cx - ln, wy - max(mast, 4) - 2
        w, h = 2 * ln, max(mast, 4) + 8
        layer = Image.new("RGBA", (w * k, h * k), (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        wl = (wy - by0) * k                                  # waterline inside the layer
        half = ln * k / 2
        c = w * k / 2
        # reflection: a darker, softer copy of the hull below the waterline
        d.polygon([(c - half, wl), (c + half, wl), (c + half * 0.8, wl + 2.2 * k), (c - half * 0.85, wl + 2.2 * k)],
                  fill=(112, 88, 86, 110))
        # hull: lit side towards the sun, shadow underneath
        d.polygon([(c - half, wl - 2.2 * k), (c + half * 1.05, wl - 2.2 * k), (c + half * 0.8, wl), (c - half * 0.85, wl)],
                  fill=(214, 180, 156, 245))
        d.rectangle([c - half * 0.85, wl - 0.7 * k, c + half * 0.8, wl], fill=(96, 70, 64, 235))
        if mast:
            d.rectangle([c - 0.2 * k, wl - (2.2 + mast) * k, c + 0.2 * k, wl - 2.2 * k], fill=(196, 172, 156, 190))
        else:
            d.rectangle([c - half * 0.35, wl - 3.6 * k, c + half * 0.25, wl - 2.2 * k], fill=(202, 172, 150, 240))
        layer = layer.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.45))
        out.paste(layer, (int(bx0), int(by0)), layer)
    return np.asarray(out).astype(np.float32)

def _sea(img, xx, yy):
    """Continue the Tel Aviv bay left until it meets the Buenos Aires waterfront.
    The water reflects the buildings above its far shore, takes its colour from the Tel Aviv bay at
    the same depth, and carries a glitter path under the sun."""
    H, W, _ = img.shape
    # far shore: one smooth waterline along the base of the Buenos Aires buildings, receding
    # towards the sun (water can't step, so this is a hand-set curve, not traced per building)
    quay = np.interp(np.arange(W), [x for x, _ in QUAY_CURVE], [y for _, y in QUAY_CURVE])
    quay[:SEA_X0] = BANK_Y

    # near shore: the hedgerow, dipping to meet the Tel Aviv bay's own beach past the join
    bank = BANK_Y + BANK_DIP * np.clip((xx[0] - X0) / BANK_RUN, 0, 1)
    Q, B = quay[None, :], bank[None, :]
    d = np.clip((yy - Q) / np.maximum(B - Q, 1), 0, 1)           # 0 at the quay, 1 at the near shore

    # water body colour: the Tel Aviv bay at the same relative depth
    tlv = img[352:400, X0 + 50:X0 + 110].mean(axis=1)             # (48, 3) rows of open water
    rows = np.clip((d * 47).astype(int), 0, 47)
    base = tlv[rows]

    # reflections of the buildings, mirrored about the quay line and broken up by ripples
    ripple = _stretched_noise(H, W, 26, 2, 21)
    src_y = np.clip(2 * Q - yy - 1, 0, H - 1).astype(int)
    src_x = np.clip(xx + (ripple - 0.5) * 7, 0, W - 1).astype(int)
    refl = img[src_y, src_x]
    refl = np.asarray(Image.fromarray(np.clip(refl, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(1))).astype(np.float32)
    refl = refl * 0.70 + np.array([8, 6, 14])
    near_join = np.clip(((X0 + 10) - xx) / 140, 0.2, 1)              # mostly open-water colour near the join
    k = (0.78 - 0.40 * d) * near_join
    away = np.clip((SUN_X - 60 - xx) / 260, 0, 1)                    # water dims away from the sun
    base = base * (1 - 0.22 * away)[..., None]
    water = base * (1 - k[..., None]) + refl * k[..., None]
    # long horizontal ripples, and a darker line right under the quay
    streak = _stretched_noise(H, W, 34, 1, 5)
    water *= (0.93 + 0.14 * streak)[..., None]
    water *= (1 - 0.30 * np.exp(-((yy - Q) / 1.4) ** 2))[..., None]

    # where the generated water shows: between quay and bank, fading into the real bay past the join
    top = np.clip(yy - Q + 1, 0, 1)
    bot = np.clip((B - yy) / 1.5, 0, 1)
    end = np.clip(((X0 + 46) - xx) / 52, 0, 1)
    start = np.clip((xx - SEA_X0 + 1) / 2, 0, 1)
    a = (top * bot * end * start)[..., None]
    out = img * (1 - a) + water * a

    # quay edge: a lit stone lip along the Buenos Aires waterline
    lip = np.exp(-((yy - (Q - 1)) / 0.7) ** 2) * start * np.clip(((X0 - 6) - xx) / 20, 0, 1)
    out = out * (1 - 0.30 * lip[..., None]) + np.array([214, 172, 128]) * 0.30 * lip[..., None]
    # near bank: a soft dark edge where the water meets the hedgerow
    edge = np.exp(-((yy - B) / 1.3) ** 2) * start * (xx < X0 + 46)
    out = out * (1 - 0.35 * edge[..., None]) + np.array([62, 44, 26]) * 0.35 * edge[..., None]

    out = _boats(out)

    # glitter path under the sun, across the new water and the start of the Tel Aviv bay
    wet = a[..., 0] + (1 - a[..., 0]) * (xx >= X0) * (yy > 354) * (yy < bank[None, :] - 1) * (xx < X0 + 110)
    spread = 16 + 46 * np.clip((yy - 352) / 46, 0, 1)
    path = np.exp(-((xx - SUN_X) / spread) ** 2)
    sparkle = np.clip((_stretched_noise(H, W, 7, 1, 33) - 0.55) * 4, 0, 1)
    glint = path * (0.30 + 0.70 * sparkle) * wet
    out = out + glint[..., None] * np.array([120, 88, 40])
    return np.clip(out, 0, 255)

def rearrange(src: Image.Image) -> Image.Image:
    W, H = src.size
    O = np.asarray(src).astype(np.float32)
    M = O[:, ::-1].copy()                # mirrored: Buenos Aires left, Tel Aviv right, sun far right
    w = W - X0
    xx = np.arange(W, dtype=np.float32)[None, :]
    yy = np.arange(H, dtype=np.float32)[:, None]

    # 1. Let the sunset glow spread left of the join: per-row colour gain that matches the mirrored
    #    side to the Tel Aviv slice at the join and fades out over GLOW pixels.
    t_edge = O[:, 0:28].mean(axis=1)                    # colour of the Tel Aviv slice at its inner edge
    m_edge = M[:, X0 - 28:X0].mean(axis=1) + 1e-3
    gain = _smooth_rows(np.clip(t_edge / m_edge, 0.7, 3.2), 14)          # (H, 3)
    ramp = np.clip((xx - (X0 - GLOW)) / GLOW, 0, 1)
    ramp = ramp ** 2.2                                                     # mostly near the join
    band = np.clip(((Y0 - 30) - yy) / 60, 0, 1)                            # fade the effect out above the foliage
    g = 1 + (gain[:, None, :] - 1) * (ramp * band)[..., None]
    L = np.clip(M * g, 0, 255)
    # a soft additive bloom around the sun so the join reads as light, not as an edge
    sun_y = 318
    bloom = np.exp(-(((xx - X0) / 210) ** 2 + ((yy - sun_y) / 120) ** 2)) * band
    L = np.clip(L + bloom[..., None] * np.array([70, 44, 12]), 0, 255)

    # 2. Tel Aviv slice, un-mirrored. In the sky it cross-fades in over a wide band (clouds are
    #    forgiving); at the water it meets the land along a curved shoreline with a strip of sand.
    R = L.copy()
    R[:, X0:] = O[:, :w]
    REACH = 190
    ext = L.copy()
    ext[:, X0:X0 + REACH] = L[:, X0 - 1:X0 - REACH - 1:-1]        # land/sky continued to the right
    SEA_TOP = 344
    sky = np.clip((SEA_TOP - yy) / 14, 0, 1)                       # 1 in the sky, 0 at the water
    # Buenos Aires ends in a short headland at the horizon; below the quay line the sea step
    # (_sea) takes over, so the Tel Aviv water starts right at the join.
    head = np.clip((QUAY_Y - yy) / 11, 0, 1)
    low = np.clip((yy - BANK_Y) / BANK_DIP, 0, 1)                 # vines continue under the bay's near beach
    shore = X0 + 36 * head + BANK_RUN * low
    centre = sky * (X0 + 60) + (1 - sky) * shore
    width = sky * 170 + (1 - sky) * 4
    ax = np.clip((xx - (centre - width / 2)) / width, 0, 1)
    ax = ax * ax * (3 - 2 * ax)
    blend = ext * (1 - ax[..., None]) + R * ax[..., None]
    blend = _sea(blend, xx, yy)

    # 3. keep the mirrored foreground below the band
    ay = np.clip(((Y0 + FEATHER_Y / 2) - yy) / FEATHER_Y, 0, 1)[..., None]
    out = M * (1 - ay) + blend * ay
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))

if __name__ == "__main__":
    import sys
    rearrange(Image.open("assets/hero.png").convert("RGB")).save(sys.argv[1], quality=92)
