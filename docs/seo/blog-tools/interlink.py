from blogkit import *
import html as H

posts = {}
for f in sorted(BLOG.glob("*.html")):
    if f.stem == "index":
        continue
    s = f.read_text(encoding="utf-8")
    posts[f.stem] = H.unescape(re.search(r"<h1>(.*?)</h1>", s).group(1))

M = {
    # planning
    "best-time-to-visit-india": ["best-places-to-visit-in-india-in-january", "new-year-in-india-2027", "india-itinerary-2-weeks", "best-time-to-visit-rajasthan", "best-time-to-visit-manali", "taj-mahal-tickets-timings"],
    "best-places-to-visit-in-india-in-january": ["new-year-in-india-2027", "best-time-to-visit-india", "india-itinerary-2-weeks", "things-to-do-in-jaipur", "best-time-to-visit-manali", "same-day-agra-taj-mahal-tour-from-delhi"],
    "new-year-in-india-2027": ["best-places-to-visit-in-india-in-january", "best-time-to-visit-india", "same-day-agra-taj-mahal-tour-from-delhi", "things-to-do-in-jaipur", "best-time-to-visit-manali", "nainital-mussoorie-trip-from-delhi"],
    "india-itinerary-2-weeks": ["north-india-itinerary", "golden-triangle-tour-itinerary", "best-time-to-visit-india", "rajasthan-tour-packages", "private-car-with-driver-india", "is-india-safe-for-tourists"],
    "north-india-itinerary": ["india-itinerary-2-weeks", "golden-triangle-tour-itinerary", "best-time-to-visit-india", "rajasthan-tour-packages", "rishikesh-travel-guide", "private-car-with-driver-india"],
    "golden-triangle-tour-itinerary": ["india-itinerary-2-weeks", "same-day-agra-taj-mahal-tour-from-delhi", "things-to-do-in-delhi", "things-to-do-in-jaipur", "taj-mahal-tickets-timings", "best-time-to-visit-india"],
    "is-india-safe-for-tourists": ["private-car-with-driver-india", "best-time-to-visit-india", "india-itinerary-2-weeks", "golden-triangle-tour-itinerary", "taj-mahal-tour-from-delhi-airport-layover"],
    "private-car-with-driver-india": ["golden-triangle-tour-itinerary", "india-itinerary-2-weeks", "is-india-safe-for-tourists", "same-day-agra-taj-mahal-tour-from-delhi", "rajasthan-tour-packages"],
    # same-day Taj Mahal cluster
    "same-day-agra-taj-mahal-tour-from-delhi": ["taj-mahal-sunrise-tour-from-delhi", "delhi-to-agra-by-gatimaan-express", "taj-mahal-tour-from-delhi-airport-layover", "taj-mahal-tickets-timings", "taj-mahal-tour-package", "fatehpur-sikri-guide", "agra-me-ghumne-ki-jagah"],
    "taj-mahal-sunrise-tour-from-delhi": ["same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-tickets-timings", "delhi-to-agra-by-gatimaan-express", "taj-mahal-tour-package", "best-places-to-visit-in-india-in-january"],
    "delhi-to-agra-by-gatimaan-express": ["same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tickets-timings", "taj-mahal-tour-from-delhi-airport-layover", "fatehpur-sikri-guide"],
    "taj-mahal-tour-from-delhi-airport-layover": ["same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-tickets-timings", "things-to-do-in-delhi", "is-india-safe-for-tourists", "delhi-to-agra-by-gatimaan-express"],
    "taj-mahal-tickets-timings": ["same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tour-package", "fatehpur-sikri-guide", "agra-me-ghumne-ki-jagah", "golden-triangle-tour-itinerary"],
    "taj-mahal-tour-package": ["same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-sunrise-tour-from-delhi", "taj-mahal-tickets-timings", "golden-triangle-tour-itinerary", "fatehpur-sikri-guide"],
    "fatehpur-sikri-guide": ["same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-tickets-timings", "golden-triangle-tour-itinerary", "things-to-do-in-jaipur", "agra-me-ghumne-ki-jagah"],
    "agra-me-ghumne-ki-jagah": ["delhi-me-ghumne-ki-jagah", "mathura-vrindavan-me-ghumne-ki-jagah", "jaipur-me-ghumne-ki-jagah", "same-day-agra-taj-mahal-tour-from-delhi", "taj-mahal-tickets-timings"],
    # Delhi / Jaipur
    "things-to-do-in-delhi": ["same-day-agra-taj-mahal-tour-from-delhi", "golden-triangle-tour-itinerary", "things-to-do-in-jaipur", "delhi-me-ghumne-ki-jagah", "taj-mahal-tour-from-delhi-airport-layover"],
    "things-to-do-in-jaipur": ["jaipur-tour-package", "golden-triangle-tour-itinerary", "best-time-to-visit-rajasthan", "best-places-to-visit-in-india-in-january", "jaipur-me-ghumne-ki-jagah"],
    "jaipur-tour-package": ["things-to-do-in-jaipur", "golden-triangle-tour-itinerary", "rajasthan-tour-packages", "same-day-agra-taj-mahal-tour-from-delhi", "jaipur-me-ghumne-ki-jagah"],
    "delhi-me-ghumne-ki-jagah": ["agra-me-ghumne-ki-jagah", "mathura-vrindavan-me-ghumne-ki-jagah", "jaipur-me-ghumne-ki-jagah", "things-to-do-in-delhi", "manali-me-ghumne-ki-jagah"],
    "jaipur-me-ghumne-ki-jagah": ["rajasthan-me-ghumne-ki-jagah", "agra-me-ghumne-ki-jagah", "delhi-me-ghumne-ki-jagah", "things-to-do-in-jaipur", "jaipur-tour-package"],
    "mathura-vrindavan-me-ghumne-ki-jagah": ["agra-me-ghumne-ki-jagah", "delhi-me-ghumne-ki-jagah", "jaipur-me-ghumne-ki-jagah", "same-day-agra-taj-mahal-tour-from-delhi"],
    # Rajasthan
    "rajasthan-tour-packages": ["best-time-to-visit-rajasthan", "india-itinerary-2-weeks", "things-to-do-in-jaipur", "pushkar-camel-fair-2027", "rajasthan-me-ghumne-ki-jagah", "new-year-in-india-2027"],
    "best-time-to-visit-rajasthan": ["rajasthan-tour-packages", "pushkar-camel-fair-2027", "best-places-to-visit-in-india-in-january", "best-time-to-visit-india", "things-to-do-in-jaipur"],
    "pushkar-camel-fair-2027": ["rajasthan-tour-packages", "best-time-to-visit-rajasthan", "best-time-to-visit-india", "things-to-do-in-jaipur", "rajasthan-me-ghumne-ki-jagah"],
    "rajasthan-me-ghumne-ki-jagah": ["jaipur-me-ghumne-ki-jagah", "rajasthan-tour-packages", "best-time-to-visit-rajasthan", "delhi-me-ghumne-ki-jagah", "agra-me-ghumne-ki-jagah"],
    # Uttarakhand
    "char-dham-yatra-registration-2027": ["do-dham-yatra-kedarnath-badrinath", "best-time-to-visit-kedarnath", "rishikesh-travel-guide", "valley-of-flowers-trek", "best-time-to-visit-india"],
    "best-time-to-visit-kedarnath": ["char-dham-yatra-registration-2027", "do-dham-yatra-kedarnath-badrinath", "rishikesh-travel-guide", "valley-of-flowers-trek"],
    "do-dham-yatra-kedarnath-badrinath": ["char-dham-yatra-registration-2027", "best-time-to-visit-kedarnath", "valley-of-flowers-trek", "rishikesh-travel-guide"],
    "rishikesh-travel-guide": ["char-dham-yatra-registration-2027", "nainital-mussoorie-trip-from-delhi", "india-itinerary-2-weeks", "north-india-itinerary", "new-year-in-india-2027"],
    "valley-of-flowers-trek": ["char-dham-yatra-registration-2027", "do-dham-yatra-kedarnath-badrinath", "best-time-to-visit-kedarnath", "rishikesh-travel-guide"],
    "nainital-mussoorie-trip-from-delhi": ["rishikesh-travel-guide", "new-year-in-india-2027", "best-time-to-visit-manali", "best-places-to-visit-in-india-in-january"],
    # Himachal
    "best-time-to-visit-manali": ["manali-me-ghumne-ki-jagah", "spiti-valley-travel-guide", "best-places-to-visit-in-india-in-january", "new-year-in-india-2027", "nainital-mussoorie-trip-from-delhi"],
    "spiti-valley-travel-guide": ["best-time-to-visit-manali", "manali-me-ghumne-ki-jagah", "north-india-itinerary", "best-time-to-visit-india"],
    "manali-me-ghumne-ki-jagah": ["best-time-to-visit-manali", "spiti-valley-travel-guide", "delhi-me-ghumne-ki-jagah", "rajasthan-me-ghumne-ki-jagah"],
}

missing = set(posts) - set(M)
assert not missing, missing
for k, v in M.items():
    for t in v:
        assert t in posts and t != k, (k, t)

pat = re.compile(r"<!-- related-guides:start -->.*?<!-- related-guides:end -->", re.S)
for slug, targets in M.items():
    f = BLOG / f"{slug}.html"
    s = f.read_text(encoding="utf-8")
    h2 = "Aur guides padhein" if "-me-ghumne-ki-jagah" in slug else "Related guides"
    block = ('<!-- related-guides:start --><section class="related-guides"><h2>' + h2 + "</h2><ul>"
             + "".join(f'<li><a href="/blog/{t}">{e(posts[t])}</a></li>' for t in targets)
             + "</ul></section><!-- related-guides:end -->")
    assert pat.search(s), slug
    s = pat.sub(lambda m: block, s, count=1)
    f.write_text(s, encoding="utf-8", newline="\n")

texts = {o: (BLOG / f"{o}.html").read_text(encoding="utf-8") for o in posts}
inbound = {s: sum(1 for o in posts if o != s and f'href="/blog/{s}"' in texts[o]) for s in posts}
for k, v in sorted(inbound.items(), key=lambda x: x[1]):
    print(v, k)
