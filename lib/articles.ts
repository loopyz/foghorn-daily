// The magazine's articles. Bodies are generated demo prose, section-tagged
// for the recirculation rule.

export interface Article {
  slug: string;
  section: "Food" | "Waterfront" | "Culture";
  title: string;
  dek: string;
  readMin: number;
  paragraphs: string[];
}

function para(seed: string, n: number): string[] {
  const stock = [
    `${seed} The story starts, as most in this city do, at the water's edge — where the fog burns off late and the rents climb early.`,
    "Nobody involved will say so on the record, but everyone says it off it: the neighborhood has decided what it wants to be, and the paperwork is just catching up.",
    "Walk it on a Tuesday morning and you can still see the old bones — the loading doors, the painted signs two owners deep, the curb cuts that fit trucks nobody drives anymore.",
    "The numbers tell one story. The line out the door at 7 a.m. tells a better one.",
    "What happens next depends, as ever, on a vote nobody is watching and a lease nobody has read.",
    "It would be tidy to call it a comeback. The people doing the work call it Tuesday.",
    "The plan has its critics, and its critics have a point — three of them, in fact, delivered in a public comment period that ran ninety minutes over.",
    "By closing time the fog is back in, the chairs are up, and the question hangs there with the smell of salt: who is this city for, and who gets to answer?",
  ];
  return stock.slice(0, n);
}

export const ARTICLES: Article[] = [
  {
    slug: "last-oyster-shack",
    section: "Waterfront",
    title: "The Last Oyster Shack on Pier 9 Refuses to Die",
    dek: "Three landlords, two fires, one stubborn family — and the best $4 oyster left in the city.",
    readMin: 7,
    paragraphs: para("They shuck by headlamp when the power goes.", 8),
  },
  {
    slug: "ferry-commute-experiment",
    section: "Waterfront",
    title: "We Commuted by Ferry for a Month So You Don't Have To",
    dek: "Spoiler: you might actually want to.",
    readMin: 6,
    paragraphs: para("Day one began with a missed boat and a strong coffee.", 7),
  },
  {
    slug: "tortilla-district",
    section: "Food",
    title: "The Six Blocks That Feed the Whole City",
    dek: "A walking tour of the tortilla district, from nixtamal at dawn to the last taco at 2 a.m.",
    readMin: 9,
    paragraphs: para("The corn arrives before the sun does.", 8),
  },
  {
    slug: "fog-machine-orchestra",
    section: "Culture",
    title: "The Orchestra That Plays to the Foghorns",
    dek: "Every third Sunday, forty musicians tune to the harbor itself.",
    readMin: 5,
    paragraphs: para("The first note is always the harbor's.", 6),
  },
  {
    slug: "night-bakery-review",
    section: "Food",
    title: "The Bakery That Only Opens at Midnight",
    dek: "Our critic stayed up. It was worth it. Mostly.",
    readMin: 4,
    paragraphs: para("The line forms in the dark, patient and underdressed.", 6),
  },
  {
    slug: "mural-restoration-fight",
    section: "Culture",
    title: "Who Owns a Mural When the Wall Comes Down?",
    dek: "A beloved seawall painting, a demolition permit, and a very modern property fight.",
    readMin: 8,
    paragraphs: para("The crane arrived on a Thursday.", 7),
  },
];

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
