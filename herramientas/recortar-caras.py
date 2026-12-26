"""Recorta cada retrato a un cuadrado centrado en la cara: src/assets/caras/*.webp
Uso: python herramientas/recortar-caras.py [hoja.png]"""
import json, sys, pathlib
from PIL import Image, ImageDraw, ImageOps
R = pathlib.Path(__file__).resolve().parent.parent
# slug: (x %, y %, zoom) del centro de la cara; el resto usa el valor general
F = {'stephen-cook':(53,20,2.4),'manuel-blum':(31,30,2),'alan-kay':(37,36,1.8),'judea-pearl':(45,55,2.4),'jim-gray':(60,53,2.8),
'pat-hanrahan':(54,20,2.1),'adi-shamir':(50,19,2.2),'whitfield-diffie':(50,19,1.8),'ken-thompson':(58,28,1.6),'william-kahan':(57,30,1.7),
'tim-berners-lee':(46,32,1.7),'john-l-hennessy':(62,28,1.7),'michael-stonebraker':(50,30,1.6),'gilles-brassard':(53,27,1.8),'silvio-micali':(39,25,2),
'niklaus-wirth':(47,25,1.7),'charles-h-bennett':(56,28,1.5),'richard-e-stearns':(48,30,1.4),'fred-brooks':(38,22,1.6),'joseph-sifakis':(44,25,1.6),
'avi-wigderson':(50,24,1.5),'peter-naur':(44,28,1.3),'leslie-valiant':(52,28,1.5),'charles-p-thacker':(42,34,1.3),'juris-hartmanis':(42,30,1.3),'robin-milner':(50,42,1)}
gs = json.loads((R/'src/data/ganadores.json').read_text('utf8'))
(R/'src/assets/caras').mkdir(exist_ok=True)
H = Image.new('RGB', (110*14, 125*5+125), 'white'); d = ImageDraw.Draw(H); n = 0
for g in gs:
    if not g['foto']: continue
    im = ImageOps.exif_transpose(Image.open(R/'src/assets/retratos'/g['foto']['local'])).convert('RGB')
    x, y, z = F.get(g['slug'], (50, 36, 1.15)); w, h = im.size; s = min(w, h)/z
    l = min(max(w*x/100 - s/2, 0), w-s); t = min(max(h*y/100 - s/2, 0), h-s)
    c = im.crop((int(l), int(t), int(l+s), int(t+s))).resize((320, 320), Image.LANCZOS)
    c.save(R/'src/assets/caras'/f"{g['slug']}.webp", quality=80)
    H.paste(c.resize((106,106)), (n%14*110, n//14*125)); d.text((n%14*110, n//14*125+108), g['slug'][:17], fill='black'); n += 1
if len(sys.argv) > 1: H.save(sys.argv[1])
print(n, 'caras')
