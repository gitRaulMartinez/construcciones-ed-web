"""Extrae un recorte de un plano PDF exportado desde AutoCAD como SVG por capas.

Uso: python3 tools/plano-a-svg.py <plano.pdf> x0 y0 x1 y1 <salida.svg> [--simple]
Las coordenadas van en puntos PDF (1/72 de pulgada), desde arriba a la izquierda.
Con --simple (miniaturas) la estructura va en un solo path, sin animación de trazado,
y entra también lo que cruza el borde del recorte.
Con --sheet (láminas completas para el visor, implica --simple) las líneas finas se
escalan con el zoom, como en CAD: de lejos se ven claras y al acercarse se marcan.
Los textos del PDF no se copian.
Requiere PyMuPDF (pip install pymupdf).
Capas: structure (líneas largas o gruesas, se trazan en la portada), detail (resto en negro),
texture (gris: piedra, barandas), brick (naranja: ladrillo visto), fill (rellenos negros),
fill-soft (rellenos grises), accent y accent-fill (naranja de la marca: lo que se construye).
"""
import sys, math, json
import pymupdf

sheet = "--sheet" in sys.argv
simple = sheet or "--simple" in sys.argv
args = [a for a in sys.argv[1:] if a not in ("--simple", "--sheet")]
pdf, x0, y0, x1, y1, out = args[0], *map(float, args[1:5]), args[5]
clip = pymupdf.Rect(x0, y0, x1, y1)
page = pymupdf.open(pdf)[0]

def inside(pt, tol=0.5):
    return x0 - tol <= pt.x <= x1 + tol and y0 - tol <= pt.y <= y1 + tol

def f(v):
    s = f"{v:.1f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s

def P(pt):
    return f"{f(pt.x - x0)} {f(pt.y - y0)}"

def classify(d):
    col = d.get("color") or d.get("fill") or (0, 0, 0)
    r, g, b = col[:3]
    red = r > 0.8 and g < 0.3 and b < 0.3
    if d["type"] in ("f", "fs") and d.get("fill") is not None:
        if red:
            return "accent-fill"
        return "fill-soft" if abs(r - g) < 0.05 and r > 0.3 else "fill"
    if red:
        return "accent"
    if r > 0.9 and 0.4 < g < 0.8 and b < 0.3:
        return "brick"
    if abs(r - g) < 0.05 and 0.3 < r < 0.9:
        return "texture"
    return "black"

# Láminas giradas: get_drawings() da coordenadas sin girar; se pasan a las de la vista.
M = page.rotation_matrix
def rotated(d):
    if not page.rotation:
        return d
    items = []
    for it in d["items"]:
        if it[0] == "re":
            items.append(("qu", it[1].quad * M))
        elif it[0] == "qu":
            items.append(("qu", it[1] * M))
        else:
            items.append((it[0], *[pt * M for pt in it[1:]]))
    return {**d, "items": items, "rect": d["rect"] * M}

layers = {k: [] for k in ("structure", "detail", "texture", "brick", "fill", "fill-soft", "accent", "accent-fill")}
for d in map(rotated, page.get_drawings()):
    pts = []
    for it in d["items"]:
        if it[0] == "re":
            r = it[1]; pts += [r.tl, r.br]
        elif it[0] == "qu":
            q = it[1]; pts += [q.ul, q.lr]
        else:
            pts += list(it[1:])
    if not pts:
        continue
    # Miniaturas: entra lo que toca el recorte y el viewBox lo corta en el borde.
    # Portada: solo lo que queda entero adentro.
    if simple:
        if not (d["rect"] + (-0.5, -0.5, 0.5, 0.5)).intersects(clip):
            continue
    elif not all(inside(p) for p in pts):
        continue
    segs, cur, length = [], None, 0.0
    for it in d["items"]:
        k = it[0]
        if k == "l":
            a, b = it[1], it[2]
            if cur is None or abs(cur.x - a.x) > 0.05 or abs(cur.y - a.y) > 0.05:
                segs.append(f"M{P(a)}")
            segs.append(f"L{P(b)}"); cur = b; length += abs(b - a)
        elif k == "c":
            a, c1, c2, b = it[1:]
            if cur is None or abs(cur.x - a.x) > 0.05 or abs(cur.y - a.y) > 0.05:
                segs.append(f"M{P(a)}")
            segs.append(f"C{P(c1)} {P(c2)} {P(b)}"); cur = b; length += abs(b - a)
        elif k == "re":
            r = it[1]
            segs.append(f"M{P(r.tl)}H{f(r.x1 - x0)}V{f(r.y1 - y0)}H{f(r.x0 - x0)}Z"); cur = None
            length += 2 * (r.width + r.height)
        elif k == "qu":
            q = it[1]
            segs.append(f"M{P(q.ul)}L{P(q.ur)}L{P(q.lr)}L{P(q.ll)}Z"); cur = None
    if d.get("closePath"):
        segs.append("Z")
    path = "".join(segs).replace(" -", "-")
    kind = classify(d)
    if kind == "black":
        # En las láminas completas solo cuenta el grosor: las líneas largas y finas
        # (rayados de techos) se ven como manchas si no se afinan de lejos.
        thick = (d.get("width") or 0) >= 0.9
        kind = "structure" if thick or (not sheet and length > 45) else "detail"
    ymax = max(p.y for p in pts) - y0
    layers[kind].append((ymax, path))

w, h = x1 - x0, y1 - y0
summary = {k: len(v) for k, v in layers.items()}
print(json.dumps(summary))
# Estructura: un path por elemento, ordenado de abajo hacia arriba (para el trazado).
structure = sorted(layers["structure"], key=lambda t: -t[0])
def group(name, items):
    return f'<g class="l-{name}"><path d="' + "".join(p for _, p in items) + '"/></g>' if items else ""

parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}">']
if simple:
    # Las miniaturas se usan como <img>, así que llevan los colores adentro.
    # Copias de --color-ink, --color-accent y --color-label de src/styles/tokens.css.
    ink, red, gray = "#10263b", "#ff6900", "#556676"
    parts.append(
        f"<style>path{{fill:none;stroke:{ink};stroke-linecap:round;stroke-linejoin:round;"
        f"vector-effect:non-scaling-stroke;stroke-width:.6px}}"
        f".l-structure path{{stroke-width:1.1px}}.l-texture path{{stroke:{gray};stroke-width:.4px}}"
        f".l-accent path{{stroke:{red};stroke-width:.6px}}"
        f".l-fill path{{fill:{ink};stroke:none}}.l-fill-soft path{{fill:{gray};stroke:none}}"
        f".l-accent-fill path{{fill:{red};stroke:none}}"
        + (".l-detail path,.l-texture path,.l-accent path{vector-effect:none}"
           ".l-detail path{stroke-width:.35}.l-texture path{stroke-width:.25}.l-accent path{stroke-width:.45}"
           if sheet else "") + "</style>")
if simple:
    parts.append(group("fill", layers["fill"]))
else:
    parts.append('<g class="l-fill">' + "".join(f'<path d="{p}"/>' for _, p in layers["fill"]) + "</g>")
for name in ("fill-soft", "accent-fill", "texture", "brick", "detail"):
    parts.append(group(name, layers[name]))
if simple:
    parts.append(group("structure", structure))
else:
    parts.append('<g class="l-structure">' + "".join(
        f'<path pathLength="1" style="--i:{i}" d="{p}"/>' for i, (_, p) in enumerate(structure)) + "</g>")
parts.append(group("accent", layers["accent"]))
parts.append("</svg>")
open(out, "w").write("\n".join(parts))
