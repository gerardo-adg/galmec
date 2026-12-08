import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
rng = np.random.default_rng(7)
N = 1024
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img') + '/'

def noise(sigma, n=N):
    a = rng.standard_normal((n, n))
    a = gaussian_filter(a, sigma, mode='wrap')
    a -= a.min(); a /= a.max(); return a

def fbm(octs):
    r = np.zeros((N, N)); t = 0
    for s, w in octs:
        r += noise(s) * w; t += w
    return r / t

def stones(count, rmin, rmax, seed_tones, flat=0.0, aniso=1.0):
    """Packed stones: returns height map and per-pixel tone map (tileable)."""
    h = Image.new('F', (N, N), 0.0); tone = Image.new('F', (N, N), 0.0)
    dh, dt = ImageDraw.Draw(h), ImageDraw.Draw(tone)
    for _ in range(count):
        cx, cy = rng.uniform(0, N, 2); r = rng.uniform(rmin, rmax)
        k = rng.integers(6, 11); ang = np.sort(rng.uniform(0, 2*np.pi, k))
        rad = r * rng.uniform(.65, 1.0, k)
        tv = float(rng.choice(seed_tones) + rng.normal(0, .06))
        hv = float(rng.uniform(.6, 1.0))
        for ox in (-N, 0, N):
            for oy in (-N, 0, N):
                pts = [(cx+ox+np.cos(a)*q, cy+oy+np.sin(a)*q*aniso) for a, q in zip(ang, rad)]
                dh.polygon(pts, fill=hv); dt.polygon(pts, fill=tv)
    H = np.array(h); T = np.array(tone)
    mask = (H > 0).astype(float)
    dome = gaussian_filter(H, rmax*.35, mode='wrap') * mask
    dome = dome*(1-flat) + H*flat
    return dome, T, mask

def normal_map(hgt, strength):
    gy, gx = np.gradient(gaussian_filter(hgt, .8, mode='wrap'))
    nx, ny, nz = -gx*strength, -gy*strength, np.ones_like(hgt)
    l = np.sqrt(nx**2+ny**2+nz**2)
    n = np.stack([nx/l, -ny/l, nz/l], -1)*.5+.5
    return (n*255).astype(np.uint8), n

def shade(n):  # baked soft light from top-left for extra depth
    L = np.array([-.4, .5, .77]); L /= np.linalg.norm(L)
    v = (n*2-1) @ L
    return np.clip(v, 0, 1)

def save(name, rgb, nrm, size=None):
    im = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))
    nm = Image.fromarray(nrm)
    if size: im = im.resize((size, size), Image.LANCZOS); nm = nm.resize((size, size), Image.LANCZOS)
    im.save(OUT+name+'.jpg', quality=84, optimize=True, progressive=True)
    nm.save(OUT+name+'_n.jpg', quality=88, optimize=True)

# ---- concrete: broom finish, pores, mottling, fine sand
mott = fbm([(90, 3), (30, 2), (8, 1)])
grain = noise(.7)
broom = gaussian_filter(rng.standard_normal((N, N)), (0.6, 40), mode='wrap'); broom = (broom-broom.min())/(broom.max()-broom.min())
pores = np.zeros((N, N))
for _ in range(700):
    x, y = rng.integers(0, N, 2); pores[y, x] = rng.uniform(.5, 1)
pores = gaussian_filter(pores, 1.1, mode='wrap'); pores = np.clip(pores/pores.max()*3, 0, 1)
hgt = broom*.55 + grain*.25 - pores*.9
nrm8, nrm = normal_map(hgt, 9)
base = np.array([176, 175, 170.0])
v = (mott-.5)*26 + (grain-.5)*22 + (broom-.5)*16 - pores*38
rgb = base + v[..., None] + (mott[..., None]-.5)*np.array([4, 2, -4])
rgb *= (.82 + .25*shade(nrm))[..., None]
save('concrete', rgb, nrm8)

# ---- asphalt: dense aggregate in black binder
H, T, M = stones(9000, 4, 13, [.32, .42, .55, .25])
bind = fbm([(3, 1), (1, 1)])
hgt = H*1.0 + bind*.12
nrm8, nrm = normal_map(hgt, 14)
stone_rgb = T[..., None]*np.array([150, 148, 145.0]) + 15
binder = 22 + bind[..., None]*14
rgb = M[..., None]*stone_rgb + (1-M[..., None])*binder
rgb *= (.55 + .6*shade(nrm))[..., None]
rgb = rgb*.78 + 6
save('asphalt', rgb, nrm8)

# ---- base rock: crushed aggregate, mixed sizes, tan-gray, with fines
H1, T1, M1 = stones(1400, 10, 30, [.55, .62, .7, .5, .45])
H2, T2, M2 = stones(6000, 3, 8, [.5, .6, .68])
use1 = M1 > 0
H = np.where(use1, H1+.2, H2*.7); T = np.where(use1, T1, T2); M = np.maximum(M1, M2)
fines = fbm([(2, 1), (.8, 1)])
hgt = H + fines*.1
nrm8, nrm = normal_map(hgt, 12)
srgb = T[..., None]*np.array([200, 192, 178.0])
frgb = 105 + fines[..., None]*np.array([30, 26, 22])
rgb = M[..., None]*srgb + (1-M[..., None])*frgb
rgb *= (.5 + .65*shade(nrm))[..., None]
save('baserock', rgb, nrm8)

# ---- soil cut face: horizontal strata, pebbles, roots-like streaks
y = np.linspace(0, 1, N)[:, None]
strata = np.sin(y*np.pi*2*11 + fbm([(60, 1)])*1.6)*.5+.5
lay = fbm([(40, 2), (10, 1), (2, 1)])
Hs, Ts, Ms = stones(500, 4, 12, [.45, .55, .35])
hgt = lay*.5 + strata*.3 + Hs*.8
nrm8, nrm = normal_map(hgt, 10)
dirt = np.array([92, 70, 50.0]) + (strata[..., None]-.5)*np.array([26, 20, 12]) + (lay[..., None]-.5)*40
peb = Ts[..., None]*np.array([170, 150, 125.0])
rgb = Ms[..., None]*peb + (1-Ms[..., None])*dirt
rgb *= (.6 + .55*shade(nrm))[..., None]
save('soil', rgb, nrm8, 512)

# ---- wood form plank
x = np.linspace(0, 1, N)[None, :]
g = fbm([(1, 1)])
wav = gaussian_filter(rng.standard_normal((N, N)), (40, 1.2), mode='wrap')
rings = np.sin((x*40 + wav*25 + fbm([(80, 1)])*6)*np.pi)*.5+.5
hgt = rings*.3 + g*.2
nrm8, nrm = normal_map(hgt.T, 4)
rgb = (np.array([176, 128, 80.0]) + (rings[..., None]-.5)*np.array([40, 34, 26]) + (g[..., None]-.5)*20).transpose(1, 0, 2)
save('wood', rgb, nrm8, 512)
print('ok')

# ---- dirt (stockpiles / graded pad): no strata
lay = fbm([(25, 2), (6, 1.5), (1.5, 1)])
Hs, Ts, Ms = stones(1600, 2.5, 8, [.45, .55, .35])
hgt = lay*.6 + Hs*.7
nrm8, nrm = normal_map(hgt, 10)
dirt = np.array([110, 84, 60.0]) + (lay[..., None]-.5)*np.array([50, 40, 30])
rgb = Ms[..., None]*(Ts[..., None]*np.array([170, 150, 125.0])) + (1-Ms[..., None])*dirt
rgb *= (.6 + .55*shade(nrm))[..., None]
save('dirt', rgb, nrm8, 512)
print('dirt ok')
