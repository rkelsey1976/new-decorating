# Blog posts vs area pages: cannibalisation audit (Dec 2026)

Goal: area pages (`/area/<slug>`) should be the page Google ranks for "painter / decorator in <area>" searches, not blog posts.

## Search Console evidence (26 Nov – 10 Dec 2026, top 100 query/page rows)

| Query | Blog URL shown | Area page shown |
|---|---|---|
| decorators in keynsham | `/blog/painter-and-decorator-in-keynsham-what-to-expect`: 100 impressions, avg pos 49.8 | `/area/keynsham`: 64 impressions, avg pos 31.9 |
| decorators in widcombe | `/blog/decorating-in-widcombe-and-twerton-…`: 15 impr, pos 7.7; `/blog` index: 52 impr, pos 47.5 | `/area/widcombe`: 26 impr, pos 9.6 |
| decorators in combe down | `/blog` index: 14 impr, pos 34.6 | no `/area/combe-down` row (`/area/bath` pos 37.3) |

Google is splitting these searches between the blog and the area page, and for Widcombe the blog post outranks the area page.

## Overlap found in the code

| Blog post | Competing area page | Problem | Action |
|---|---|---|---|
| Painter & Decorator in Keynsham: What to Expect | /area/keynsham | Near-duplicate, thin, same title pattern | 301 to /area/keynsham |
| Painter & Decorator in Widcombe, Bath: What to Expect | /area/widcombe | Identical title tag to the area page | 301 to /area/widcombe |
| Painter & Decorator in Odd Down, Bath: What to Expect | /area/odd-down | Identical title tag | 301 to /area/odd-down |
| Painter & Decorator in Weston, Bath: What to Expect | /area/weston | Identical title tag | 301 to /area/weston |
| Painter & Decorator in Lansdown, Bath: What to Expect | /area/lansdown | Identical title tag | 301 to /area/lansdown |
| Decorating in Widcombe and Twerton | /area/widcombe, /area/twerton | Title "Painter & Decorator Widcombe & Twerton" | Retitled to "Georgian Terraces vs 1930s Semis", links to both area pages |
| Living in Twerton | /area/twerton | Title "Painter & Decorator Twerton Bath (BA2)" | Retitled to local-knowledge angle, links to Twerton, Oldfield Park, Southdown |
| Bath Painter and Decorator: 25 Years | /area/bath and home page | Targets the main money term | Retitled "25 Years of Decorating in Bath", links to /area/bath |
| The Areas We Work In: Bath | /area, /area/bath | "Areas We Work In Bath / Painter & Decorator Bath" | Retitled to a neighbourhood guide, links to 11 area pages |
| Peasedown St John and the Areas Around It | /area/peasedown-st-john and Somer Valley pages | "Painter & Decorator Somer Valley" | Retitled "Somer Valley Homes", links to 9 area pages |
| How-to posts (preparation, colour, interior vs exterior, preparing your home) | home page | Title suffix "Painter & Decorator Bath" | Suffix changed to "New Decorating Blog" |

## Linking

Before: no blog post linked to any area page (bodies are plain text).
After: posts with `relatedAreas` show a callout after the first section and a "Painter and decorator near you" block, both with "Painter and decorator in <area>" anchors to the area pages.

## After deploy

- In Search Console, request indexing for /area/keynsham, /area/widcombe, /area/twerton, /area/odd-down, /area/weston, /area/lansdown.
- Re-check the queries above in 3–4 weeks: the blog URLs should drop out and the area pages take their place.
