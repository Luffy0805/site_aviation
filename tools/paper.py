"""Fabrique le thème « calque papier » à partir des couleurs du thème sombre.
Chaque règle CSS qui pose une couleur est recopiée sous html.paper avec une couleur d'encre ou de papier ;
les attributs fill / stroke des SVG (écrits dans le HTML et le JS) sont surchargés de la même façon."""
import re, colorsys

def paper_rgb(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    if r < 3 and g < 3 and b < 3:                      # noir pur : ombres, inchangées
        return (90, 70, 40)
    if l < 0.17:                                       # fonds bleu nuit -> feuille
        t = min(1, l / 0.17)
        return mix((244, 238, 224), (233, 224, 204), t)
    if s > 0.45 and 0.35 <= l < 0.9:                   # couleurs d'accent -> encres
        hue = h * 360
        if 20 <= hue < 55:  return (158, 82, 22)       # orange -> sépia roux
        if 195 <= hue < 250: return (35, 84, 140) if l < 0.8 else (38, 55, 80)
        if 95 <= hue < 190: return (41, 110, 80)       # vert
        if hue < 20 or hue >= 340: return (156, 48, 40)  # rouge
        if 250 <= hue < 340: return (104, 66, 138)     # violet, rose
        return (130, 100, 20)
    if l < 0.45:                                       # traits et aplats moyens -> crayon
        return mix((222, 212, 190), (178, 163, 134), (l - 0.17) / 0.28)
    if l > 0.78:  return (40, 37, 32)                  # texte clair -> encre
    return (104, 94, 78)                               # gris -> encre pâle

def mix(a, b, t):
    t = max(0, min(1, t)); return tuple(round(x + (y - x) * t) for x, y in zip(a, b))

HEX = re.compile(r"#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])")

def conv_hex(m):
    x = m.group(1)
    if len(x) in (3, 4): x = "".join(c * 2 for c in x)
    a = x[6:8] if len(x) == 8 else ""
    return "#%02x%02x%02x" % paper_rgb(*(int(x[i:i + 2], 16) for i in (0, 2, 4))) + a

def conv_rgba(m):
    p = [v.strip() for v in m.group(2).split(",")]
    try: r, g, b = (int(float(v)) for v in p[:3])
    except ValueError: return m.group(0)
    return "%s(%s)" % (m.group(1), ",".join([str(v) for v in paper_rgb(r, g, b)] + p[3:]))

def conv(v):
    v = HEX.sub(conv_hex, v)
    v = re.sub(r"(rgba?)\(([^()]*)\)", conv_rgba, v)
    return re.sub(r"(?<![\w-])white(?![\w-])", "#282520", v)

PROPS = re.compile(r"^(--[\w-]+|color|background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|fill|stroke|stop-color|box-shadow|text-shadow|outline(-color)?|accent-color|caret-color|scrollbar-color|-webkit-text-stroke(-color)?|-webkit-text-fill-color)$")

def blocks(css):
    """Découpe en (sélecteur, corps) au premier niveau, accolades imbriquées comprises."""
    i, n = 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0: return
        d, k = 1, j + 1
        while k < n and d:
            d += {"{": 1, "}": -1}.get(css[k], 0); k += 1
        sel = css[i:j].strip()
        if ";" in sel: sel = sel.rsplit(";", 1)[1].strip()
        yield sel, css[j + 1:k - 1]
        i = k

def split_top(s, sep):
    out, d, cur, q = [], 0, "", ""
    for c in s:
        if q:
            if c == q: q = ""
        elif c in "\"'": q = c
        elif c == "(": d += 1
        elif c == ")": d -= 1
        if c == sep and not d and not q: out.append(cur); cur = ""
        else: cur += c
    out.append(cur); return out

def prefix(sel):
    res = []
    for s in split_top(sel, ","):
        s = s.strip()
        if s.startswith(":root"): res.append("html.paper" + s[5:])
        elif re.match(r"html(?![\w-])", s): res.append("html.paper" + s[4:])
        else: res.append("html.paper " + s)
    return ",".join(res)

def rules(css):
    out = []
    for sel, body in blocks(css):
        if sel.startswith("@media") or sel.startswith("@supports"):
            inner = rules(body)
            if inner: out.append(sel + "{" + inner + "}")
            continue
        if sel.startswith("@"): continue
        decl = []
        for d in split_top(body, ";"):
            if ":" not in d: continue
            p, v = d.split(":", 1); p = p.strip()
            if PROPS.match(p): decl.append(p + ":" + conv(v.strip()))
        if decl: out.append(prefix(sel) + "{" + ";".join(decl) + "}")
    return "\n".join(out)

def paper_css(css, markup):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    attrs = set(re.findall(r"""(fill|stroke|stop-color)=\\?["'](#[0-9a-fA-F]{3,8})""", markup))
    # couleurs passées par variables JS : toutes les couleurs citées entre guillemets
    for c in set(re.findall(r"""["'](#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})["']""", markup)):
        attrs |= {("fill", c), ("stroke", c)}
    a = "\n".join('html.paper svg [%s="%s" i]{%s:%s}' % (p, c, p, HEX.sub(conv_hex, c)) for p, c in sorted(attrs))
    inline = "\n".join('html.paper [style*="color:%s" i]{color:%s!important}' % (c, HEX.sub(conv_hex, c))
                       for c in sorted(set(re.findall(r"color:(#[0-9a-fA-F]{6})", markup))))
    # couleurs posées par le JS en style direct (le navigateur les réécrit en rgb) et variables --c
    for c in sorted(set(x.lower() for x in re.findall(r"#[0-9a-fA-F]{6}(?![0-9a-fA-F])", markup))):
        rgb = ", ".join(str(int(c[i:i + 2], 16)) for i in (1, 3, 5))
        new = HEX.sub(conv_hex, c)
        inline += '\nhtml.paper [style*="background: rgb(%s)"]{background:%s!important;border-color:%s!important;color:#f4eee0!important}' % (rgb, new, new)
        inline += '\nhtml.paper [style*="--c:%s" i]{--c:%s!important}' % (c, new)
    return "/* thème papier (généré par tools/paper.py) */\n" + a + "\n" + rules(css) + "\n" + inline + "\n"
