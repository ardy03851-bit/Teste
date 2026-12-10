Piper's Hill College — refreshed static website

This repository contains an offline snapshot of the Piper's Hill College website
(source: https://www.phcol.ie/), captured on 10 December 2026, plus a redesigned
front page and a shared responsive styling layer for the preserved content pages.

GETTING STARTED
1. Serve the repository root with a static web server, for example:
      python3 -m http.server 8000
   Then visit http://localhost:8000, or open index.html in a browser.
2. The redesigned home page is the entry point. Navigation links lead to local
   copies of the school's existing pages and documents.
3. The home-page search works locally; search terms are not sent to a service.
4. To refresh its catalogue after adding/removing archived HTML pages, run:
      python3 scripts/build_search_index.py
   To check it without changing files, run:
      python3 scripts/build_search_index.py --check

ABOUT THE SNAPSHOT
The archived CMS pages and assets remain in their original folders so existing
content and document links continue to work. The static copy cannot reproduce
server-side actions (for example, calendar controls or forms that post back to
the original CMS), and some third-party embeds or services may require internet
access. _archive-manifest.json is retained as metadata for the original capture;
it does not include the redesign files added afterward.

The front page and its search/navigation scripts are framework-free and use
local assets. Archived page styles are kept in Inc/Styles. The original duplicated
theme files now import one shared LegacyBase.css and ModernOverrides.css. This
adds a responsive and readability layer while retaining the old stylesheet URLs.
