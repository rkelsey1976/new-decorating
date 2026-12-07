/**
 * Area pages on the job-led template (design: "Area page template", 7 Dec 2026).
 *
 * A page moves onto this template only when it has a real job of Jason's in or next to the
 * area, photographed by him. Everything here comes from material already on the site
 * (lib/gallery.ts captions, lib/reviews.ts) — nothing invented. Areas without an entry keep
 * the old template until Jason sends a job.
 *
 * Rules from the design:
 * - Section C (the houses) and D (a review) appear only when there is something true to say.
 * - A review is quoted only if the reviewer names the place.
 * - No "25+ years" line on area pages.
 */

export interface AreaPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface AreaJob {
  /** Short label for the job, e.g. "Georgian front door" */
  title: string;
  before: AreaPhoto;
  after: AreaPhoto;
  /** What was wrong and what was done, from the gallery captions */
  text: string;
  readMore?: { label: string; href: string };
}

export interface AreaRebuild {
  metaTitle: string;
  metaDescription: string;
  /** One line under the H1, drawn from the job */
  heroLine: string;
  heroImage: { src: string; alt: string };
  /** Heading for section B, e.g. "Recent work in Bath" */
  jobsHeading: string;
  jobs: AreaJob[];
  /** Section C. Omit when there is nothing specific to say. */
  houses?: string;
  /** Section D. Only a review that names this place, quoted exactly. */
  review?: { quote: string; attribution: string; date: string; stars: number };
  /** Section E: places this page covers */
  covers: string;
  /** Section E: neighbouring areas with their own pages (slugs) */
  ownPages?: string[];
  /** Section F: up to three services that fit the work here */
  services: { label: string; href: string }[];
}

export const AREA_REBUILDS: Record<string, AreaRebuild> = {
  bath: {
    metaTitle: "Bath Painter & Decorator | New Decorating",
    metaDescription:
      "Georgian doors, sash windows and painted stone in Bath, prepared back to sound and finished properly. Free quote from Jason, Monday to Friday.",
    heroLine: "Georgian doors, sash windows and painted stone, prepared back to sound before a coat goes on.",
    heroImage: {
      src: "/gallery/georgian-front-door-repainted-bath.webp",
      alt: "Restored Georgian doorway with black gloss door and white painted stone surround, Bath",
    },
    jobsHeading: "Recent work in Bath",
    jobs: [
      {
        title: "Georgian front door",
        before: {
          src: "/gallery/georgian-front-door-before-bath.webp",
          alt: "Georgian panelled front door with tired paintwork before redecoration, Bath",
          caption: "Before: tired black paintwork, weathered painted stone surround.",
        },
        after: {
          src: "/gallery/georgian-front-door-repainted-bath.webp",
          alt: "Restored Georgian doorway with black gloss door and white painted stone surround, Bath",
          caption: "After: door in black gloss, surround and cornice in white masonry paint.",
        },
        text: "Tired black paintwork on the door, and cracked, blown paint across the cornice and painted stone surround. Door and surround were prepared back to a sound surface, then the door was finished in black high gloss and the surround and cornice in white masonry paint.",
      },
      {
        title: "Georgian sash windows",
        before: {
          src: "/gallery/sash-window-rotten-sill-before-bath.webp",
          alt: "Rotten timber sill with flaking paint on a Georgian sash window before repair, Bath",
          caption: "Before: decayed sill, paint failing along its length.",
        },
        after: {
          src: "/gallery/dormer-sash-windows-repainted-bath.webp",
          alt: "Dormer with two restored sash windows freshly painted white beneath a slate roof, Bath",
          caption: "After: dormer sashes repaired and repainted white.",
        },
        text: "Rotten sills and cracked, flaking paint across the sashes and joinery. The paint was stripped back, the decayed timber at the sills and jambs cut out and repaired, then the sashes, sills and reveals primed and repainted white.",
      },
    ],
    houses:
      "Georgian terraces in Bath stone, painted stone door surrounds and timber sash windows. Old paint fails at the sills and cornices first, so most of the work is cutting back to sound timber and stone before any finish goes on.",
    review: {
      quote:
        "Our building is a grade 2 listed building in Bath. Jason's workmanship was first class … We have had many people stop in front of our building admiring his work.",
      attribution: "Janet & Dale W.",
      date: "2026-08-22",
      stars: 5,
    },
    covers: "Bath city centre, Bathwick and Walcot.",
    ownPages: ["widcombe", "larkhall", "combe-down", "odd-down", "weston", "twerton"],
    services: [
      { label: "Sash windows and woodwork", href: "/services/preparation-and-repair" },
      { label: "Exterior painting, Bath stone and render", href: "/services/exterior-painting" },
      { label: "Period interiors", href: "/services/interior-painting" },
    ],
  },

  bathford: {
    metaTitle: "Bathford Painter & Decorator | New Decorating",
    metaDescription:
      "Gates, railings and exterior woodwork in Bathford and Warleigh: sanded back, primed against rust, finished in gloss. Free quote, Monday to Friday.",
    heroLine: "Ironwork and exterior woodwork in the Avon valley, taken back to sound metal and timber first.",
    heroImage: {
      src: "/gallery/wrought-iron-railings-black-gloss.webp",
      alt: "Wrought iron railings with spearhead and fleur-de-lis finials in black gloss, Warleigh",
    },
    jobsHeading: "Recent work near Bathford: Warleigh",
    jobs: [
      {
        title: "Wrought iron gates and railings",
        before: {
          src: "/gallery/wrought-iron-railings-sanded-back.webp",
          alt: "Wrought iron railings sanded back to bare metal before priming, Warleigh",
          caption: "Before: the old black paint sanded back to sound metal.",
        },
        after: {
          src: "/gallery/wrought-iron-gate-black-gloss-after.webp",
          alt: "Wrought iron gate with fleur-de-lis finials repainted in black gloss, Warleigh",
          caption: "After: gate finished in black gloss, finials and scrollwork picked out.",
        },
        text: "Driveway gates, a garden gate and railings with tired black paintwork. Sanded back to sound metal, coated in a rust-inhibiting primer, then finished in black gloss with the finials and scrollwork picked out.",
        readMore: {
          label: "Painting and restoring wrought iron railings in Bath",
          href: "/blog/painting-and-restoring-wrought-iron-railings-bath",
        },
      },
    ],
    covers: "Bathford, Warleigh and the Avon valley east of Bath.",
    ownPages: ["batheaston", "bathampton"],
    services: [
      { label: "Ironwork, gates and railings", href: "/services/exterior-painting" },
      { label: "Exterior woodwork", href: "/services/preparation-and-repair" },
    ],
  },
};

export function getAreaRebuild(slug: string): AreaRebuild | undefined {
  return AREA_REBUILDS[slug];
}
