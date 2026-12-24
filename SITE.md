# Sites: Bison Group and Bison Solutions

This repo feeds two Vercel projects. `scripts/select-site.sh` picks the folder by project at build time:

| Vercel project | Site | Folder |
|---|---|---|
| opscontrolai-landing | Bison Group (group landing) | `landing/public` |
| ops-control-ai | Bison Solutions (services main page) | `site/public` |

`shared/` (brand tokens, styles, shared script, favicon, technology icons) is copied into both.
Photos come from Unsplash (free Unsplash License) and are downloaded at build time by `scripts/fetch-images.sh`; a photo that fails falls back to the brand gradient.
Logo: `shared/logo-mark.svg` (gold bison inside a double hexagon), created 24 Dec 2026 from the brand references because no official logo file existed. The wordmark is set in Cinzel next to it.
Links between the sites and the contact address live in `shared/site.js` (`BISON_LINKS`).

## Bison Group
Units: Bison Solutions (operating), Bison Intelligence, Bison Systems (in development), Bison Ventures (future), Capital · Industries (long term).

## Bison Solutions
CORE portfolio: CORE OPTIMIZE and CORE SHIELD (pilot program), CORE PULSE, CORE ENGINE, CORE FLOW (coming soon), CORE ONE (platform, in development).
No prices, savings percentages or testimonials are published until they are validated with real clients.

The previous OpsControl AI pages are in git history (before branch `bison-group-rebrand`).
