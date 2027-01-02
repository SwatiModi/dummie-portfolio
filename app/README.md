# Swati Modi — Personal website

Eight main pages and ten article/archive URLs built with local assets and plain HTML, CSS, and JavaScript. No runtime framework, remote fonts, analytics, or external API calls.

## Run

```sh
npm run dev
```

Visit http://localhost:3000. Set `PORT` to change the port.

## Content structure

- `/` — Short introduction, portrait-centred interest graph, terminal explorer, and links to the other sections
- `/about` — Personal approach, interests, and education; no duplicated career timeline
- `/engineering` — Helix as the lead feature, an interactive project explorer with selectable pipeline stages and finite flow tracing, employment, and filterable GitHub projects with verified repository creation years
- `/notes` — The GopherCon recording and searchable writing with ten animated topic previews; the talk card appears only here
- `/posts/:slug/` — Six complete articles imported from the original site, plus four faithful archives of externally published link posts; original URLs are preserved
- `/posts/` — Redirects to `/notes#writing`
- `/books` — Read and Want to read shelves, linked from the navigation, About, and homepage graph; no invented titles
- `/wellbeing` — A minimal directory for two personal interests
- `/wellbeing/workouts` — Exercises Swati has learned and does, organized by muscle group
- `/wellbeing/recipes` — Vegetarian food Swati makes and eats, emphasizing protein and fibre
- `/wellbeing/dead-taste-buds/` — A personal food story about the tofu-in-everything phase, with three supplied photos; linked from wellbeing tabs, the directory, recipes, and search. Not a recipe or dietary recommendation.
- `/random/a-love-letter-in-blood/` — Standalone Blood/WebAssembly handwriting experiment, linked from site search; its HTML, host script, compiled module, source download, and MIT-licensed ui.web adapter are kept together in `random/a-love-letter-in-blood/`

There is no meal-plan page, sample diet, invented exercise routine, or placeholder recipe. The recipe collection contains 13 recipes supplied by Swati, with her own food photos, a photo-card index, and a separate page for each recipe at `/wellbeing/recipes/<id>/`. The exercise collection remains empty.

## Interaction

`interactions.js` adds:

- A portrait-centred graph with seven selectable interests, highlighted connections, contextual descriptions, and working destination links
- Tab/Enter and arrow-key controls for the graph; all nodes also work with touch
- A homepage terminal with `help`, `whoami`, `ls`, `helix`, `projects`, `talk`, `notes`, `books`, `exercises`, `food`, `contact`, and `clear`
- Navigation via `open about`, `open helix`, and other page names listed by `ls`
- Up/down command history and Tab autocomplete; commands can also be tapped
- A site-wide search dialog via Find, Cmd/Ctrl+K, or `/` outside text fields
- Search across page destinations, GitHub projects, published articles, and added book titles
- Arrow-key navigation, Enter to open a result, Escape to close, and focus restoration
- Go/ML/Other project filters and live post search
- A Helix workbench with four keyboard-accessible project tabs, twelve selectable stages, grounded stage explanations, and a finite Trace flow action
- Tracing cancels when another project or stage is selected; reduced motion shows the final stage without animated playback
- Ten short SVG preview animations triggered by pointer hover, keyboard focus, or an explicit touch-friendly play button; only one plays at a time and none loop
- Reduced-motion mode disables preview playback and preserves the static artwork
- Local article reading layouts with anchored section navigation, copy-code buttons, copy-link controls, and next-post navigation

The terminal is a local UI, not a shell or chatbot. It neither executes user code nor sends input to a server. Terminal history is kept only in memory. Normal page links remain available; terminal use is optional.

## Adding personal content

Edit `wellbeing-content.js`. Each collection accepts entries with `title`, `category`, and a `body` array of paragraphs. For exercises, the category can be a muscle group. For food, it can be a meal type or ingredient focus.

Entry shape:

```js
{
  title: 'Your actual exercise or recipe title',
  category: 'Your muscle group or food category',
  body: ['Your first paragraph.', 'Your next paragraph.']
}
```

Add entries inside `workouts` or `recipes`. The corresponding page replaces its empty state with the published entries. The directory and terminal update their counts automatically. Text is escaped before rendering.

Recipes can additionally include a unique `id`, an `image` object (`src`, `alt`, `width`, `height`), `details` (`label`/`value` pairs), an `ingredients` array of strings, `steps` (`title`/`text` pairs), an optional `note` (with optional `noteTitle`), and `photos` (`src`, `alt`, `caption`, `width`, `height`). Entries with ingredients and steps render as full recipe layouts; paragraph-only entries still work. Recipe titles are included in site search, linking directly to their individual pages. After adding or editing recipe content, run `node scripts/build-recipe-pages.cjs` from `app/` to regenerate route documents, page-specific social metadata, Recipe structured data, and no-JavaScript recipe fallbacks. The development server discovers recipe directories automatically. Optional `image.caption` describes dishes pictured with sides; optional `source` (`label`/`href`) attributes an external quantity baseline. Local, web-sized JPEGs are in `assets/recipes/<id>/`, converted from Swati’s supplied HEIC/JPG originals.

Each recipe supports `nutrition` with `calories`, `protein`, `carbs`, `fat`, and `assumptions`. Values are rounded estimates for the **whole batch**, calculated using generic ingredient values and explicitly stated quantities for unspecified oil, spoon sizes, vegetables, and toppings. They are not per-serving or brand-verified claims. Alternative ingredients and sides shown in photos are not silently included. Recipes that lack product labels or fixed quantities use a `nutrition.pending` explanation instead; optional `partial` text can describe a known component without mislabelling it as the dish total. Ramen needs its packet label and mushroom pack weight; Cosmix pancakes need the label plus mix, milk, yogurt, and fruit quantities. Hummus measurements are an agreed approximation adapted from the linked Love & Lemons recipe.

### Books

Edit `books-content.js`. Add objects to `read` or `wantToRead` with `title` and `author`. Read books can also have an optional `finishedYear`; either shelf supports an optional `note` string. Shelf counts, search entries, and terminal counts update automatically. Notes expand on demand. No book titles have been supplied or invented.

Personal copy, Helix selected work, and career details are in `site.js`. Article titles, dates, tags, authors, and routing come from `posts-content.js`. Full article bodies are in `posts/<slug>/index.html`, available even without JavaScript. Search indexes derive their entries from the same content sources. Styling is in `styles.css`.

### Importing articles and building previews

`scripts/import-posts.cjs` imports the original site’s sitemap, article metadata, and article bodies. It strips scripts, inline handlers, styles, and unsafe URLs, copies images into `assets/posts/imported/`, and records source URLs and text hashes in `content/article-sources.json`. Co-author credits are preserved. Link-only source posts are explicitly marked as externally published rather than presented as complete articles. Reimporting overwrites imported article documents.

`scripts/build-previews.cjs` builds `article-previews.js` from the ten SVG illustrations in `assets/posts/`, assigning topic-specific animation targets. Both build scripts need development-time Playwright, Chromium at `/usr/local/bin/chromium`, and the importer also needs curl/network access. These tools are not needed to serve the built site.

## Deployment

Publish the HTML directories (including `posts/`), `site.js`, `interactions.js`, `wellbeing-content.js`, `books-content.js`, `posts-content.js`, `article-previews.js`, `styles.css`, and `assets/` at the hosting root. Each page has its own HTML entry point and metadata. Navigation loads distinct page URLs and documents. Configure the `/posts/` → `/notes#writing` redirect on static hosts; `server.js` supplies it locally. The development scripts and source audit JSON do not need to be published.

## Sources

Career background, Helix projects, interests, and article titles/dates came from https://swatimodi.com/about/ and https://swatimodi.com/posts/. The user-provided résumé supplies Personify, employment titles/dates, engineering metrics, technologies, education, and the GopherCon recording link. The user described Helix as a couple-of-years chapter; exact founding dates and client names have not been inferred. Public project descriptions were cross-checked against https://github.com/SwatiModi.

Repository creation years were verified using https://api.github.com/users/SwatiModi/repos?per_page=100: LSM Visualizer 2025, Go Set Go 2023, Virtual Background and Portrait Segmentation 2020, Zoekbot 2021. Argus is a fork created in 2026 and is explicitly labelled as such. These dates are not presented as original project start dates or durations. Helix client-project dates remain unconfirmed.

The résumé PDF, phone number, and personal email are not published. LinkedIn returned a redirect to its sign-in wall; additional LinkedIn projects and dates could not be retrieved. An export or screenshots of the user’s Projects section are needed before adding them.

The talk title was verified from YouTube metadata: https://www.youtube.com/watch?v=gNQ6j2Y2HFs. Its local thumbnail comes from https://i.ytimg.com/vi/gNQ6j2Y2HFs/hqdefault.jpg. The portrait is from Swati’s existing website.

Article preview SVGs in `assets/posts/` are original topic-based illustrations, not extracted article images. On Notes they render inline for finite, user-triggered animations; static SVG files remain available as fallbacks. No article text has been invented.

Access to swatimodi.com was restored and its sitemap verified all ten posts. The six full source articles now live locally, with their two original images downloaded. The other four source entries contain only links to Last9, blog.gofynd.com, and Towards Data Science. Their original link-only text and author credits are preserved at the original paths, while the writing directory clearly labels and links to the external articles. Complete migration of those four requires access to their external hosts or the user’s original Markdown/export.

The codingcoffee.dev reference could not be inspected because both browser and direct requests timed out. The later BureauCat reference at https://www.bureaucat.org/ was successfully inspected, including its connected-node hero, layered cards, scrolling diagrams, and concise-copy toggle. The interest graph and simplified Helix diagrams adapt those visual ideas, without importing code, branding, lengthy scroll scenes, or product-specific claims.

## Accessibility & checks

Responsive navigation, visible keyboard focus, native modal focus containment, Escape-to-close menus/search, labelled search fields, live result counts, semantic disclosure controls, keyboard-accessible project tabs, labelled stage buttons, and reduced-motion support.

Chromium checks covered all eighteen main/article routes at widths of 320, 390, 768, and 1440 pixels; no horizontal overflow or JavaScript errors. Terminal commands, history, autocomplete, escaped input, navigation, search, keyboard controls, all seven interest-graph selections and destinations, active connections, all four Helix projects, their twelve selectable stages, keyboard tab navigation, finite flow tracing, and cancellation controls, project filters, post filtering, mobile focus restoration, and the removed meal-plan route were checked. Bookshelf empty states, supplied test titles, escaped text, read years, expandable notes, search integration, repository year labels, fork attribution, and removal of the Tools section were also checked. All ten imported article text hashes match the extracted source bodies. Checks also covered image loading, author credits, copy-code, heading links, static articles without JavaScript, all ten preview animations, replay, finite playback, one active preview, touch/focus controls, reduced-motion changes, filtering without orphaned play buttons, local/external article destinations, and the archive redirect.
