# objectnotfound

You came to debug a Java service. Three tabs later a language model is citing its sources, Su Shi is out for a moonlit walk and two tiles are about to make 2048. That’s **objectnotfound**. Find Java tutorials, the AI Desk, a bilingual Reading Room, a forum, saved articles and topic follows here. The toolbox and arcade run in your browser.

The [AI Desk](https://objectnotfound.top/ai/) includes AI Intelligence, the AI Glossary, the AI Pink Book, the AI Practice Lab, Role Skills and practical guides. The intelligence archive groups original articles by event month. Research and announcements, historical model records and software releases have separate filters. The [code playground](https://objectnotfound.top/ai/lab/code/) runs Python, Java, JavaScript and TypeScript in your browser. Start with [Python](https://objectnotfound.top/ai/lab/code/#scratch/py) or [Java](https://objectnotfound.top/ai/lab/code/#scratch/java), try nine AI exercises or open the [algorithm bank](https://objectnotfound.top/ai/lab/algorithms/). Filter 316 problems by topic, difficulty or skill type. The bank has 76 single-skill exercises, 240 combined exercises and 3,102 public cases. Each problem includes a worked example, reference code for all four languages, and a time and space analysis. The editor offers local completions and optional browser drafts. Role checklists stay on the reader’s device.

Site: **https://objectnotfound.top** · 中文说明: [README.zh-CN.md](README.zh-CN.md)

[Contact the editor](https://objectnotfound.top/contact/) · [Site audit, 17 December 2026](docs/site-audit-2026-12-17.md) · [Bilingual editorial review, 18 December 2026](docs/content-review-2026-12-18.md) · [Publication plan](docs/promotion-plan-2026-12-13.md). Both reports are in Chinese.

[Codex reset tracker](https://objectnotfound.top/ai/codex-reset/) uses data from [codex-reset.com](https://codex-reset.com/). The [private story inbox](docs/news-inbox.md) collects links only. Drafting begins on the owner’s request.

## Stack

- Astro 7 + Node.js 24 + Markdown content collections
- Plain CSS, no client framework
- Cloudflare Workers Static Assets
- Optional Google AdSense

## Build and search checks

Use the Node release in `.node-version`. CI runs the content, rendered page and Worker checks. Run `npm run test:backend` with Python 3.13 to check the community service and search index. The build checks internal article links against the emitted pages and validates chapter fragments. Keep historic paths in the redirect map for returning readers.

The `svgo@4.1.0` override pins the selector parser used by the build. Run `node --test tests/svg-pipeline.test.mjs` and a clean build when updating it. Review the override when SVGO ships the corresponding dependency updates.

## Quick start

```bash
npm install
npm run dev
npm run build
```

## Structure

```text
src/content/blog/     English articles (Markdown)
src/content/blog-zh/  Full Chinese versions (same slugs)
src/content/reading/ English reading selections (Markdown)
src/content/reading-zh/ Chinese reading selections (Markdown)
src/components/       header, footer, cards, TOC, interactive cases
src/layouts/          BaseLayout, shared ArticleLayout and ReadingLayout
src/pages/            Main site, toolbox and arcade routes
src/pages/zh/         Chinese routes: /zh/, /zh/blog/, /zh/reading/, /zh/projects/, /zh/about/
src/community/        Account, reading preferences and discussion clients
workers/              Cloudflare Worker and community API gateway
backend/community/    Python service, SQLite schema and tests on GCP
src/data/arcade.mjs   Game catalog and instructions
public/tool/          Toolbox scripts, styles and static assets
public/play/          Game scripts, styles and static assets
public/               Favicon, OG image, robots.txt and lab scripts
docs/                 Site audits and publication plans
scripts/              review metrics
.claude/skills/       humanizer, content-seo, technical-tutorial-review
```

## Reader experience

Press `/` on the home page to search titles, authors and topics across the three collections. The browser fetches the current language’s index on the first query or when it needs recommendations. The two views share that request. Edit the featured selection in `src/components/HomePage.astro`.

Both languages use `ArticleLayout.astro`. Article pages and the Reading Room share text size, progress, code copying and section navigation through `ReadingTools.astro`. The language switch keeps the current section when both versions have matching heading counts.

## Content

- English tutorials at `/blog/`; full Chinese versions at `/zh/blog/`.
- English posts include a short Chinese summary (`summaryZh`) and a link to the full Chinese post.
- Code fences with a language; note the Spring AI version.
- Drafts: `draft: true` (excluded from build and RSS).
- Reading Room selections have separate English and Chinese pages. Each page ends with a reflection and a question.
- Modern literary guides link to publication information. Public-domain selections pair the Chinese source with a new English translation. Selected passages are labeled. The Reading Room includes four font sizes, three line spacing options, a progress indicator and source links. Preferences stay in the browser.

## Review

Project skills live in `.claude/skills/`:

- `technical-tutorial-review` — accuracy, structure, EN/ZH consistency, pre-publish gate.
- `humanizer` — remove AI writing tells.
- `content-seo` — search intent, keyphrase, E-E-A-T, internal links.

Run the metrics script and rebuild before publishing:

```bash
python -I scripts/review_articles.py
npm run build
```

Guest follows, bookmarks and active reading times are stored in IndexedDB on the current origin. The home page ranks articles in the browser. Public messages load on request. Signing in opens a separate account reading profile.

## Browser checks

Install Python Playwright and Chromium. The tests serve the built files locally and simulate a community outage and a failed index request. They check navigation, search retries, language switching, text size, bookmarks and the reading timer. Set `CHROMIUM_PATH` to use an existing Chrome or Edge executable.

```bash
npm run build
node --test tests/publisher.test.mjs
python -m unittest discover -s backend/community
python tests/site_navigation.py
python tests/guest_reading.py
python tests/reading_interface.py
```

## Deploy

Cloudflare Workers serves the site at `objectnotfound.top`. The Worker routes community requests to GCP through a private VPC Service.

Run `npm run deploy:workers` to build and publish. GitHub Actions checks the build. Workers Builds can use `npm run build` as the build command and `npx --yes wrangler@4.172.1 deploy --config wrangler.workers.jsonc` as the deploy command.

Set `PUBLIC_SITE_URL` to the canonical HTTPS origin when building for another domain.

The forum, article comments and reading profiles share an account and community API. Messages publish after an automated text check. Authors and the site owner can edit and remove them. The [admin dashboard](https://objectnotfound.top/admin/) provides member controls, single-use invitations and a link to reports. Only the owner can grant administrative rights or read the staff log. See the [GCP service guide](backend/community/README.md).

The Worker caches the first page of public topics and comments for guests for up to 10 seconds and public configuration for 60 seconds. Signed-in visits, writes and private endpoints bypass this cache. After the build, `scripts/check-rendered.mjs` checks HTML metadata, language links, the advertised sitemap, contact links and AdSense verification.

## AdSense

Ad delivery is off. For `objectnotfound.top`, `src/data/publisher.mjs` supplies the public publisher ID for the verification meta tag and `/ads.txt`. Other site origins default to no claim. Set `PUBLIC_ADSENSE_CLIENT` to override the public ID or explicitly set it to an empty string to disable both outputs. Before serving ads, review the [publisher policies](https://support.google.com/publisherpolicies/answer/10502938), update the privacy notice and configure a [Google-certified CMP](https://support.google.com/adsense/answer/13554116) for applicable traffic. Keep unreviewed user posts and reference records outside ad placements.

## Editing and moderation

`npm run audit:content` runs before each build. It checks bilingual pairs, source records and similar prose in standalone articles. Investigate flagged pages and verify the rights to the underlying work and edition before listing a public-domain source in `scripts/reading-sources.json`. Search and archives include technical reference records. They use `noindex, follow` and stay out of the sitemap and RSS. Members can report messages. The site owner can handle them in the forum moderation panel. The privacy page controls local reading time and draft storage.

## Bilingual field guides

The [guide index](docs/guides-2026-12-22.md) lists the consolidated articles and their Chinese and English editions. Each chapter keeps a stable fragment, searchable former title and a link to its original discussion. When adding a chapter, maintain the alias in `src/data/guides.mjs`, the two former titles in `src/data/guide-titles.json` and the matching anchors in both editions. The redirect tests exercise the Worker routing rules.

## Comparison labs

[Java boundaries](https://objectnotfound.top/labs/java-api/) · [XQuery](https://objectnotfound.top/labs/java-xquery/) · [Probability](https://objectnotfound.top/labs/java-prob/) · [ONNX](https://objectnotfound.top/labs/ai-onnx/) · [Python upgrades](https://objectnotfound.top/labs/ai-wheel/) · [Historical rates](https://objectnotfound.top/labs/ai-catalog/)

The [migration and performance report](docs/lab-consolidation-2026-12-17.md) distinguishes articles, reading selections and samples. Markdown fixtures marked by `isRecord` supply data to the labs. The build omits their standalone HTML and checks paired samples, sources and redirect targets. Use the Worker to test legacy URLs. Static preview serves the new paths directly.

## Related

- [GitHub profile repository](https://github.com/SakuraObjectNotFound/SakuraObjectNotFound) — author profile and selected projects.

- [spring-boot-rag-pgvector](https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector) — companion RAG demo.
- [objectnotfound](https://objectnotfound.top) — the live site.
- [Toolbox](https://objectnotfound.top/tool/) — browser-local developer and media tools.
- [Browser games](https://objectnotfound.top/play/) — 32 browser games across five categories. Favorites, recent games, and supported scores stay in the browser.

The English pages at `/tool/` and `/play/` share scripts and local data with their Chinese counterparts at `/zh/tool/` and `/zh/play/`.

Add a game by registering its ID, category, and instructions in `src/data/arcade.mjs`, then mapping that ID to a round function in `public/play/assets/arcade/`. The player resets the round when the user restarts the game.

### Running the lab

The browser fetches [CPython on WASI](https://github.com/brettcannon/cpython-wasi-build/releases/tag/v3.15.3) or [TeaVM and javac](https://github.com/konsoletyper/teavm-javac) on the first run. Java requires WebAssembly GC and uses part of the JDK. Pass whitespace-separated arguments to main. Python reads one line per input() call. JavaScript runs in QuickJS. TypeScript uses Sucrase before execution. Each run has two seconds of execution time. Loading and compilation have separate limits.

The site serves pinned binaries under `public/lab-assets/20261226/`. The worker receives code and inputs through a message channel in a sandboxed frame. The browser checks the displayed output locally. Only solved problem IDs and explicitly saved drafts persist. See [runtime licenses](public/lab-assets/20261226/NOTICE.txt).

After building the site, run `python -m unittest discover -s tests -p lab_runtimes.py` with Playwright and Chromium to verify all four languages. To inspect a rebuild of the runtime files, use Python 3.13 and `python scripts/prepare-lab.py staging-lab`. Compare the files with `src/lab/assets.mjs` and the loader in `src/lab/vendor/`. Give changed assets a fresh version directory and update the cache rule, hashes and notices together.
