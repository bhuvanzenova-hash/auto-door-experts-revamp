"""Writes the theme's setup/ folder: page and article content as WordPress blocks, plus images.

python3 tools/build-content.py          (run from anywhere; needs ffmpeg for WebP)
Tokens filled in by the setup tool: {{id:key}} and {{url:key}} for images, {{link:slug}} for pages.
"""
import html, json, os, re, shutil, subprocess
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent
IMG = SRC / "images"
OUT = ROOT / "autodoor/setup"
FFMPEG = os.environ.get("FFMPEG", str(Path.home() / ".local/tools/bin/ffmpeg"))

# ---------------------------------------------------------------- blocks
def j(d): return (" " + json.dumps(d, ensure_ascii=False, separators=(",", ":"))) if d else ""
def e(t): return t
def attr(cls): return {"className": cls} if cls else {}
def c(base, cls): return f"{base} {cls}".strip()

def group(cls, *kids, tag="div", anchor=None):
    a = {**({"tagName": tag} if tag != "div" else {}), **attr(cls)}
    i = f' id="{anchor}"' if anchor else ""
    return f'<!-- wp:group{j(a)} -->\n<{tag}{i} class="{c("wp-block-group", cls)}">' + "\n\n".join(kids) + f"</{tag}>\n<!-- /wp:group -->"
def section(cls, *kids, anchor=None): return group(cls, *kids, tag="section", anchor=anchor)
def wrap(*kids, cls=""): return group(c("wrap", cls), *kids)
def h(level, text, cls=""):
    a = {**({"level": level} if level != 2 else {}), **attr(cls)}
    return f'<!-- wp:heading{j(a)} -->\n<h{level} class="{c("wp-block-heading", cls)}">{text}</h{level}>\n<!-- /wp:heading -->'
def p(text, cls=""):
    k = f' class="{cls}"' if cls else ""
    return f"<!-- wp:paragraph{j(attr(cls))} -->\n<p{k}>{text}</p>\n<!-- /wp:paragraph -->"
def ul(items, cls="", ordered=False):
    t = "ol" if ordered else "ul"
    a = {**({"ordered": True} if ordered else {}), **attr(cls)}
    li = "\n\n".join(f"<!-- wp:list-item -->\n<li>{i}</li>\n<!-- /wp:list-item -->" for i in items)
    return f'<!-- wp:list{j(a)} -->\n<{t} class="{c("wp-block-list", cls)}">{li}</{t}>\n<!-- /wp:list -->'
def img(key, alt, cls=""):
    a = f'{{"id":{{{{id:{key}}}}},"sizeSlug":"full","linkDestination":"none"' + (f',"className":"{cls}"' if cls else "") + "}"
    return (f'<!-- wp:image {a} -->\n<figure class="{c("wp-block-image size-full", cls)}"><img src="{{{{url:{key}}}}}" alt="{html.escape(alt)}" '
            f'class="wp-image-{{{{id:{key}}}}}"/></figure>\n<!-- /wp:image -->')
def buttons(*bs):
    out = []
    for text, href, cls in bs:
        out.append(f'<!-- wp:button{j(attr(cls))} -->\n<div class="{c("wp-block-button", cls)}"><a class="wp-block-button__link wp-element-button" href="{href}">{text}</a></div>\n<!-- /wp:button -->')
    return '<!-- wp:buttons -->\n<div class="wp-block-buttons">' + "\n\n".join(out) + "</div>\n<!-- /wp:buttons -->"
def faq(q, a): return f'<!-- wp:details -->\n<details class="wp-block-details"><summary>{q}</summary>{p(a)}</details>\n<!-- /wp:details -->'
def sc(code): return f"<!-- wp:shortcode -->\n{code}\n<!-- /wp:shortcode -->"
def L(slug, tail=""): return f"{{{{link:{slug}}}}}{tail}"

# ---------------------------------------------------------------- pages
IND = [
    ("hospitals", "Hospitals and clinics", "health", "Wide automatic sliding entrance at a medical centre", "Beds and wheelchairs need a wide opening, and hands-free entry keeps shared surfaces to a minimum.",
     ["Touch-free sensors", "Wide clear openings", "24/7 breakdown service"]),
    ("aged-care", "Aged care", "aged", "Automatic sliding doors at an aged care entrance", "Standard timing closes too soon on residents with walkers and wheelchairs.",
     ["Slower opening and closing", "Longer hold-open time", "Wider sensor coverage"]),
    ("retail-centres", "Shopping centres", "shopping", "Shopping centre entrance with automatic sliding doors", "Thousands of openings a week wear out belts, rollers and sensors.",
     ["Heavy-duty operators", "Telescopic doors for trolleys", "Two planned services a year"]),
    ("pharmacies", "Pharmacies", "pharmacy", "Technicians working on a pharmacy sliding door", "The door runs all day, then has to lock properly every night.",
     ["Touch-free sliding doors", "After-hours locking", "Keypads and access control"]),
    ("warehouses", "Warehouses", "warehouse", "Automatic sliding door on a warehouse building", "Dust, heat and forklifts wear out an operator made for a shopfront.",
     ["Industrial operators", "Sensors placed away from dust", "Heavy-duty tracks"]),
    ("hotels", "Hotels", "hotel", "Automatic sliding doors opening into a hotel lobby", "Guests hear a noisy door before they reach reception.",
     ["Quiet operation", "Glass doors with slim frames", "Finishes to match the building"]),
    ("offices", "Offices and shops", "office", "Glass entrance at a city office building", "You need a tidy, reliable entrance without paying for heavy-duty gear.",
     ["Sliding and swing doors", "Regular servicing", "Work planned with your builder"]),
    ("government", "Public buildings and NDIS", "public", "Automatic doors on public building frontages", "Everyone has to be able to get in, and auditors will ask for paperwork.",
     ["AS 5007 compliant installs", "Disability access and NDIS work", "Written service records"]),
]

def home():
    svc = lambda key, alt, title, text, slug: group("svc", img(key, alt), group("svc__t", h(3, f'<a href="{L(slug)}">{title}</a>'), p(text)))
    return [
        sc('[autodoor_hero title="Automatic doors, installed, serviced and repaired" text="For shops, hospitals, offices and homes across Australia."]'),
        section("sec services", wrap(
            group("urgent", img("technician", "Technician repairing the operator above a sliding door"),
                  group("urgent__t", h(2, "Door stuck? Call us now."), p("Stuck open, stuck shut or closing on people. We take breakdown calls 24 hours a day."), sc("[autodoor_call]"), p(f'<a href="{L("emergency-breakdown-service")}">What to do while you wait</a>'))),
            group("svcs",
                  svc("handover", "Technicians handing over a finished entrance", "New doors", "Sliding and swing doors, supplied and installed.", "sales-and-installation"),
                  svc("servicing", "Technician recording a door service on a tablet", "Servicing", "Two planned visits a year, with a written report each time.", "periodic-maintenance"),
                  svc("pharmacy", "Technicians fitting a part to a sliding door", "Spare parts", "Sensors, belts, motors, locks and control boards.", "spare-parts")))),
        section("case", img("centre", "Shopping centre entrance with a wide sliding door"),
                group("case__t", p("80%", "case__n"), h(2, "fewer emergency callouts"),
                      p("A Prestons retail centre used to wait for its doors to break. Two planned services a year changed that."),
                      buttons(("See servicing", L("periodic-maintenance"), ""), ("Read the story", L("how-a-prestons-retail-centre-automatic-door-maintenance"), "is-line")))),
        section("ind", wrap(h(2, "What goes wrong in your building"), group("ind__items", *[
            group("ind__item", img(key, alt), h(3, name), p(prob), ul(fix), p(f'<a href="{L("industries")}#{slug}">More about {name[0].lower() + name[1:]}</a>'))
            for slug, name, key, alt, prob, fix in IND]))),
        sc('[autodoor_showroom title="Walk up to our doors in 3D" text="Step into the courtyard, look around and open the doors."]'),
        sc("[autodoor_quote]"),
        section("sec ask", wrap(
            group("ask__q", h(2, "Common questions"),
                  faq("Do your doors meet Australian Standards?", "Yes. We design and install to Australian Standards, including AS 5007, and to the relevant safety and access rules."),
                  faq("Can you automate a door we already have?", "Often, yes. We need to inspect the door and frame first."),
                  faq("How often should an automatic door be serviced?", "Twice a year suits most commercial sites: once before summer and once before winter."),
                  faq("Do you service doors you did not install?", "Yes. We service and repair other makes too."),
                  faq("Will an automatic door help with disability access?", "Yes. It makes entry easier for wheelchair users, older people and parents with prams.")),
            group("ask__a", h(2, "From the blog"), sc('[autodoor_posts count="3"]'), p(f'<a href="{L("blog")}">All articles</a>')))),
    ]

def hero(title, text, key, alt, *extra, cls=""):
    return section(c("phero", cls), group("phero__t", h(1, title), p(text), *extra), img(key, alt))

def emergency():
    fault = lambda t, d, v: group("fault", h(3, f'<a href="?need=repair&amp;detail={v}#quote">{t}</a>'), p(d))
    return [
        hero("Door stuck? Call us now.", "We take breakdown calls 24 hours a day, every day.", "technician", "Technician repairing the operator above a sliding door", sc("[autodoor_call]"), cls="phero--red"),
        section("sec", wrap(h(2, "What is the door doing?"), p("Choose the closest match and we will fill in the form for you."), group("faults",
            fault("Stuck open", "The building will not lock.", "stuck-open"), fault("Stuck closed", "Nobody can get in or out.", "stuck-closed"),
            fault("Not sensing people", "It stays shut, opens by itself, or closes on people.", "sensor"), fault("Slow or noisy", "Often a worn belt or roller.", "noisy"),
            fault("Will not lock", "Lock, keypad or access control fault.", "lock"), fault("Something else", "Tell us in your own words.", "other")))),
        section("wait", wrap(group("wait__t", h(2, "While you wait"), ul([
            "Keep people clear of the doorway.", "Do not force the panels. It can damage the belt and motor.", "Look for a brand name on the cover above the door.", "Take a photo or a short video of the fault."], "big", ordered=True)),
            img("pharmacy", "Two technicians working on a sliding door"))),
        sc('[autodoor_quote title="Book a repair" need="repair"]'),
    ]

def sales():
    return [
        sc('[autodoor_showroom title="Find the right door for your entrance" text="Open each one in 3D. We supply, install and look after them all." heading="h1" doors="no"]'),
        section("sec", wrap(h(2, "Which door suits your entrance?"), sc("[autodoor_styles]"))),
        section("steps", wrap(h(2, "How an installation runs"), ul([
            "<strong>Site inspection</strong>We measure the opening and look at foot traffic, power and access. It is free.",
            "<strong>Quote</strong>You get a recommended door and a written price.",
            "<strong>Installation</strong>Technicians fit the door with as little disruption as possible.",
            "<strong>Testing and handover</strong>We test it to AS 5007 before anyone uses it."], "steps__l", ordered=True), img("handover", "Technicians handing over a finished entrance to a client"))),
        sc('[autodoor_quote title="Get a price for a new door" need="new"]'),
    ]

def maintenance():
    return [
        hero("Fix it before it breaks", "Planned servicing keeps doors safe, compliant and running.", "servicing", "Technician recording a door service on a tablet", buttons(("Get a servicing quote", "?need=service#quote", ""))),
        section("sec", wrap(h(2, "What we check on every visit"), group("checks",
            group("check", h(3, "Safety"), p("Full inspection and safety tests.")), group("check", h(3, "Sensors"), p("Cleaned, tested and recalibrated.")),
            group("check", h(3, "Drive"), p("Motor, belt and rollers.")), group("check", h(3, "Controls"), p("Control unit diagnostics.")),
            group("check", h(3, "Alignment"), p("Panels squared and moving parts lubricated.")), group("check", h(3, "Paperwork"), p("AS 5007 checks and a written report."))))),
        section("case", img("centre", "Shopping centre entrance with a wide sliding door"),
                group("case__t", p("80%", "case__n"), h(2, "fewer emergency callouts"), p("What one Prestons retail centre saw after moving to two planned services a year."),
                      buttons(("Read the story", L("how-a-prestons-retail-centre-automatic-door-maintenance"), "is-line")))),
        section("sec ask ask--one", wrap(h(2, "Servicing questions"), group("ask__q",
            faq("How often should a door be serviced?", "Twice a year for most sites. Very busy entrances may need a check every three months."),
            faq("How long does a visit take?", "Usually 45 minutes to 1.5 hours for a standard sliding door. We can come before opening or outside busy times."),
            faq("Do we get a report?", "Yes. You get a written condition report after each visit for your compliance file."),
            faq("Is it worth it for one door?", "Often, yes. One emergency callout can cost more than a year of servicing.")))),
        sc('[autodoor_quote title="Set up regular servicing" need="service"]'),
    ]

def parts():
    part = lambda t, d, v: group("fault", h(3, f'<a href="?need=parts&amp;detail={v}#quote">{t}</a>'), p(d))
    return [
        hero("Not sure which part? Send a photo.", "We can identify it from a picture of the door or the label on the operator.", "pharmacy", "Technicians fitting a part to a sliding door", buttons(("Find my part", "?need=parts#quote", ""))),
        section("sec", wrap(h(2, "Parts we supply"), group("faults",
            part("Sensors", "Motion sensors and safety sensors.", "sensor"), part("Motors, belts and rollers", "The parts that wear first.", "drive"),
            part("Control boards", "For sliding and swing operators.", "control"), part("Locks and access control", "Locks, arms, keypads and push buttons.", "access"),
            part("Complete operators", "Sliding and swing.", "opener"), part("Anything else", "Mechanical parts and accessories.", "unsure")))),
        sc('[autodoor_quote title="Find a part" need="parts"]'),
    ]

def industries():
    return [
        section("bloghead", wrap(h(1, "The right door depends on who uses it"), p(" ".join(f'<a href="#{s}">{n}</a>' for s, n, *_ in IND), "cats"))),
        section("sec sectors", wrap(*[group("sector", img(key, alt), group("sector__t", h(2, name), p(prob), ul(fix), p(f'<a href="?need=new#quote">Get a quote</a>')), anchor=slug)
                                      for slug, name, key, alt, prob, fix in IND])),
    ]

def about():
    return [
        hero("Automatic doors are all we do", "We are an Australian owned and operated team that installs, services and repairs sliding and swing doors.", "office", "Glass entrance at a city office building"),
        section("sec", wrap(h(2, "What you can expect"), group("checks checks--3",
            group("check", h(3, "Fair prices"), p("Competitive rates on good quality door systems.")),
            group("check", h(3, "Skilled technicians"), p("Experienced people who work on automatic doors every day.")),
            group("check", h(3, "Help with any door"), p("We look after our own installations and doors fitted by others."))))),
        section("wait", wrap(group("wait__t", h(2, "We ask how the door is used first"), p("Who walks through it, how often, and what happens if it stops. The answers tell us which door and operator will last."),
                                   buttons(("See the doors", L("sales-and-installation"), ""), ("Industries we work in", L("industries"), "is-line"))), img("technician", "Technician adjusting a sliding door sensor"))),
    ]

def contact():
    return [
        sc('[autodoor_quote title="Tell us about your door" heading="h1"]'),
        section("sec reach", wrap(group("reach__t", h(2, "Email a department"), sc("[autodoor_emails]")),
                                  group("reach__m", h(2, "Find us"), p("Prestons NSW 2170. We work across Sydney and Australia-wide."), p('<a href="https://www.google.com/maps/search/?api=1&amp;query=Prestons+NSW+2170">Open in Google Maps</a>')))),
    ]

# ---------------------------------------------------------------- imported HTML to blocks
class Tree(HTMLParser):
    VOID = {"br"}
    def __init__(self):
        super().__init__(convert_charrefs=True); self.root = ["root", {}, []]; self.st = [self.root]
    def handle_starttag(self, t, a):
        n = [t, dict(a), []]; self.st[-1][2].append(n)
        if t not in self.VOID: self.st.append(n)
    def handle_endtag(self, t):
        for i in range(len(self.st) - 1, 0, -1):
            if self.st[i][0] == t: del self.st[i:]; return
    def handle_data(self, d): self.st[-1][2].append(d)

def inner(n):
    out = ""
    for k in n[2]:
        if isinstance(k, str): out += html.escape(k, quote=False)
        elif k[0] == "br": out += "<br>"
        elif k[0] == "p": out += inner(k) + " "
        elif k[0] in ("ul", "ol"): out += ""
        else:
            a = f' href="{html.escape(link(k[1].get("href", "")))}"' if k[0] == "a" else ""
            out += f"<{k[0]}{a}>{inner(k)}</{k[0]}>"
    return out
def link(u):
    m = re.match(r"blog-([a-z0-9-]+)\.html$", u)
    if m: return L(m[1])
    m = re.match(r"([a-z-]+)\.html(#.*)?$", u)
    if m: return L("home" if m[1] == "index" else m[1])
    return re.sub(r"[?&](gad_source|gad_campaignid|gbraid|gclid|utm_[a-z]+)=[^&]*", "", u)   # ad tracking
def clean(t): return re.sub(r"\s+", " ", t).strip()

def list_block(n):
    items = []
    for li in n[2]:
        if isinstance(li, str) or li[0] != "li": continue
        sub = "".join(list_block(k) for k in li[2] if not isinstance(k, str) and k[0] in ("ul", "ol"))
        t = clean(inner(li))
        if t or sub: items.append(f"<!-- wp:list-item -->\n<li>{t}{sub}</li>\n<!-- /wp:list-item -->")
    o = n[0] == "ol"
    return f'<!-- wp:list{j({"ordered": True} if o else {})} -->\n<{n[0]} class="wp-block-list">' + "\n\n".join(items) + f"</{n[0]}>\n<!-- /wp:list -->"

def to_blocks(markup):
    tr = Tree(); tr.feed(markup); out, loose = [], ""
    def flush():
        nonlocal loose
        if clean(loose): out.append(p(clean(loose)))
        loose = ""
    skip_toc = False
    for n in tr.root[2]:
        if isinstance(n, str): loose += html.escape(n, quote=False); continue
        tag = n[0]
        if tag in ("h2", "h3", "h4", "p", "ul", "ol", "table", "blockquote"): flush()
        if skip_toc and tag in ("ul", "ol"): skip_toc = False; continue
        skip_toc = False
        if tag in ("h2", "h3", "h4"):
            t = clean(re.sub(r"</?strong>", "", inner(n)))
            if re.sub(r"<[^>]+>", "", t).lower().rstrip(":") == "table of contents": skip_toc = True; continue
            if t: out.append(h(int(tag[1]), t))
        elif tag == "p":
            t = clean(inner(n))
            if t: out.append(p(t))
        elif tag in ("ul", "ol"): out.append(list_block(n))
        elif tag == "blockquote": out.append(f'<!-- wp:quote -->\n<blockquote class="wp-block-quote">{p(clean(inner(n)))}</blockquote>\n<!-- /wp:quote -->')
        elif tag == "table":
            rows = []
            def walk(x):
                for k in x[2]:
                    if isinstance(k, str): continue
                    if k[0] == "tr": rows.append([clean(inner(cel)) for cel in k[2] if not isinstance(cel, str)])
                    else: walk(k)
            walk(n)
            if rows:
                head = "<thead><tr>" + "".join(f"<th>{re.sub(r'</?strong>', '', x)}</th>" for x in rows[0]) + "</tr></thead>"
                body = "<tbody>" + "".join("<tr>" + "".join(f"<td>{x}</td>" for x in r) + "</tr>" for r in rows[1:]) + "</tbody>"
                out.append(f'<!-- wp:table {{"hasFixedLayout":false}} -->\n<figure class="wp-block-table"><table>{head}{body}</table></figure>\n<!-- /wp:table -->')
        else: loose += f"<{tag}>{inner(n)}</{tag}>" if tag != "a" else inner(["x", {}, [n]])
    flush()
    return out

def legal(slug):
    t = (SRC / f"wordpress/src/legal/{slug}.html").read_text()
    return to_blocks(t)

# ---------------------------------------------------------------- build
MEDIA = {  # key: (source file, crop for ffmpeg or None, alt)
    "technician": ("img2.webp", None), "handover": ("img9.webp", None), "servicing": ("svc-maintenance.jpg", None), "pharmacy": ("store.webp", None),
    "health": ("ind-healthcare.jpg", None), "aged": ("ind-agedcare.jpg", None), "shopping": ("ind-shopping.jpg", None), "warehouse": ("img6.webp", None),
    "hotel": ("img7.webp", None), "office": ("img10.webp", None), "public": ("doors.jpg", "crop=iw/2-6:ih:iw/2+6:0"), "centre": ("blog-prestons.jpg", "crop=1640:1260:600:0"),
}
PAGES = [
    ("home", "Home", home, "Automatic sliding and swing doors, installed, serviced and repaired across Australia. 24/7 breakdown service. Call 1300 829 998."),
    ("emergency-breakdown-service", "Emergency Breakdown Service", emergency, "Automatic door stuck open or closed? We take breakdown calls 24 hours a day. Call 1300 829 998."),
    ("sales-and-installation", "Sales And Installation", sales, "Single, double and telescopic sliding doors and swing doors. Free site inspection."),
    ("periodic-maintenance", "Periodic Maintenance", maintenance, "Planned automatic door servicing with AS 5007 checks and a written report after every visit."),
    ("spare-parts", "Spare Parts", parts, "Sensors, motors, belts, rollers, control boards, locks and operators for automatic doors. Send a photo and we will identify the part."),
    ("industries", "Industries", industries, "Automatic doors for hospitals, aged care, shopping centres, pharmacies, warehouses, hotels, offices and public buildings."),
    ("about-us", "About Us", about, "Australian owned and operated automatic door specialists based in Prestons, NSW."),
    ("contact-us", "Contact Us", contact, "Get a quote, book a repair or set up servicing. Call 1300 829 998 any time."),
    ("blog", "Blog", None, ""),
    ("privacy-policy", "Privacy Policy", "legal", ""), ("terms-conditions", "Terms &amp; Conditions", "legal", ""),
]
TOPIC = {"automatic-doors-sydney-nsw-service-areas": "Buying guide", "automatic-door-maintenance": "Maintenance", "the-hidden-costs-of-ignoring-your-commercial-doors-annual-service": "Maintenance",
         "how-a-prestons-retail-centre-automatic-door-maintenance": "Maintenance", "5-services-you-should-expect-from-a-professional-automatic-door-company": "Buying guide",
         "automatic-door-replacement-in-building": "Installation", "planning-automatic-door-installation-sydney": "Installation", "automatic-swing-doors-retrofit-site": "Installation",
         "automatic-door-installation-in-sydney": "Installation", "automatic-sliding-doors-sydney-handover": "Installation", "automatic-door-installation-sydney": "Installation",
         "how-long-do-commercial-automatic-doors-last": "Maintenance", "what-are-automatic-sliding-door-systems-australia": "Buying guide"}

def webp(job):
    src, dst, crop, width = job
    # Small originals are enlarged first, then everything gets a light sharpen so edges stay crisp on dense screens.
    vf = ",".join(x for x in [crop, f"scale='min({width},iw*1.6)':-2:flags=lanczos", "hqdn3d=1:1:0:0", "cas=0.5", "unsharp=5:5:0.4:5:5:0"] if x)
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(src), "-vf", vf, "-c:v", "libwebp", "-quality", "82", "-compression_level", "6", "-preset", "photo", str(dst)], check=True)

def main():
    if OUT.exists(): shutil.rmtree(OUT)
    for d in ("pages", "posts", "media"): (OUT / d).mkdir(parents=True)
    posts = json.loads((SRC / "src/blog/posts.json").read_text())
    jobs = [(IMG / f, OUT / f"media/{k}.webp", crop, 1400) for k, (f, crop) in MEDIA.items()]
    jobs += [(IMG / "blog" / Path(x["image"]).name, OUT / f"media/post-{x['slug']}.webp", None, 1200) for x in posts if x["image"]]
    with ThreadPoolExecutor(6) as ex: list(ex.map(webp, jobs))
    man = {"media": [{"key": k, "file": f"{k}.webp"} for k in MEDIA], "pages": [], "posts": []}
    for slug, title, fn, desc in PAGES:
        if fn: (OUT / f"pages/{slug}.html").write_text("\n\n".join(legal(slug) if fn == "legal" else fn()) + "\n")
        man["pages"].append({"slug": slug, "title": title, "excerpt": desc, "full": callable(fn), "file": f"{slug}.html" if fn else ""})
    for x in posts:
        (OUT / f"posts/{x['slug']}.html").write_text("\n\n".join(to_blocks((SRC / f"src/blog/content/{x['slug']}.html").read_text())) + "\n")
        man["posts"].append({"slug": x["slug"], "title": x["name"], "date": x["date"], "excerpt": x["excerpt"], "image": bool(x["image"]),
                             "category": TOPIC.get(x["slug"], {"Guide": "Buying guide", "Industry guide": "By industry"}.get(x["topic"], x["topic"]))})
    (OUT / "manifest.json").write_text(json.dumps(man, ensure_ascii=False, indent=1))
    print(len(man["pages"]), "pages,", len(posts), "posts,", len(jobs), "images")

if __name__ == "__main__": main()
