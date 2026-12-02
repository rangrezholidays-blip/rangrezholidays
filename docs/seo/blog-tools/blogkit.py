"""Render Rangrez Holidays blog posts in the same template as public/blog/best-time-to-visit-india.html."""
import html, json, re, pathlib, urllib.parse

REPO = pathlib.Path(r"C:/Users/dell/Downloads/rangrez-holidays")
BLOG = REPO / "public" / "blog"
SITE = "https://www.rangrezholidays.com"
WA = "918527221039"
TEMPLATE = (BLOG / "best-time-to-visit-india.html").read_text(encoding="utf-8")

IMG = {
    "taj": "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop",
    "taj2": "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop",
    "jaipur": "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
    "jaipur2": "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop",
    "delhi": "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
    "manali": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop",
    "hills": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
    "fort": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop",
}

PACKAGES = [
    "The Royal Golden Triangle Tour",
    "Grand Rajasthan Royalty & Desert Haveli Expedition",
    "Sacred Char Dham Yatra Pilgrimage",
    "Same Day Taj Mahal & Agra Heritage Tour",
    "Same Day Delhi Imperial & Mughal Heritage Tour",
    "Same Day Jaipur Pink City Excursion from Delhi",
    "Same Day Mathura & Vrindavan Krishna Darshan",
    "Shimla, Kullu & Manali Alpine Himalayan Escape",
    "Exotic Spiti Valley 4x4 High-Altitude Road Expedition",
]

e = lambda s: html.escape(s, quote=True)


def wa(text):
    return f"https://wa.me/{WA}?text=" + urllib.parse.quote(text)


def cta(lead, wa_text):
    return (f'<div class="callout cta"><p><strong>{lead}</strong> Send your dates and we reply with a private plan and quote, '
            f'usually the same day. Or call <a href="tel:+918527221039">+91 85272 21039</a>.</p>'
            f'<a class="btn" href="/contact">Enquire Now</a><a class="btn btn-wa" href="{e(wa(wa_text))}">WhatsApp us</a></div>')


def table(head, rows):
    th = "".join(f'<th scope="col">{h}</th>' for h in head)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'


def ul(items):
    return "<ul>" + "".join(f"<li>{i}</li>" for i in items) + "</ul>"


def strip_tags(s):
    return re.sub(r"<[^>]+>", "", s)


def render(p):
    """p: dict with slug,title,description,h1,pill,keywords,image,image_alt,caption,date,published,
    read,intro(html),sections[(id,toc,h2,html)],faq[(q,a)],tours[(href,label)],package,wa_text,lang"""
    url = f"{SITE}/blog/{p['slug']}"
    lang = p.get("lang", "en-IN")
    pub = p.get("published", p["date"])
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}} for q, a in p["faq"]]}
    post_ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["h1"], "description": p["description"],
               "image": p["image"], "datePublished": pub, "dateModified": p["date"],
               "author": {"@type": "Organization", "name": "Rangrez Holidays", "url": SITE},
               "publisher": {"@type": "Organization", "name": "Rangrez Holidays", "url": SITE,
                             "logo": {"@type": "ImageObject", "url": f"{SITE}/icon.png"}},
               "mainEntityOfPage": {"@type": "WebPage", "@id": url}, "inLanguage": lang}
    if p.get("about"):
        post_ld["about"] = p["about"]
    crumb_ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": "Blog", "item": f"{SITE}/blog"},
        {"@type": "ListItem", "position": 3, "name": p["h1"], "item": url}]}
    lds = [post_ld, crumb_ld, faq_ld] + p.get("extra_ld", [])

    head_tpl = TEMPLATE[: TEMPLATE.index("<body>")]
    # keep fonts/css/analytics lines from template, replace per-page meta + JSON-LD
    keep = [l for l in head_tpl.splitlines() if l.startswith(("<link rel=\"icon\"", "<link rel=\"preconnect\"", "<link href=\"https://fonts", "<link rel=\"stylesheet\"", "<script async src=\"https://www.googletagmanager", "<script>window.dataLayer"))]
    title_full = f"{p['title']}"
    d = e(p["description"])
    head = [
        "<!doctype html>", f'<html lang="{"en" if lang.startswith("en") else lang}">', "<head>", '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        f"<title>{e(title_full)}</title>", f'<meta name="description" content="{d}">',
        f'<link rel="canonical" href="{url}">', '<meta name="robots" content="index, follow, max-image-preview:large">',
        '<meta property="og:site_name" content="Rangrez Holidays">', f'<meta property="og:locale" content="{p.get("og_locale", "en_IN")}">',
        f'<meta property="og:title" content="{e(title_full)}">', f'<meta property="og:description" content="{d}">',
        f'<meta property="og:url" content="{url}">', f'<meta property="og:image" content="{p["image"]}">',
        f'<meta property="og:updated_time" content="{p["date"]}">', '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{e(title_full)}">', f'<meta name="twitter:description" content="{d}">',
        f'<meta name="twitter:image" content="{p["image"]}">', '<meta property="og:type" content="article">',
        f'<meta property="article:published_time" content="{pub}">', f'<meta property="article:modified_time" content="{p["date"]}">',
        f'<meta property="article:section" content="{e(p["pill"])}">', f'<meta name="keywords" content="{e(p["keywords"])}">',
    ] + keep[:5] + [f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in lds] + keep[5:] + ["</head>"]

    body_start = TEMPLATE[TEMPLATE.index("<body>"): TEMPLATE.index('<div class="hero">')]
    from datetime import date
    dt = date.fromisoformat(p["date"])
    updated = f"{dt.strftime('%B')} {dt.day}, {dt.year}"
    hero = (f'<div class="hero"><div class="wrap">\n<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › '
            f'<a href="/blog">Blog</a> › <span>{e(p["pill"])}</span></nav>\n<span class="pill">{e(p["pill"])}</span>\n'
            f'<h1>{e(p["h1"])}</h1>\n<p class="meta">By Rangrez Holidays Travel Team · Updated {updated} · {p["read"]} min read</p>\n</div></div>\n'
            '<div class="wrap layout">\n<main>\n<article>\n')
    fig = (f'<figure style="margin:22px 0"><img src="{p["image"]}" alt="{e(p["image_alt"])}" width="1200" height="800" '
           f'fetchpriority="high" style="border-radius:14px;display:block"><figcaption class="muted" style="font-size:14px;margin-top:6px">'
           f'{p["caption"]}</figcaption></figure>')
    intro = f'<div class="intro">{p["intro"]}{fig}{cta(p.get("cta_lead", "Want this planned for you?"), p["wa_text"])}</div>'
    toc = ('<nav class="toc" aria-label="Contents"><strong>In this guide</strong><ol>' +
           "".join(f'<li><a href="#{sid}">{t}</a></li>' for sid, t, _, _ in p["sections"]) +
           '<li><a href="#faq">Frequently asked questions</a></li></ol></nav>')
    secs = "".join(f'<section id="{sid}"><h2>{h2}</h2>{body}</section>' for sid, _, h2, body in p["sections"])
    faq = ('<section id="faq"><h2>Frequently asked questions</h2>' +
           "".join(f"<details><summary>{e(q)}</summary><p>{a}</p></details>" for q, a in p["faq"]) + "</section>")
    end_cta = cta(p.get("end_lead", "Ready to plan your trip?"), p["wa_text"])
    tours = ('<section class="related"><h2>Tours for this trip</h2><ul>' +
             "".join(f'<li><a href="{h}">{e(l)}</a></li>' for h, l in p["tours"]) + "</ul></section>")
    article = intro + toc + secs + faq + end_cta + tours + "\n<!-- related-guides:start --><!-- related-guides:end -->\n</article>\n</main>\n"

    aside = TEMPLATE[TEMPLATE.index('<aside class="quote-card"'): TEMPLATE.index("</aside>") + len("</aside>")]
    aside = aside.replace('value="blog: best-time-to-visit-india"', f'value="blog: {p["slug"]}"')
    aside = aside.replace(' selected>', '>')
    pkg = e(p.get("package", "")) if p.get("package") else None
    if pkg:
        aside = aside.replace(f'<option value="{pkg}">', f'<option value="{pkg}" selected>', 1)
    old_wa = re.search(r'https://wa\.me/918527221039\?text=[^"]+', aside).group(0)
    aside = aside.replace(old_wa, e(wa(p["wa_text"])))
    tail = TEMPLATE[TEMPLATE.index("</aside>") + len("</aside>"):]
    old_wa2 = re.search(r'<div class="mobile-cta">.*?(https://wa\.me/918527221039\?text=[^"]+)', tail, re.S).group(1)
    tail = tail.replace(old_wa2, e(wa(p["wa_text"])))

    out = "\n".join(head) + "\n" + body_start + hero + article + aside + tail
    (BLOG / f"{p['slug']}.html").write_text(out, encoding="utf-8", newline="\n")
    return out
