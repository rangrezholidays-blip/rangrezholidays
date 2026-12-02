"""Give every static blog page the same header as the Next.js site: offer strip, logo, the same
menu (with drop-downs) and the Enquire Now button. Keep the menu in sync with src/components/Navbar.tsx.
Run from the repo root: python docs/seo/blog-tools/blog_header.py"""
import pathlib, re, html

BLOG = pathlib.Path("public/blog")
WA = "https://wa.me/918527221039?text=Namaste%20Rangrez%20Holidays%2C%20I%20want%20to%20plan%20a%20trip."

MENUS = [
    ("Destinations", "/destinations", [("Where we travel", [
        ("/destination/delhi", "Delhi", "Old Delhi, Mughal tombs, markets"),
        ("/destination/agra", "Agra", "Taj Mahal and Agra Fort"),
        ("/destination/rajasthan", "Rajasthan", "Forts, palaces and desert"),
        ("/destination/uttarakhand", "Uttarakhand", "Char Dham, Rishikesh, hills"),
        ("/destination/himachal", "Himachal", "Shimla, Manali, Spiti")])]),
    ("Tours", "/tours", [
        ("Popular tours", [
            ("/golden-triangle-tour-packages", "Golden Triangle tours", ""),
            ("/tour/same-day-agra-taj-mahal", "Same day Taj Mahal tour", ""),
            ("/tour/rajasthan-royal-heritage", "Rajasthan tour", ""),
            ("/tour/char-dham-yatra-sacred", "Char Dham Yatra", ""),
            ("/tour/himachal-shimla-manali-delight", "Shimla and Manali", ""),
            ("/tours", "All tour packages", "")]),
        ("Travel styles", [
            ("/travel-style/family", "Family holidays", ""),
            ("/travel-style/honeymoon", "Honeymoon", ""),
            ("/travel-style/friends", "Friends and groups", ""),
            ("/travel-style/solo", "Solo travel", ""),
            ("/travel-style/corporate", "Corporate trips", ""),
            ("/india-tours-from-uk", "Travelling from the UK", "")])]),
    ("Taxi", "/taxi", None),
    ("Reviews", "/reviews", None),
    ("Offers", "/offers", [("Current offers", [
        ("/offers/new-year-tour-offer", "New Year offer", "25% off"),
        ("/offers/group-tour-packages-from-delhi", "Group and family deal", "Group rates"),
        ("/offers/free-delhi-airport-pickup", "Free airport pickup", "Free pickup"),
        ("/offers/early-bird-tour-offer", "Early-bird saving", "Book early, save"),
        ("/offers/honeymoon-package-offer", "Honeymoon add-ons", "Free romantic extra")])]),
    ("Blog", "/blog", None),
]

CHEVRON = ('<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>')


def menu_html():
    out = []
    for label, href, groups in MENUS:
        cur = ' aria-current="page"' if label == "Blog" else ""
        if not groups:
            out.append(f'<a href="{href}"{cur}>{label}</a>')
            continue
        cols = "".join(
            f'<div><p class="dd-title">{html.escape(t)}</p><ul>' + "".join(
                f'<li><a href="{h}"><span>{html.escape(l)}</span>' + (f'<small>{html.escape(n)}</small>' if n else "") + "</a></li>"
                for h, l, n in links) + "</ul></div>"
            for t, links in groups)
        wide = " dd-wide" if len(groups) > 1 else ""
        out.append(f'<div class="dd"><a href="{href}">{label}{CHEVRON}</a><div class="dd-panel"><div class="dd-box{wide}">{cols}</div></div></div>')
    return "".join(out)


HEADER = (
    '<div class="topbar"><div class="wrap">'
    '<a class="topbar-offer" href="/offers/new-year-tour-offer"><strong>New Year offer: 25% off all tours and taxi.</strong> '
    '<span>Book by 31 December</span></a>'
    '<p class="topbar-links"><a href="tel:+918527221039">+91 85272 21039</a>'
    f'<a href="{WA}" target="_blank" rel="noopener">WhatsApp</a></p>'
    '</div></div>\n'
    '<header class="site-header"><div class="wrap">\n'
    '<a class="brand" href="/" aria-label="Rangrez Holidays home"><img src="/brand/logo.png" alt="Rangrez Holidays" width="108" height="48"></a>\n'
    f'<nav aria-label="Main">{menu_html()}</nav>\n'
    '<a class="btn btn-sm header-cta" href="/contact">Enquire Now</a>\n'
    '<a class="header-call" href="tel:+918527221039" aria-label="Call +91 85272 21039">'
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>\n'
    '</div></header>'
)

if __name__ == "__main__":
    pat = re.compile(r'(?:<div class="topbar">.*?</div></div>\n)?<header class="site-header">.*?</header>', re.S)
    for f in sorted(BLOG.glob("*.html")):
        s = f.read_text(encoding="utf-8")
        new, n = pat.subn(lambda m: HEADER, s, count=1)
        assert n == 1, f.name
        if new != s:
            f.write_text(new, encoding="utf-8", newline="\n")
    print("headers updated")
