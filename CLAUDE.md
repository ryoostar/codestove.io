# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Jekyll-based static website for CodeStove (코드스토브), an IT solutions company. The site is built using the OneFlow Jekyll theme, which is designed for creating one-page websites with multiple sections. The site is primarily in Korean (locale: ko-KR) and showcases services in Enterprise Software, AIoT, and IoT Business.

**Live URL**: https://codestove.io
**Repository**: ryoostar/codestove.io

## Development Commands

### Local Development with Docker
```bash
docker compose up
```
The site will be available at `http://0.0.0.0:4000/`

### JavaScript Build Commands
```bash
# Minify and build JavaScript
npm run build:js

# Watch JavaScript files for changes and rebuild
npm run watch:js

# Uglify JavaScript manually
npm run uglify
```

### Jekyll/Ruby Setup (if not using Docker)
```bash
bundle install
bundle exec jekyll serve
```

## Architecture and Structure

### Site Configuration
- **_config.yml**: Main Jekyll configuration file containing:
  - Theme skin selection (default, air, aqua, contrast, dark, dirt, neon, mint, plum, sunrise)
  - Site metadata (title, locale, URL, repository)
  - Masthead settings (sticky navigation, opacity, background images)
  - Footer links and copyright
  - Jekyll plugins configuration

### Content Structure
- **_pages/**: Contains main page content
  - `index.html`: Homepage with multiple sections (Enterprise Software, AIoT, IoT Business, Contact Us)
  - `imprint.md`: Legal/imprint information
  - Sections are defined inline using `<section>` tags with IDs matching navigation anchors

- **_data/navigation.yml**: Navigation menu configuration
  - Defines anchor links to sections on the homepage
  - Each entry has title (Korean), URL (anchor link), and description

### Layout System
- **_layouts/**: Jekyll layout templates
  - `default.html`: Base layout wrapper
  - `page.html`: Extends default layout for pages

- **_includes/**: Reusable components
  - `masthead.html`: Site header and navigation
  - `footer.html`: Site footer with links
  - `page__hero.html`: Hero section with overlay images
  - `image-text-row`: Component for image+text rows
  - `gallery`: Gallery component for showcasing images
  - `popup.html`: Cookie/CDN consent banner (controlled by `show-popup` in _config.yml)
  - `cs-hero.html`: Homepage hero: the company-name story (code as fuel, stove as warmth) over a full-bleed stove photo. `cs-story.html` right below explains the name. The theme's `page__hero.html` is no longer used on the homepage.
  - `head/custom.html`: Favicons + Pretendard webfont (CDN)
  - `scripts.html`: Loads `main.min.js`, then `assets/js/codestove.js`
  - `editables/`: Custom editable components

### Styling
- **_sass/oneflow/**: SCSS source files organized by component
  - `_variables.scss`: Theme variables and colors
  - `_sections.scss`: Section-specific styles
  - `_boxes.scss`: Box/card component styles
  - `skins/`: Color scheme variations (10 themes available)
  - Main entry point: `oneflow.scss`

- **_sass/_custom-styles.scss**: Custom overrides (imported by `assets/css/main.scss`). This is the ACTIVE file.
  `assets/css/custom-styles.css` is a stale, unused copy — do not edit it.
- **_sass/_codestove.scss**: CodeStove design system (tokens, base type, masthead, all homepage/portfolio/legal blocks, motion, reduced-motion). Imported last in `main.scss`.
- **_sass/oneflow/skins/_codestove.scss**: Active skin (`oneflow-skin: "codestove"`). Sets Pretendard as the global font and brand colors.

### JavaScript
- **assets/js/**:
  - `_main.js`: Main JavaScript source (unminified)
  - `main.min.js`: Production minified bundle (generated)
  - `codestove.js`: Not part of the bundle. Masthead scroll shadow only.
  - `plugins/`: jQuery plugins (fitvids, magnific-popup, greedy-navigation, smooth-scroll, gumshoe, etc.)
  - `vendor/jquery/`: jQuery library
  - Build process concatenates and minifies all JS files into `main.min.js`

### Assets
- **assets/images/**: Site images (header backgrounds, logos, content images)
- **assets/fonts/**: Custom web fonts
- **assets/webfonts/**: Font Awesome icon fonts

## Content Management

### Adding New Sections
1. Add section markup in `_pages/index.html` with unique ID
2. Add navigation link in `_data/navigation.yml` pointing to section ID
3. Use front matter variables for reusable content (gallery, image-text-row, etc.)

### Image Text Rows
Define in page front matter:
```yaml
image-text-row:
  - header: "Section Title"
    excerpt: "Description text"
    image-url: "/assets/images/example.webp"
    image-width: "500px"
    image-right: false  # or true to position image on right
```
Include in page: `{% include image-text-row %}`

### Galleries
Define in page front matter:
```yaml
gallery:
  - url: /assets/images/full-size.webp
    image_path: /assets/images/thumb.webp
    alt: "Alt text"
    title: "Title"
```
Include in page: `{% include gallery %}`

### Theme Customization
- Change color scheme: Edit `oneflow-skin` in `_config.yml`
- Modify masthead behavior: Set `sticky-masthead` and `masthead-opacity` in `_config.yml`
- Add/remove footer links: Edit `footer.links` array in `_config.yml`

## Jekyll Plugins

Active plugins (github-pages compatible):
- jekyll-sitemap: Generates sitemap.xml
- jekyll-gist: Embed GitHub gists
- jekyll-feed: Generates RSS/Atom feed
- jekyll-include-cache: Caches include files for performance
- jekyll-algolia: Search integration (configured but may not be active)
- jemoji: GitHub-style emoji support

## Deployment Configuration

### Git Remotes
This checkout has a single remote, and it is the production repository:
```bash
origin    https://github.com/ryoostar/codestove.io   # Production repo (GitHub Pages)
```
Older notes mentioned a separate `codestove.io` remote for production and `origin`
pointing at a development repo (shine-codestove/codestove-site). That is no longer the
case here — run `git remote -v` before deploying and push to whichever remote points at
`ryoostar/codestove.io`.

### Deployment Process
```bash
# 1. Test locally (Docker, or the `jekyll` config in .claude/launch.json)
docker compose up

# 2. Commit changes on your working branch
git add -A
git commit -m "Your commit message"

# 3. Fast-forward main (from the main checkout) and push to the production repository
git merge --ff-only <your-branch>
git push origin main

# 4. GitHub Pages builds and deploys automatically (1-2 minutes);
#    check with: gh run list --repo ryoostar/codestove.io --limit 1
```
Deploying is pushing `main` to `ryoostar/codestove.io`. Feature branches are not built.

### _config.yml Production Settings
```yaml
url: "https://codestove.io"
baseurl: ""  # Empty for root domain
repository: "ryoostar/codestove.io"
show-popup: false  # Cookie banner disabled
```

### GitHub Pages Configuration
- **Custom Domain**: www.codestove.io (defined in CNAME file)
- **HTTPS Enforcement**: Enabled
- **Source Branch**: main
- **Build**: Automatic via GitHub Actions

### DNS Configuration
Domain registrar settings for codestove.io:

**Apex Domain (A Records):**
```
Type: A
Name: @ (or leave empty)
Values:
  185.199.108.153
  185.199.109.153
  185.199.110.153
  185.199.111.153
```

**www Subdomain (CNAME):**
```
Type: CNAME
Name: www
Value: ryoostar.github.io
```

**URL Behavior:**
- codestove.io → redirects to → https://www.codestove.io
- www.codestove.io → https://www.codestove.io
- All HTTP requests → redirects to → HTTPS

### Custom Design Features

**Active stylesheets** (compiled via `assets/css/main.scss`):
- `_sass/_codestove.scss` – the design system. Put new styles here. GitHub Pages compiles with Ruby Sass 3.7: outside custom properties, write CSS `min()`/`max()` as `#{"max(...)"}` and wrap mixed-unit sums inside `clamp()` in `calc()`, or the whole stylesheet fails to build.
- `_sass/_custom-styles.scss` – gallery only. Do not add `scroll-behavior: smooth`: it fights the SmoothScroll plugin in `main.min.js` and anchors stop short.
- `assets/css/custom-styles.css` is an old, unused copy. Do not edit it.

**Brand story (since 2026-12-30):** CODESTOVE = code (software) as the fuel, stove as the warmth: "코드로 불을 지펴, 세상을 따뜻하게". The homepage should feel warm, so do not use photos of IoT equipment, circuit boards or control panels there (owner's explicit request).

**Design direction (reviewed with the Impeccable skill):** firelight browns set the mood; photos, product screens, type and hairlines carry the page, and the logo blue stays for links. Deliberately removed, do not bring back: gradient text, blurred blobs, floating tags, eyebrow pills above headings, icon-tile card grids, 01/02/03 numbering, logo marquee, count-up numbers, rolling keyword, scroll fade-ins (AOS). Text is left-aligned. Check changes with `~/.claude/skills/impeccable/scripts/impeccable detect <url>`.

**Homepage blocks (top to bottom):**
- **Hero** (`_includes/cs-hero.html`): `stove.webp` (AI-generated, not a real place) fills the section with copy over the dark wall; below 861px the copy comes first and `stove-m.webp` sits under it.
- **Story** (`_includes/cs-story.html`): the meaning of the name, a small `while (world.isCold())` code panel, and three rows backed by real projects.
- **Clients + facts** (`_includes/cs-clients.html`, data in `_data/clients.yml`): static wrapped list and the 15+/10+/20+ figures (keep in sync with the portfolio page).
- **Enterprise**: `.cs-split` – sticky `.cs-head` beside `.cs-rows` (term + description).
- **AIoT**: `.cs-field`, two unequal photos: `jeju.webp` (AI-generated landscape) and `aiot-1.webp` (elderly man beside a stove).
- **IoT Business** (tinted band): `.cs-notice` (legal obligation; the only use of orange), `.cs-process` (numbered steps on a line drawn by scroll), `.cs-iot-contact` (large phone number) beside the strengths as `.cs-rows`.
- **Portfolio preview** (`#projects`): from `_data/featured_projects.yml`. Entries with `screens` (+ `tone: sky|night`) are shown large in `.cs-showcase`; the rest become `.cs-projects` rows. Keep in sync with `_pages/portfolio.html`.
- **Contact** (`.site-section--deep`): email, phone and location as a `dl`.

**Portfolio page (`_pages/portfolio.html`):** `.cs-page-hero` with the facts line, live apps (`.cs-app` rows with `.cs-app__screens`; screens in `assets/images/apps/*.webp` come from the public app sites), filter buttons (`aria-pressed`), and `.timeline-year` groups with a sticky year. The filter sets `hidden` on `.timeline-item` and on years left empty.

**Layout and type:** one `h1` per page, sections use `h2`. `html` is reset to 100% (the theme scaled it to 22px). `section.site-section`, `.portfolio-page`, `.cs-hero` and `.cs-clients` are full-bleed (`100vw` + `translateX(-50%)`) and pad themselves back to `--cs-max`; do not animate `transform` on them.

**Motion:** content is always visible without JS or animation. Only two moments, both CSS: the stove lighting up on load (`cs-kindle`) and the process line (`animation-timeline: view()`, static where unsupported). Both off under `prefers-reduced-motion`. No third-party scripts besides the bundled jQuery.

**Cache busting:** `main.css` and `codestove.js` are linked with `?v={{ site.time | date: '%s' }}` (`_includes/head.html`, `_includes/scripts.html`), so every build gets a fresh URL. Without this the browser kept serving stale JS during local development.

**Local dev without Docker:** `.claude/launch.json` defines a `jekyll` config (`bundle exec jekyll serve --livereload` on port 4000). `_config.yml` changes still need a server restart.

**Content notes:**
- `/imprint` (`_pages/imprint.md`) is a Korean site notice / privacy page, linked from the footer copyright line. It lists the CDNs the site loads from; update it if you add or remove third-party resources.
- Portfolio "년간 운영" stat is computed from 2022 at build time (`site.time`).
- Footer social links come from `footer.links` in `_config.yml`; entries without `url` are skipped by `_includes/footer.html`.

**Data files:** `_data/clients.yml` (client list), `_data/featured_projects.yml` (homepage projects: title, year, category, category_label, client, summary, optional `tone` + `screens`).

**Important Design Notes:**
- Images use `.webp` format for optimal performance
- Color palette: `--cs-blue #3b9cba` (graphics only, fails contrast as text), `--cs-blue-text #1f6a82`, `--cs-deep #2b1b13` with `--cs-deep-soft #e8d5c5` text, `--cs-ember #ffb057` (on dark only), `--cs-tint #fcf4ea`, `--cs-orange #b5400f`, ink `#14191f`
- All text content is in Korean

### Troubleshooting

**Images not loading:**
- Ensure images are pushed to the repository
- Verify paths start with `/assets/images/`
- Check file extensions (.webp, .png, etc.)
- Wait for GitHub Pages build to complete

**HTTPS not working:**
1. Check CNAME file exists and contains correct domain
2. Verify DNS settings point to GitHub Pages IPs
3. In GitHub Settings → Pages, remove and re-add custom domain
4. Wait up to 24 hours for SSL certificate provisioning

**Changes not appearing:**
- Make sure `main` was pushed to the remote that points at `ryoostar/codestove.io` (here: `origin`); feature branches are not deployed
- Check GitHub Actions for build status
- Clear browser cache (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- _config.yml changes require Docker restart: `docker compose restart`

## Important Notes

- This is a fork of the OneFlow theme, not a gem-based theme, so theme files are directly editable
- Site uses webp image format for performance
- Korean language content throughout
- Background images and overlays configured in both `_config.yml` and page front matter
- Masthead is sticky by default with 0.85 opacity
- HTML compression is enabled for production builds (disabled in development env)
- Docker is the recommended development environment (no local Ruby/Jekyll setup needed)
- Cookie consent banner is disabled (`show-popup: false` in _config.yml)
