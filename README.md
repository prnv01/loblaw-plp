# loblaw-plp

A mock e-commerce Product Listing Page (PLP) built with Next.js 16 (App Router), React 19 and TypeScript. Product data comes from the [Fake Store API](https://fakestoreapi.com/products).

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev          # start the dev server at http://localhost:3000
npm run build        # production build
npm run lint         # ESLint
npx tsc --noEmit     # type check
```

## Features

- **Responsive product grid.** 2 columns on mobile, 3 from 640px and 4 from 1024px.
- **Reusable product tile.** Shows the image (`next/image`), title, price, star rating with review count, and an Add to Cart button. The button does nothing because cart functionality is out of scope.
- **Category filter.** Chip buttons apply a category without a page refresh. "All" or "Clear filter" removes it.
- **Infinite scroll.** Products appear 8 at a time as you scroll, there are no duplicates, and loading stops once every matching product is shown. A "Load more" button is the fallback.
- **Config-driven rich content.** A full-width promo banner sits after the 2nd product row. Its type and row are set in config.
- **States.** A loading skeleton, an error message with retry, an empty state, and an end-of-list message.

## Project structure

Code is grouped by feature. Routes in `app/` stay thin and import from `features/`.

```
app/                         # layout (QueryProvider) and page (renders the PLP)
shared/components/           # QueryProvider (app-wide TanStack Query client)
features/plp/
  components/                # UI: page, grid, tile, rating, filter, banner, states
  hooks/                     # useProducts (data), useInfiniteReveal (scroll)
  services/productsApi.ts    # fetch + runtime validation of the API response
  lib/                       # pure logic: filter, categories, dedupe, grid items, price
  types.ts                   # domain and content slot types
  config.ts                  # API URL, page size, columns, content slots
  index.ts                   # public exports of the feature
```

## Key decisions and trade-offs

### Data: fetch once, reveal on the client
The API returns only 20 products and has no offset or page parameter. `?limit` works, but `offset` is ignored. That rules out real server-side pagination. The full list is fetched once in the browser and cached, and filtering and infinite scroll run against that list.

- **Benefit:** filter changes need no network requests, the code is simple, and duplicates are impossible because every page is a slice of one list that's deduplicated by id.
- **Trade-off:** infinite scroll reveals data already in memory instead of fetching more. Each reveal is instant, so there's no "loading more" spinner. I didn't add a fake delay.
- **If the backend adds pagination:** swap `useQuery` for `useInfiniteQuery` and the reveal hook for a page cursor. The UI components stay the same.

### TanStack Query
`useProducts` wraps `useQuery`. It provides loading and error states, retry, caching and request cancellation (through `signal`). Deduplication runs in `select`, so it happens once per fetch and not on every render.

### Response validation
`fetchProducts` treats the response as `unknown` and checks each item's shape with type guards instead of casting. Items that don't match are skipped.

### Filter state
The selected category lives in `useState`. Keeping it in the URL wasn't required. Categories come from the loaded products, so there's no extra request. The results component is keyed by category, so a filter change resets infinite scroll to the first page.

### Rich content placement
- **Config:** each slot (`CONTENT_SLOTS` in `config.ts`) has an `id`, a `type`, an `afterRow` and typed `props`.
- **Logic:** `buildGridItems` (pure) merges products and slots into one list. Each slot gets an explicit grid row.
- **Rendering:** `ProductGrid` renders the slot full width (`grid-column: 1 / -1`) on that row, and CSS Grid flows the products around it.
- **Benefit:** the banner stays after row N at 2, 3 or 4 columns, with no JS column measuring and no hydration mismatch. The grid never reads `afterRow`.
- **Short lists:** a slot only renders when there are at least `afterRow × MAX_COLUMNS` products (8 for row 2), so it never leaves empty rows. With the current data every category has 4–6 products, so **the banner only appears under "All"**. Setting `afterRow: 1` would show it in every category.

### Styling
CSS Modules, with no styling dependencies. The column breakpoints appear in both `ProductGrid.module.css` and `PRODUCT_IMAGE_SIZES` in config, because media queries can't read JS constants.

## Extending rich content

**Move the banner:** change `afterRow` in `CONTENT_SLOTS` (`features/plp/config.ts`). No component changes are needed.

**Add a new content type** (for example a section header):
1. Add its props to `ContentPropsMap` in `features/plp/types.ts`.
2. Create the component in `features/plp/components/`.
3. Register it in `features/plp/components/contentRegistry.ts`. TypeScript reports an error if a type has no registry entry.

Then add a slot with the new `type` to `CONTENT_SLOTS`.

## Known limitations and next steps

- No automated tests. The pure functions in `features/plp/lib/` are the obvious first candidates.
- The API doesn't say what currency prices are in, so prices show as a plain `$` amount.
- The promo banner has no call-to-action link because there are no routes for it to point to.
- Products are fetched in the browser. Prefetching on the server and hydrating would give a faster first paint.
- The filter and the scroll position aren't kept in the URL, so they don't survive a reload and can't be shared as a link.
