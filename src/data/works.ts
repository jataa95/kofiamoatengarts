export type Work = {
  slug: string;
  title: string;
  /** Only what the artist has published about the piece; left out when unknown. */
  medium?: string;
  size?: string;
  /** Year the work was first shared on Instagram. */
  year: number;
  /** Ground colour of the painting, used for the wall it hangs on. */
  wall: string;
  /** Text colour that reads on that wall. */
  ink: "light" | "dark";
  w: number;
  h: number;
  alt: string;
  note?: string;
};

export const works = [
  { slug: "the-gift-of-belonging", title: "The Gift of Belonging", year: 2026, wall: "#93060c", ink: "light", w: 714, h: 956, alt: "A mother under a long white veil holds a sleeping child against her chest, on a deep red ground." },
  { slug: "even-men-need-carrying", title: "Even Men Need Carrying", medium: "Charcoal and oil", year: 2026, wall: "#b43a5e", ink: "light", w: 716, h: 728, alt: "A man in a string vest carries another man on his back, whose arms wrap around his neck, on a pink ground." },
  { slug: "the-guardian", title: "The Guardian", medium: "Charcoal and oil", year: 2026, wall: "#a89c86", ink: "dark", w: 716, h: 708, alt: "A man in a cow-print hat and red dungarees rests a ribboned rifle across his shoulders, on a sand ground." },
  { slug: "between-what-was", title: "Between What Was and What Will Be", medium: "Charcoal and oil", year: 2026, wall: "#33296b", ink: "light", w: 713, h: 707, alt: "A man in a pink and green vest leans his cheek on his hand and holds a purple tulip, on a violet ground." },
  { slug: "how-do-i-look", title: "How Do I Look?", year: 2026, wall: "#574a36", ink: "light", w: 716, h: 737, alt: "A woman sweeps up the red polka-dot hem of her white dress in front of shelves of bags and shoes." },
  { slug: "unwilted-flower", title: "Unwilted Flower", year: 2026, wall: "#122c9b", ink: "light", w: 714, h: 790, alt: "A woman in a teal suit and gold hoops carries a bag covered in flowers, on a cobalt ground." },
  { slug: "tenderness", title: "Tenderness", year: 2026, wall: "#d08d0c", ink: "dark", w: 716, h: 720, alt: "Two girls stand close, one with her arms around the other's waist, on a marigold ground." },
  { slug: "stand-with-me", title: "Stand with Me", year: 2026, wall: "#8f050c", ink: "light", w: 716, h: 715, alt: "Two men press their palms together, foreheads almost touching, on a red ground." },
  { slug: "before-the-distance", title: "Before the Distance", year: 2026, wall: "#3b2d2e", ink: "light", w: 716, h: 717, alt: "Two men lean their heads together, one in a bright floral shirt, the other in a tan coat, on a dark umber ground." },
  { slug: "weight-of-peace", title: "Weight of Peace", year: 2026, wall: "#5f5744", ink: "light", w: 714, h: 722, alt: "A man in a yellow jumper sits on a porch swing with a white dog asleep on his lap." },
  { slug: "bound-by-love", title: "Bound by Love", medium: "Charcoal and oil", year: 2026, wall: "#03627e", ink: "light", w: 716, h: 721, alt: "Two sitters raise their arms to make a heart above their heads, in lilac sleeves marked with Adinkra symbols, on a teal ground." },
  { slug: "coat-of-flowers", title: "Coat of Flowers", year: 2025, wall: "#4c2618", ink: "light", w: 716, h: 956, alt: "A man in a white hat and a white suit embroidered with flowers stands in front of his own shadow, on a rust-brown ground.", note: "We cultivate identity through both joy and struggle, wearing our growth like a garment." },
  { slug: "catch-a-breeze", title: "Catch a Breeze", medium: "Charcoal and oil", year: 2025, wall: "#832f2f", ink: "light", w: 716, h: 711, alt: "A man in a white bucket hat leans out of a red window beside a pot of sunflowers." },
  { slug: "thorns-and-roses", title: "Thorns and Roses", year: 2025, wall: "#5a4f40", ink: "light", w: 716, h: 750, alt: "A man in pearls turns in a patchwork armchair, holding a single red rose, on a taupe ground.", note: "Just as one can’t have the rose without enduring its thorns, life’s most precious moments often come through hardship and resilience." },
  { slug: "pamper-me", title: "Pamper Me", medium: "Charcoal and oil", year: 2025, wall: "#3f2968", ink: "light", w: 715, h: 715, alt: "A man in a rust-orange jacket hugs a large white teddy bear, on a violet ground.", note: "Embrace what brings you comfort." },
  { slug: "naa-princess", title: "Naa “Princess”", medium: "Oils and charcoal on canvas", size: "130 × 103 cm", year: 2025, wall: "#0156a3", ink: "light", w: 714, h: 887, alt: "A woman in an off-shoulder pink dress and pearls holds a small red handbag, on a blue ground." },
  { slug: "coral-beads", title: "Coral Beads", year: 2025, wall: "#b92a03", ink: "light", w: 714, h: 794, alt: "A woman with coral beads in her hair tilts her chin up, hands behind her waist, on an orange-red ground." },
  { slug: "akuaba", title: "Akuaba", medium: "Charcoal and oils", year: 2025, wall: "#a80203", ink: "light", w: 714, h: 885, alt: "A girl in a white tulle dress with threaded hair standing out like rays, on a scarlet ground." },
  { slug: "axeman", title: "Axeman", medium: "Charcoal and oils", year: 2025, wall: "#574f3a", ink: "light", w: 716, h: 956, alt: "A man in a yellow hat and striped red trousers carries a guitar over his shoulder, on an olive ground." },
  { slug: "trapped", title: "Trapped", medium: "Charcoal on patched denim", year: 2025, wall: "#24375f", ink: "light", w: 716, h: 737, alt: "A sitter crosses their arms over a knotted net vest in red, green, black and yellow, on a patchwork of denim." },
  { slug: "self-composed", title: "Self-Composed", medium: "Charcoal and mixed media on patched denim", year: 2025, wall: "#24375f", ink: "light", w: 717, h: 724, alt: "A sitter in a floral shirt rests their head on one hand; a lamp, an armchair and a dog are bleached into the denim behind." },
  { slug: "on-the-porch", title: "On the Porch", medium: "Bleach, charcoal, oils and fabric on denim", year: 2025, wall: "#24375f", ink: "light", w: 718, h: 713, alt: "A man in a green and white cap and pink polo holds a white dog on a porch drawn in bleach on denim." },
] as const satisfies readonly Work[];

export type Slug = (typeof works)[number]["slug"];

export const work = (slug: Slug): Work => works.find((w) => w.slug === slug)!;

/** Pieces the artist tagged as part of his companion series. */
export const companion: Slug[] = ["bound-by-love", "unwilted-flower", "between-what-was", "even-men-need-carrying", "weight-of-peace"];
export const denim: Slug[] = ["on-the-porch", "self-composed", "trapped"];
/** Each inner list is one row of the hang on wide screens. */
export const hang: Slug[][] = [
  ["the-gift-of-belonging", "stand-with-me", "axeman"],
  ["the-guardian", "akuaba", "before-the-distance", "coral-beads"],
  ["pamper-me", "tenderness", "catch-a-breeze"],
  ["how-do-i-look", "naa-princess"],
];
/** Strips in the hero. `face` is how far across the painting the strip is centred. */
export const heroWalls: { slug: Slug; face: string }[] = [
  { slug: "tenderness", face: "53%" },
  { slug: "bound-by-love", face: "60%" },
  { slug: "coral-beads", face: "70%" },
  { slug: "unwilted-flower", face: "50%" },
  { slug: "even-men-need-carrying", face: "47%" },
  { slug: "akuaba", face: "49%" },
];

export const instagram = "https://www.instagram.com/kofiamoateng_art/";
export const instagramDm = "https://ig.me/m/kofiamoateng_art";
