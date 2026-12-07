/**
 * Before & After project data for the gallery page.
 * Images live in public/images/before-after/ — copy your before/after photos there and name as below.
 */

/** Single before/after project for the reusable slideshow */
export interface BeforeAfterProject {
  id: string;
  /** Card/slide title (e.g. "Wrought iron railings") */
  title?: string;
  /** Short description shown under the title */
  description?: string;
  location?: string;
  /** Main "before" image (left panel) */
  beforeMain: string;
  /** Main "after" image (right panel) */
  afterMain: string;
  /** Alt text for main before image */
  beforeMainAlt?: string;
  /** Alt text for main after image */
  afterMainAlt?: string;
  /** Optional extra before images in the grid */
  beforeGrid: string[];
  /** Optional extra after images in the grid */
  afterGrid: string[];
  /** Alt text for beforeGrid images (by index) */
  beforeGridAlt?: string[];
  /** Alt text for afterGrid images (by index) */
  afterGridAlt?: string[];
}

const IMG = "/images/before-after";
/** Project photos that also appear in the main gallery grid */
const GAL = "/gallery";

export const BEFORE_AFTER_PROJECTS: BeforeAfterProject[] = [
  // Location not known (WhatsApp photos, Dec 2026): no `location` until Jason confirms it.
  {
    id: "living-room-contemporary",
    title: "Open-plan living room",
    description:
      "Walls and display alcoves filled and made good under dust sheets, then finished in a warm taupe around the fire surround.",
    beforeMain: `${GAL}/living-room-before-repainting.webp`,
    afterMain: `${GAL}/living-room-repainted-after.webp`,
    beforeMainAlt: "Open-plan living room under dust sheets with filled walls and alcoves before painting",
    afterMainAlt: "Open-plan living room with warm taupe walls, display alcoves and a wall-hung fire unit",
    beforeGrid: [],
    afterGrid: [],
  },
  {
    id: "bedroom-deep-red",
    title: "Deep red bedroom",
    description:
      "Filled and made good, then two walls of deep red cut in tight to a vaulted white ceiling, the skirting and fitted wardrobes.",
    beforeMain: `${GAL}/bedroom-deep-red-in-progress.webp`,
    afterMain: `${GAL}/bedroom-deep-red-walls-after.webp`,
    beforeMainAlt: "Bedroom wall part-painted in deep red with filler patches still showing on the white wall",
    afterMainAlt: "Vaulted bedroom with deep red walls, white ceiling and skirting, sliding doors onto the garden",
    beforeGrid: [`${GAL}/walls-filled-before-painting.webp`],
    afterGrid: [`${GAL}/bedroom-deep-red-walls-fitted-wardrobes.webp`],
    beforeGridAlt: ["Bedroom walls with filled patches around sockets and the window reveal"],
    afterGridAlt: ["Deep red bedroom walls cut in cleanly around white fitted wardrobes"],
  },
  {
    id: "sash-windows-bath",
    title: "Georgian sash windows",
    description:
      "Decayed sills cut out and rebuilt, paintwork stripped back to sound timber, then primed, undercoated and finished.",
    location: "Bath",
    beforeMain: `${GAL}/sash-window-rotten-sill-before-bath.webp`,
    afterMain: `${GAL}/sash-window-sill-repainted-bath.webp`,
    beforeMainAlt: "Rotten timber sill with flaking paint on a Georgian sash window before repair, Bath",
    afterMainAlt: "The same window sill rebuilt, primed and repainted in white, Bath",
    beforeGrid: [`${GAL}/dormer-sash-window-preparation-bath.webp`],
    afterGrid: [`${GAL}/dormer-sash-windows-repainted-bath.webp`],
    beforeGridAlt: ["Dormer sash window stripped back with decayed timber exposed, Bath"],
    afterGridAlt: ["Completed dormer with both sash windows restored and repainted white, Bath"],
  },
  {
    id: "front-door-bath",
    title: "Georgian front door",
    description:
      "Door and painted stone surround prepared back to a sound edge, then finished in black high gloss and white masonry paint.",
    location: "Bath",
    beforeMain: `${GAL}/georgian-front-door-before-bath.webp`,
    afterMain: `${GAL}/georgian-front-door-repainted-bath.webp`,
    beforeMainAlt: "Georgian panelled front door with tired paintwork before redecoration, Bath",
    afterMainAlt: "Restored Georgian doorway with black gloss door and freshly painted white surround, Bath",
    beforeGrid: [`${GAL}/door-surround-cracked-paint-before-bath.webp`],
    afterGrid: [`${GAL}/front-door-black-gloss-finish-bath.webp`],
    beforeGridAlt: ["Cracked, blown paint on the dentil cornice and door head before preparation, Bath"],
    afterGridAlt: ["Panelled front door finished in black high gloss, Bath"],
  },
  {
    id: "ironwork-warleigh",
    title: "Wrought iron gates & railings",
    description:
      "Tired black ironwork sanded back to sound metal, coated in rust-inhibiting primer, then finished in black gloss.",
    location: "Warleigh",
    beforeMain: `${GAL}/wrought-iron-railings-sanded-back.webp`,
    afterMain: `${GAL}/wrought-iron-railings-black-gloss.webp`,
    beforeMainAlt: "Wrought iron railings sanded back to bare metal before priming, Warleigh",
    afterMainAlt: "Wrought iron railings finished in black gloss, Warleigh",
    // No grid pair: the remaining shots are the primer and topcoat stages, which
    // would read as "before" under the Before label.
    beforeGrid: [],
    afterGrid: [],
  },
  {
    id: "railings-bath",
    title: "Wrought iron railings",
    description: "Weathered, rusty railings stripped, treated and repainted to a clean black finish.",
    location: "Bath",
    beforeMain: `${IMG}/before-1.png`,
    afterMain: `${IMG}/after-1.png`,
    beforeMainAlt: "Weathered metal railing before restoration – rust, flaking paint, Bath",
    afterMainAlt: "Stone building and railed area after restoration – Bath",
    beforeGrid: [`${IMG}/before-2.png`],
    afterGrid: [`${IMG}/after-2.png`],
    beforeGridAlt: ["Faded red and black railings before – Bath"],
    afterGridAlt: ["Restored railing – glossy black finial, Bath"],
  },
];
