from blogkit import *
import html as H, json

f = BLOG / "index.html"
s = f.read_text(encoding="utf-8")


def meta(slug):
    t = (BLOG / f"{slug}.html").read_text(encoding="utf-8")
    h1 = H.unescape(re.search(r"<h1>(.*?)</h1>", t).group(1))
    d = H.unescape(re.search(r'<meta name="description" content="([^"]*)"', t).group(1))
    pill = H.unescape(re.search(r'<span class="pill">(.*?)</span>', t).group(1))
    read = re.search(r"· (\d+) min read", t).group(1)
    pub = re.search(r'"datePublished": "([^"]+)"', t).group(1)
    return h1, d, pill, read, pub


def card(slug):
    h1, d, pill, read, _ = meta(slug)
    t = (BLOG / f"{slug}.html").read_text(encoding="utf-8")
    img = re.search(r'property="og:image" content="([^"]+)"', t).group(1).replace("w=1200", "w=640")
    alt = re.search(r'<img src="[^"]+" alt="([^"]*)"', t[t.index("<article>"):])
    tag = f'<img class="card-img" src="{img}" alt="{alt.group(1) if alt else ""}" width="640" height="400" loading="lazy">'
    return (f'<a class="card" href="/blog/{slug}">{tag}<span class="pill">{e(pill)}</span><h3>{e(h1)}</h3>'
            f'<p>{e(d)}</p><span class="more">Read guide · {read} min →</span></a>')


# 1. refresh existing cards whose headline/description changed
for slug in ["best-time-to-visit-india", "taj-mahal-tickets-timings", "same-day-agra-taj-mahal-tour-from-delhi"]:
    s, n = re.subn(rf'<a class="card" href="/blog/{slug}">.*?</a>', lambda m: card(slug), s, count=1, flags=re.S)
    assert n == 1, slug

# 2. add new cards
plan_new = ["best-places-to-visit-in-india-in-january", "new-year-in-india-2027", "india-itinerary-2-weeks"]
anchor = card("best-time-to-visit-india")
s = s.replace(anchor, anchor + "".join(card(x) for x in plan_new), 1)
taj_new = ["taj-mahal-sunrise-tour-from-delhi", "delhi-to-agra-by-gatimaan-express", "taj-mahal-tour-from-delhi-airport-layover"]
anchor = card("same-day-agra-taj-mahal-tour-from-delhi")
s = s.replace(anchor, anchor + "".join(card(x) for x in taj_new), 1)

# 3. rebuild the CollectionPage hasPart list from the cards, in page order
m = re.search(r'<script type="application/ld\+json">(\{"@context": "https://schema.org", "@type": "CollectionPage".*?)</script>', s)
ld = json.loads(m.group(1))
parts = []
for slug in re.findall(r'<a class="card" href="/blog/([^"]+)"', s):
    h1, _, _, _, pub = meta(slug)
    lang = "hi-Latn" if "-me-ghumne-ki-jagah" in slug else "en-IN"
    parts.append({"@type": "BlogPosting", "headline": h1, "url": f"{SITE}/blog/{slug}", "datePublished": pub, "inLanguage": lang})
ld["hasPart"] = parts
s = s.replace(m.group(1), json.dumps(ld, ensure_ascii=False))
f.write_text(s, encoding="utf-8", newline="\n")
print(len(parts), "posts in index")
