#!/usr/bin/env python3
"""Dependency-free checks for the redesigned static school website."""

from __future__ import annotations

import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class HomePageLinks(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.local_references: list[str] = []
        self.missing_image_alts: list[str] = []
        self.tags: set[str] = set()

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.tags.add(tag)
        attributes = {key.lower(): value or "" for key, value in attrs}
        if tag == "img" and "alt" not in attributes:
            self.missing_image_alts.append(attributes.get("src", "(missing src)"))
        for attribute in ("href", "src"):
            reference = attributes.get(attribute, "").strip()
            if reference:
                self.local_references.append(reference)
        for candidate in attributes.get("srcset", "").split(","):
            reference = candidate.strip().split(maxsplit=1)[0] if candidate.strip() else ""
            if reference:
                self.local_references.append(reference)


def local_file(reference: str) -> Path | None:
    parsed = urlsplit(reference)
    if parsed.scheme or parsed.netloc or not parsed.path:
        return None
    path = unquote(parsed.path)
    if path.startswith("/"):
        path = path.lstrip("/")
    return ROOT / path


def main() -> int:
    index_path = ROOT / "index.html"
    html = index_path.read_text(encoding="utf-8")
    parser = HomePageLinks()
    parser.feed(html)
    parser.close()

    errors: list[str] = []
    for source in parser.missing_image_alts:
        errors.append(f"Home-page image is missing alternative text: {source}")
    for reference in parser.local_references:
        target = local_file(reference)
        if target is not None and not target.exists():
            errors.append(f"Missing home-page asset or route: {reference}")

    for landmark in ("header", "nav", "main", "footer"):
        if landmark not in parser.tags:
            errors.append(f"Missing semantic <{landmark}> landmark")

    calendar_path = ROOT / "Calendar/index.html"
    calendar_html = calendar_path.read_text(encoding="utf-8")
    if "__doPostBack" in calendar_html:
        errors.append("The offline calendar landing page must not contain inert CMS postbacks.")
    for reference in ("../site.css", "../Images/Site/HeaderLogo.png", "../page/Calendar-20262027/388053/Index.html"):
        if not (calendar_path.parent / reference).exists():
            errors.append(f"Missing calendar landing-page link or asset: {reference}")

    if "name=\"viewport\" content=\"width=device-width, initial-scale=1\"" not in html:
        errors.append("The page must allow normal responsive scaling and zooming.")
    for page in ROOT.rglob("*.html"):
        if ".git" in page.parts or "_external" in page.parts:
            continue
        markup = page.read_text(encoding="utf-8", errors="ignore")
        lower_markup = markup.lower()
        if "user-scalable=no" in lower_markup or "maximum-scale=1.0" in lower_markup:
            errors.append(f"Mobile zoom is disabled in {page.relative_to(ROOT)}.")
            break
    if re.search(r"https?://(?:fonts\.googleapis|maxcdn\.bootstrapcdn|cdnjs\.cloudflare)", html):
        errors.append("The home page should not depend on third-party CSS or script CDNs.")

    search_index_path = ROOT / "site-index.js"
    source = search_index_path.read_text(encoding="utf-8")
    match = re.search(r"window\.PHC_SITE_INDEX\s*=\s*(\[.*\]);\s*$", source, re.DOTALL)
    if not match:
        errors.append("The generated search index is missing or malformed.")
        entries = []
    else:
        try:
            entries = json.loads(match.group(1))
        except json.JSONDecodeError as exc:
            errors.append(f"The generated search index is not valid JSON: {exc}")
            entries = []

    if len(entries) < 250:
        errors.append(f"Expected a broad local search catalogue; found only {len(entries)} pages.")

    for entry in entries:
        target = local_file(entry.get("href", ""))
        if target is None or not target.is_file():
            errors.append(f"Search result points to a missing local page: {entry.get('href', '')}")
            break

    overrides = ROOT / "Inc/Styles/ModernOverrides.css"
    legacy_base = ROOT / "Inc/Styles/LegacyBase.css"
    if not overrides.is_file() or not legacy_base.is_file():
        errors.append("The shared CMS-page stylesheets are missing.")
    else:
        stylesheets = list((ROOT / "Inc/Styles").glob("Style1_*.css"))
        expected_imports = '@import url("LegacyBase.css");\n@import url("ModernOverrides.css");'
        if len(stylesheets) < 150:
            errors.append(f"Expected the archived CMS stylesheet aliases; found {len(stylesheets)}.")
        elif any(expected_imports not in path.read_text(encoding="utf-8", errors="ignore")[:200] for path in stylesheets):
            errors.append("Every archived CMS stylesheet must load the shared base and responsive overrides.")

    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        return 1

    print(f"OK: home page links, semantic landmarks, shared styles and {len(entries)} search routes checked.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
