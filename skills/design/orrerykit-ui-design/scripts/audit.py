"""Inspect one static HTML file without executing scripts or making requests."""
import argparse
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import re


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.counts = Counter()
        self.ids = Counter()
        self.links = []
        self.copy = []
        self.style = []
        self.logic = []
        self.block = None
        self.issues = set()
        self.scenes = []
        self.classes = Counter()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.counts[tag] += 1
        if "data-scene" in attrs:
            self.scenes.append(attrs["data-scene"])
        for name in ("data-motion", "data-photo", "data-heading"):
            if name in attrs:
                self.counts[name] += 1
        self.classes.update(set((attrs.get("class") or "").split()))
        if tag in ("script", "style"):
            self.block = tag
        if attrs.get("id"):
            self.ids[attrs["id"]] += 1
        if tag == "a":
            target = attrs.get("href", "")
            if target == "#":
                self.issues.add("empty-link")
            elif target.startswith("#"):
                self.links.append(target[1:])
        if tag == "img" and "alt" not in attrs:
            self.issues.add("missing-alt")
        if tag == "meta" and (attrs.get("name") or "").lower() == "viewport":
            self.counts["viewport"] += 1
        self.style.append(attrs.get("style") or "")
        self.copy.extend(attrs.get(k) or "" for k in ("aria-label", "title", "alt"))

    def handle_endtag(self, tag):
        if tag == self.block:
            self.block = None

    def handle_data(self, text):
        target = {"script": self.logic, "style": self.style}.get(self.block, self.copy)
        target.append(text)


def audit(html, mode, styles="", scripts="", fullscreen=False, require_media=False):
    page = Page()
    page.feed(html)
    page.close()
    css = "\n".join(page.style + [styles])
    js = "\n".join(page.logic + [scripts])
    prose = " ".join(" ".join(page.copy).split())
    failures = page.issues
    review = []
    if re.search(r"orrerykit|movement\s+\d+\s+diamond|horizontal rail|sideways track|reverse scroll restores|self-contained atlas build|stage progress\s*:|scroll choreography|motion primitive", prose, re.I):
        failures.add("internal-copy")
    if any(count > 1 for count in page.ids.values()):
        failures.add("duplicate-id")
    if not page.counts["viewport"]:
        failures.add("missing-viewport")
    if any(anchor not in page.ids for anchor in page.links):
        review.append("Check fragment destinations after rendering.")
    if not page.counts["h1"] or not page.counts["main"]:
        review.append("Check the primary heading and main landmark.")
    if re.search(r"transition(?:-property)?\s*:\s*all\b", css, re.I):
        review.append("Limit transitions to the changing properties.")
    if re.search(r"animation|transition|transform", css, re.I) or re.search(r"requestAnimationFrame|\.animate\(", js):
        if "prefers-reduced-motion" not in css + js:
            failures.add("missing-motion-alternative")
    if re.search(r"translateX\([^;]*var\([^;]*\*\s*-?\d+%", css, re.I):
        review.append("Check the last item at each width. A fixed percentage can miss the rail end.")
    if mode == "expressive":
        if not (page.counts["img"] or page.counts["video"] or
                re.search(r"url\(\s*['\"]?(?!#)[^)\s]*\.(?:png|webp|avif|jpe?g)|data:image/", css, re.I)):
            if require_media:
                failures.add("no-media-candidate")
            review.append("No photographic or video media detected. Check actual assets, intentional illustration or working product evidence.")
        if page.counts["section"] < 7:
            review.append("Check narrative depth. Count new visitor questions answered, regardless of section tags.")
        if re.search(r"(?:min-)?(?:height|block-size)\s*:\s*(?:[2-9]\d\d|\d{4,})(?:d|s|l)?vh\b", css, re.I):
            review.append("Check long scroll travel for repeated information. Shorten empty intervals.")
        if len(page.scenes) < 2:
            failures.add("mark-two-scroll-exchanges")
        if page.counts["data-motion"] < 2:
            failures.add("identify-moving-layers")
        if fullscreen and not page.counts["data-photo"]:
            failures.add("identify-fullscreen-media")
        for name, count in page.classes.items():
            if count >= 3 and re.search(r"(^|[-_])(pair|split|two-col|half|duo)($|[-_])", name):
                review.append(f"Compare {count} uses of .{name} for repetitive section silhouettes.")
        if not re.search(r"@keyframes|\.animate\s*\(|gsap\.|requestAnimationFrame|transition\s*:", css + js):
            failures.add("no-motion-driver")
        timeline = re.search(r"animation-timeline\s*:|ScrollTrigger|(?:Scroll|View)Timeline\s*\(|useScroll\s*\(", css + js, re.I)
        samples = re.search(r"scrollY|scrollTop|getBoundingClientRect|pageYOffset", js)
        updates = re.search(r"""['"]scroll['"]|onscroll|requestAnimationFrame""", js)
        if not timeline and not (samples and updates):
            failures.add("no-continuous-scroll-evidence")
        if re.search(r"placehold\.co|via\.placeholder\.com", html + js, re.I):
            review.append("Replace placeholder image fallbacks with a purposeful composition.")
        if re.search(r"Math\.min\(\s*(?:window\.)?scrollY\s*\*[^,]+,\s*\d{1,2}\s*\)", js):
            review.append("Check whether a capped global drift is the only scroll effect.")
        if not re.search(r"@keyframes|\.animate\s*\(|gsap\.|@starting-style", css + js):
            review.append("Verify an actual arrival before the first user input.")
        if not re.search(r"@font-face|text-stroke|textPath|font-variation-settings", html + css, re.I):
            review.append("Inspect the display silhouette with the actual loaded font.")
    return {"failures": sorted(failures), "review": review,
            "scope": "Static screening only. Inspect the rendered layout, motion, dynamic copy and controls separately."}


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("html", type=Path)
    cli.add_argument("--mode", choices=["expressive", "task"], default="expressive")
    cli.add_argument("--css", type=Path, action="append", default=[])
    cli.add_argument("--js", type=Path, action="append", default=[])
    cli.add_argument("--fullscreen", action="store_true")
    cli.add_argument("--require-media", action="store_true", help="Expect photographic or video media on expressive pages")
    args = cli.parse_args()
    def read(paths):
        return "\n".join(p.read_text(encoding="utf-8-sig") for p in paths)
    result = audit(read([args.html]), args.mode, read(args.css), read(args.js), args.fullscreen, args.require_media)
    print(json.dumps(result, indent=2))
    raise SystemExit(bool(result["failures"]))
