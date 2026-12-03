"""Builds the static pages of shahrokh.xyz from one template.

Run:  python3 scripts/build.py
Pages are plain HTML so GitHub Pages can serve them; works are read at
runtime from content/works.json, so adding a work never needs a rebuild.
"""
from pathlib import Path
import html, json

ROOT = Path(__file__).resolve().parent.parent

# Sections, in menu order. Categories come from the master sitemap.
SECTIONS = [
    ("design", "Design", "Posters, advertising and print.", [
        "Visual Identity", "Logo and Logotype", "Poster Design", "Book Design",
        "Book and Magazine Covers", "Editorial Design", "Catalogues", "Brochures",
        "Packaging", "Typography", "Advertising", "Art Direction",
        "Exhibition Graphics", "Print Design"]),
    ("logos", "Logos", "Logo design, from hand-drawn studies to final marks.", ["Logo Design", "Hand-drawn Studies"]),
    ("illustration", "Illustration", "Conceptual cartoons, drawings and visual humour.", [
        "Conceptual Illustration", "Visual Humor", "Conceptual Cartoons",
        "Non-political Cartoons", "Personal Artworks", "Hand-drawn Illustrations",
        "Digital Illustrations", "Book Illustration", "Exhibition Artworks",
        "Illustration Series"]),
    ("editorial-cartoons", "Editorial Cartoons", "An independent archive of published cartoons.", [
        "International Politics", "Human Rights", "Freedom of Expression",
        "Social Issues", "War and Peace", "Environment", "Migration",
        "Technology", "Economy", "Culture"]),
    ("press", "Press", "Cartoons as published in Courrier International, Moyen-Orient and other titles.", ["Courrier International", "Moyen-Orient", "Press"]),
    ("covers", "Covers", "Music, magazine and book covers.", [
        "Book Covers", "Magazine Covers", "Festival Catalogues"]),
    ("photography", "Photography", "Documentary, street and portrait series.", [
        "Documentary", "Photojournalism", "Street Photography", "Portraits",
        "Fine Art Photography", "Architecture", "Urban Life", "Visual Stories",
        "Photography Series"]),
    ("studio", "Studio & Process", "Sketches and process films: how a drawing moves from first line to finished image.", [
        "Editorial Cartoon Process", "Traditional Drawing", "Ink on Paper",
        "Sketchbooks", "Digital Illustration", "Graphic Design Process",
        "Time-lapse Videos", "Work in Progress", "Print Preparation",
        "Exhibition Installation", "Interviews", "Workshops", "Studio Archives"]),
    ("exhibitions", "Exhibitions & Awards", "Festivals, exhibitions, prizes and talks around the world.", [
        "Festivals & Exhibitions", "Awards", "Festival Trips", "Talks & Workshops"]),
    ("shop", "Shop", "Prints and original works.", [
        "Art Prints", "Fine Art Prints", "Signed Prints", "Limited Editions",
        "Original Artworks", "Photography Prints", "Posters", "Framed Artworks",
        "Exhibition Editions"]),
]
EXTRA = [("about", "About"), ("licensing", "Licensing"), ("contact", "Contact")]
SECONDARY = [("archive", "Archive", "Every work in one searchable index.")]
SITE = "https://shahrokh.xyz/"

E = html.escape


def head(title, desc, p):
    return f"""<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="google-site-verification" content="fIbi6MMvHNPEvkMKHPbi0ASAXHpUxyf00S2NAVOmeLc">
<link rel="canonical" href="__CANON__">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shahrokh Heidari">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:url" content="__CANON__">
<meta property="og:image" content="__OGIMG__">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="__OGIMG__">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23111'/%3E%3Ctext x='16' y='22' font-family='Arial' font-weight='700' font-size='16' fill='%23fff' text-anchor='middle'%3ESH%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{p}assets/css/site.css">
</head>
<body data-root="{p}">
<a class="skip" href="#main" data-i18n="skip">Skip to content</a>
"""


def header(p, current):
    items = [(s[0], s[1]) for s in SECTIONS] + EXTRA
    labels = dict(items + [(x[0], x[1]) for x in SECONDARY])
    descs = {s[0]: s[2] for s in SECTIONS}
    descs.setdefault("licensing", "Editorial and commercial image licensing.")
    descs.update({"about": "Biography, CV, awards and publications.", "contact": "Commissions and collaborations."})
    over = "".join(
        f'<li><a href="{p}{slug}/"{" aria-current=page" if slug == current else ""}><b>{E(label)}</b>'
        f'<small>{E(descs[slug])}</small></a></li>'
        for slug, label in items)
    minor = "".join(f'<li><a href="{p}{x[0]}/">{E(x[1])}</a></li>' for x in SECONDARY)
    sub = f'<em>{E(labels[current])}</em>' if current in labels else ""
    return f"""<header class="top"><div class="bar">
<a class="logo" href="{p}">Shahrokh Heidari{sub}</a>
<div class="tools"><button class="lang" type="button" aria-label="Français / English">FR</button><button class="burger" type="button" aria-expanded="false" aria-controls="overlay">Menu</button></div>
</div></header>
<div class="overlay" id="overlay" role="dialog" aria-modal="true" aria-label="Menu">
<div class="bar"><a class="logo" href="{p}">Shahrokh Heidari</a><button class="close" type="button">Close</button></div>
<ol>{over}</ol>
<ul class="minor">{minor}</ul>
<p class="ov-mail"><a href="{p}contact/">Get in touch →</a></p>
</div>
"""


def footer(p):
    links = [(s[0], s[1]) for s in SECTIONS] + EXTRA + [(s[0], s[1]) for s in SECONDARY]
    lis = "".join(f'<li><a href="{p}{slug}/" data-i18n="nav.{slug}">{E(label)}</a></li>' for slug, label in links)
    return f"""<footer class="foot"><div class="wrap">
<div><b>Shahrokh Heidari</b><br><span data-site="location"></span><br><a href="{p}contact/">Contact</a></div>
<ul>{lis}</ul>
<div><ul class="social" data-site="social"></ul><p style="margin:12px 0 0">© <span data-year></span> Shahrokh Heidari. All rights reserved.</p></div>
</div></footer>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Artwork viewer">
<div class="bar"><span class="label" id="lb-count"></span><button type="button" id="lb-close" data-i18n="close">Close</button></div>
<div class="stage"><img id="lb-img" alt=""></div>
<div class="cap"><button type="button" id="lb-prev" data-i18n="prev">Previous</button><div class="lbt"><strong id="lb-title"></strong><span id="lb-meta"></span><p id="lb-desc"></p></div><button type="button" id="lb-next" data-i18n="next">Next</button></div>
</div>
<script src="{p}assets/js/fr.js" defer></script>
<script src="{p}assets/js/site.js" defer></script>
<script data-goatcounter="https://shahrokh.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body></html>
"""


PAGES = []


def og_image(slug):
    items = [w for w in json.load(open(ROOT / "content" / "works.json", encoding="utf-8"))["items"]
             if w.get("image") and not w.get("archived") and w.get("approved", True)]
    pool = [w for w in items if w["section"] == slug or slug in (w.get("also") or [])] or [w for w in items if w.get("featured")] or items
    pool.sort(key=lambda w: (w.get("rank", 99), not w.get("featured")))
    return SITE + pool[0]["image"] if pool else ""


def write(path, body):
    url = SITE + (path[:-len("index.html")] if path.endswith("index.html") else path)
    slug = path.split("/")[0] if "/" in path else ""
    body = body.replace("__CANON__", url).replace("__OGIMG__", og_image(slug))
    if not path.startswith("404"):
        PAGES.append(url)
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(body, encoding="utf-8")


LDJSON = """<script type="application/ld+json">{"@context":"https://schema.org","@type":"Person","name":"Shahrokh Heidari","url":"https://shahrokh.xyz/","jobTitle":"Editorial cartoonist, illustrator and graphic designer","birthPlace":"Ahvaz, Iran","address":{"@type":"PostalAddress","addressLocality":"Reims","addressCountry":"FR"},"sameAs":["https://www.cartoonmovement.com/cartoonist/452","https://www.instagram.com/shahrokhheidariii/","https://www.behance.net/shahrokhheidari","https://x.com/shahrokhart","https://www.youtube.com/@shahrokhart"]}</script>"""


def home():
    p = ""
    tiles = "".join(
        f'<a class="tile{" big" if i < 2 else ""}" href="{slug}/"><div class="tile-img" data-tile="{slug}"><span class="tile-word">{E(label)}</span></div>'
        f'<div class="tile-txt"><span class="label">{E(desc)}</span><h2>{E(label)}</h2><span class="go">Explore <span class="n" data-count="{slug}"></span></span></div></a>'
        for i, (slug, label, desc, _) in enumerate(SECTIONS))
    body = head("Shahrokh Heidari — Graphic Design & Illustration",
                "Shahrokh Heidari, graphic designer and illustrator based in Reims, France.", p)
    body += header(p, "")
    body += f"""<main id="main">
<section class="hero" id="hero" hidden aria-label="Selected works">
<div class="slides" id="slides"></div>
<button class="hero-prev" type="button" aria-label="Previous">←</button><button class="hero-next" type="button" aria-label="Next">→</button>
<p class="hero-cap" id="hero-cap"></p>
</section>
<section class="intro wrap">
<p class="lede" data-site="intro"></p>
<p class="meta">Graphic designer · Illustrator · Editorial cartoonist<br><span data-site="location"></span></p>
</section>
<section class="tiles wrap">{tiles}</section>
<section class="band split wrap" data-show-if="published_in">
<p class="label">Published in</p>
<ul class="press" data-site="published_in"></ul>
</section>
<section class="band split wrap">
<p class="label">Commissions &amp; collaborations</p>
<div><a class="mail" href="contact/">Start a conversation →</a></div>
</section>
</main>
"""
    body += footer(p)
    write("index.html", body.replace("</head>", LDJSON + "\n</head>", 1))



MORE = {
    "editorial-cartoons": [("Cartoon Movement", "Editorial Cartoons"), ("Instagram", "Editorial Cartoons"), ("X", "Editorial and Professional Activity")],
    "illustration": [("Instagram", "Editorial Cartoons")],
    "press": [("Cartoon Movement", "Editorial Cartoons"), ("X", "Editorial and Professional Activity"), ("Instagram", "Editorial Cartoons")],
    "design": [("Behance", "Graphic Design"), ("Instagram", "Graphic Design")],
    "logos": [("Behance", "Graphic Design"), ("Instagram", "Graphic Design")],
    "covers": [("Behance", "Graphic Design"), ("Instagram", "Graphic Design")],
    "photography": [("Instagram", "Photography")],
    "studio": [("YouTube", "Process and Animation")],
    "video": [("YouTube", "Process and Animation")],
    "exhibitions": [("X", "Editorial and Professional Activity")],
}


def more_links(slug):
    import json as _j
    soc = _j.load(open(ROOT / "content" / "site.json", encoding="utf-8")).get("social", [])
    out = []
    for plat, cat in MORE.get(slug, []):
        for x in soc:
            if x.get("platform") == plat and x.get("category") == cat and x.get("url"):
                out.append(f'<a href="{E(x["url"])}" target="_blank" rel="noopener">{E(plat)} <span>{E(cat)}</span> ↗</a>')
    if not out:
        return ""
    return '<aside class="more"><p>See more</p><div>' + "".join(out) + "</div></aside>"


def section(slug, label, desc, cats):
    p = "../"
    catlist = "".join(f"<li>{E(c)}</li>" for c in cats)
    shop_note = ""
    if slug == "shop":
        shop_note = '<p class="note" data-i18n="shop.note">Archival giclée prints of selected illustrations, printed in France. Online checkout is on its way; until then, request a print and I will reply with sizes, framing and prices.</p>'
    body = head(f"{label} — Shahrokh Heidari", desc, p) + header(p, slug)
    body += f"""<main id="main" class="wrap">
<div class="page-head"><h1 data-i18n="nav.{slug}">{E(label)}</h1><p data-i18n="desc.{slug}">{E(desc)}</p>{shop_note}</div>
<button class="ftab toolbar" type="button" aria-expanded="false" aria-controls="fpanel" hidden>Filter</button>
<aside class="fpanel" id="fpanel" aria-label="Filter" hidden><button class="fclose" type="button">Close</button>
<div class="chips" role="group" aria-label="Category"></div>
<div class="modes" role="group" aria-label="View"><button type="button" data-mode="grid" aria-pressed="true">Grid</button><button type="button" data-mode="index" aria-pressed="false">Index</button></div></aside>
<div id="works" data-section="{slug}"></div>
<div class="empty" id="empty" hidden>
<b data-i18n="empty.t">Works are being added.</b>
<p data-i18n="empty.p">This section will show its works as they are published. It is organised into:</p>
<ul class="cats">{catlist}</ul>
</div>
{more_links(slug)}
</main>
"""
    body += footer(p)
    write(f"{slug}/index.html", body)


def secondary(slug, label, desc):
    p = "../"
    body = head(f"{label} — Shahrokh Heidari", desc, p) + header(p, slug)
    body += f"""<main id="main" class="wrap">
<div class="page-head"><h1 data-i18n="nav.{slug}">{E(label)}</h1><p data-i18n="desc.{slug}">{E(desc)}</p></div>
<div id="works" data-section="{'*' if slug == 'archive' else slug}"></div>
<div class="empty" id="empty" hidden><b data-i18n="empty.t">Works are being added.</b><p data-i18n="soon">This page will be filled as content is approved.</p></div>
</main>
"""
    body += footer(p)
    write(f"{slug}/index.html", body)


def about():
    p = "../"
    body = head("About — Shahrokh Heidari", "Biography, CV, awards and publications.", p) + header(p, "about")
    body += """<main id="main" class="wrap">
<div class="about-head"><div class="page-head"><h1>About</h1><p data-site="intro"></p></div><figure class="portrait"><img data-site="portrait" alt="Portrait of Shahrokh Heidari" width="1400" height="1400"></figure></div>
<section class="split band" style="padding-top:0">
<p class="label" data-i18n="cv">Curriculum vitae</p>
<ul class="facts">
<li><span data-i18n="based">Based in</span><span data-site="location"></span></li>
<li><span data-i18n="published">Published in</span><span data-site="published_in_inline"></span></li>
<li><span>Biography</span><span>Born in 1978 in Ahvaz, southern Iran, Shahrokh Heidari grew up through revolution and war; his school bus stop stood beside Karoun prison, known for its public executions. For more than three decades he has worked at the crossing of political satire, social critique and visual resistance, in a hyperrealist, conceptual style where irony and absurdity meet political depth. In exile since 2012, he now lives and works in Reims, France.</span></li>
<li><span>Awards</span><span>More than 120 international prizes in editorial cartooning, graphic art and documentary photography, including the Grand Prix of Euro-Kartoenale 2025 (Belgium), naming him best European cartoonist of the year, and two Aydın Doğan International Cartoon Competition prizes (Turkey, 2019 and 2020). Awarded in France, Italy, Croatia, Japan, South Korea, Iran, Turkey, Poland, Bosnia, Montenegro and elsewhere.</span></li>
<li><span>Exhibitions</span><span>More than 150 group exhibitions in 24 countries and several solo shows. Most recently <em>Vivre entre les lignes</em> (Living Between the Lines), 36 works, Galerie Parallèle, Reims, 25 April – 26 May 2025.</span></li>
<li><span>Publications</span><span>Le Monde, Courrier International, Le Monde diplomatique – Moyen-Orient, Siné Mensuel, Charlie Hebdo, Revue 360°; Iranian titles including Hamshahri, Neshat, Shargh, Tavaana, Nakhl and Hamsayeh (several later banned); online with al-Araby al-Jadeed, Radio Farda, BBC Persian, TV5 Monde, Arte and IranWire.</span></li>
<li><span>Technique</span><span>Press drawings in black ink with steel nibs and dense hatching; digital works painted on iPad in Procreate, with figures and settings often modelled in 3D first.</span></li>
<li><span>Elsewhere</span><ul class="social" data-site="social"></ul></li>
</ul>
</section>
__DOWNLOADS__
</main>
"""
    body = body.replace("__DOWNLOADS__", downloads_block())
    body += footer(p)
    write("about/index.html", body)


def contact():
    p = "../"
    kinds = ["Graphic Design Commission", "Illustration Commission", "Editorial Commission",
             "Art Direction", "Photography", "Artwork Purchase", "Exhibition Invitation",
             "Gallery Collaboration", "Image Licensing", "Press Interview", "Workshop", "General Inquiry"]
    opts = "".join(f'<option value="{E(k)}">{E(k)}</option>' for k in kinds)
    _s = json.load(open(ROOT / "content" / "site.json", encoding="utf-8"))
    if _s.get("web3forms_key"):
        action = "https://api.web3forms.com/submit"
        hidden = (f'<input type="hidden" name="access_key" value="{E(_s["web3forms_key"])}">'
                  '<input type="hidden" name="subject" value="New message from shahrokh.xyz">'
                  '<input type="hidden" name="from_name" value="shahrokh.xyz">'
                  '<input type="hidden" name="redirect" value="https://shahrokh.xyz/contact/?sent=1">'
                  '<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">')
    else:
        action = _s.get("form_action", "")
        hidden = ('<input type="hidden" name="_subject" value="New message from shahrokh.xyz">'
                  '<input type="hidden" name="_template" value="table">'
                  '<input type="hidden" name="_next" value="https://shahrokh.xyz/contact/?sent=1">'
                  '<input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">')
    body = head("Contact — Shahrokh Heidari", "Commissions and collaborations.", p) + header(p, "contact")
    body += f"""<main id="main" class="wrap">
<div class="page-head"><h1 data-i18n="nav.contact">Contact</h1><p data-i18n="desc.contact">Commissions and collaborations.</p></div>
<div class="contact-grid">
<form class="cform" id="cform" action="{E(action)}" method="POST">
{hidden}
<p class="sent" id="sent" hidden>Thank you — your message has been sent. I will reply as soon as I can.</p>
<label>Name<input name="name" required autocomplete="name"></label>
<label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>Organisation <span>(optional)</span><input name="organisation" autocomplete="organization"></label>
<label>Subject<select name="inquiry" required><option value="">Choose…</option>{opts}</select></label>
<label>Message<textarea name="message" rows="7" required></textarea></label>
<button type="submit">Send message</button>
<p class="fine">Your details are used only to reply to you.</p>
</form>
<aside><p class="label">Elsewhere</p><ul class="social big" data-site="social"></ul></aside>
</div>
</main>
"""
    body += footer(p)
    write("contact/index.html", body)


def notfound():
    p = "/"
    body = head("Page not found — Shahrokh Heidari", "Page not found.", p) + header(p, "")
    body += """<main id="main" class="wrap"><div class="page-head"><h1>404</h1><p data-i18n="nf">This page does not exist.</p></div></main>"""
    body += footer(p)
    write("404.html", body)


def licensing():
    p = "../"
    req = "../contact/?inquiry=" + "Image%20Licensing"
    body = head("Licensing — Shahrokh Heidari", "Licensing of cartoons, illustrations and photographs for editorial, commercial and educational use.", p) + header(p, "licensing")
    body += f"""<main id="main" class="wrap">
<div class="page-head"><h1>Licensing</h1><p>Use an existing cartoon, illustration or photograph in your publication, campaign, exhibition or classroom.</p></div>
<ul class="facts lic">
<li><span>Editorial</span><span>Newspapers, magazines, books, online media and broadcast. Existing works can be licensed for a single issue, an article or a series.</span></li>
<li><span>Commercial</span><span>Advertising, campaigns, packaging and merchandise. Terms depend on territory, duration and print run.</span></li>
<li><span>Exhibitions &amp; education</span><span>Festivals, galleries, NGOs, schools and universities. Reduced terms for non-profit and educational use.</span></li>
<li><span>What you receive</span><span>High-resolution files prepared for print or screen, a written licence, and the credit line &ldquo;&copy; Shahrokh Heidari&rdquo;.</span></li>
<li><span>New work</span><span>For a cartoon or illustration made for your story or brief, ask for a commission instead.</span></li>
</ul>
<p class="lic-cta"><a class="mail" href="{req}">Request a licence →</a></p>
__DOWNLOADS__
</main>
"""
    body = body.replace("__DOWNLOADS__", downloads_block())
    body += footer(p)
    write("licensing/index.html", body)


def downloads_block():
    files = [("downloads/shahrokh-heidari-press-kit.pdf", "Press kit", "Biography, awards, exhibitions and selected works"),
             ("downloads/shahrokh-heidari-cartoon-portfolio.pdf", "Cartoon portfolio", "A selection of cartoons and illustrations")]
    have = [(f, t, d) for f, t, d in files if (ROOT / f).exists()]
    if not have:
        return ""
    lis = "".join(f'<li><a href="{SITE}{f}" download data-goatcounter-click="download/{f.split("/")[-1]}"><b>{E(t)}</b> <span>{E(d)} · PDF</span></a></li>' for f, t, d in have)
    return f'<section class="dl"><p class="label">Downloads</p><ul>{lis}</ul></section>'


def redirect(path, to):
    f = ROOT / path
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(f'<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url={to}"><link rel="canonical" href="{SITE}{to.strip("/")}/"><title>Moved</title><a href="{to}">{to}</a>', encoding="utf-8")


def sitemap():
    urls = "".join(f"<url><loc>{u}</loc></url>" for u in dict.fromkeys(PAGES))
    (ROOT / "sitemap.xml").write_text(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>', encoding="utf-8")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n", encoding="utf-8")


if __name__ == "__main__":
    home()
    for s in SECTIONS:
        section(*s)
    for s in SECONDARY:
        secondary(*s)
    about(); contact(); licensing(); notfound()
    redirect("video/index.html", "/studio/"); redirect("journal/index.html", "/")
    sitemap()
    print("built", len(PAGES), "pages")
