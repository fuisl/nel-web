import sizes from "./work-frames.json";

export type Category = "Concept" | "Couple" | "Event" | "Brand";

export const categories: Category[] = ["Concept", "Couple", "Event", "Brand"];

export type Frame = { id: string; src: string; width: number; height: number; ratio: number };

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Rows top to bottom; the first is the hero row. Ids are the file numbers. */
  rows: Frame[][];
  frames: Frame[];
};

type Spec = { slug: keyof typeof sizes; title: string; category: Category; rows: string[][] };

// The hero row comes first: a landscape hero alone, a portrait hero with the frames that follow it,
// so every page opens on a row of the same height. The rest keep the brief's order and pairings;
// frames the brief leaves free are packed by shape.
const specs: Spec[] = [
  {
    slug: "adam", title: "Adam", category: "Concept",
    rows: [["2244"], ["2246"], ["2245", "2247"], ["2248", "2249"]],
  },
  {
    slug: "bien-hoa-in-frame", title: "Biên Hòa in Frame", category: "Concept",
    rows: [["3049"], ["3035", "3040", "3037"], ["3002", "3032"], ["3048"], ["3033", "3034"], ["3041", "3044"], ["3047"]],
  },
  {
    slug: "bason-love", title: "Bason Love", category: "Couple",
    rows: [
      ["3694", "3648", "3647"],
      ["3641", "3646", "3652"], ["3655", "3663"], ["3664", "3666", "3667"], ["3668", "3669"],
      ["3672", "3673", "3679"], ["3680", "3681", "3690"], ["3695", "a1", "a2"],
    ],
  },
  {
    slug: "tan-thu", title: "Tân & Thư", category: "Couple",
    rows: [
      ["1250", "1227"], ["1261", "1264"],
      ["1243", "1244", "1245"], ["1246", "1247"], ["1248", "1249", "1259"], ["1260", "1262"], ["1265", "1266", "1267"],
    ],
  },
  {
    slug: "funky", title: "Funky", category: "Event",
    rows: [["2274"], ["2279"], ["2272", "2273"], ["2275"], ["2276", "2277"], ["2278"]],
  },
  {
    slug: "the-local-bros-13", title: "The Local Bros 13", category: "Event",
    rows: [
      ["2226", "2229"], ["2232"],
      ["1575", "1577", "1579"], ["1576", "1578"], ["2230", "1580"], ["1581"], ["1582", "1583"], ["2231", "2233"], ["2227", "2228"], ["2234"],
    ],
  },
  {
    slug: "thb-linen-coco", title: "THB — Linen Coco", category: "Brand",
    rows: [["2528"], ["2578"], ["2531", "2526"], ["2527", "2529"], ["2530"]],
  },
  {
    slug: "thb-home", title: "THB — Home", category: "Brand",
    rows: [["2592"], ["2591"], ["2590", "2589", "2588"], ["2536"], ["2534", "2533"], ["2532", "2535"], ["2577"]],
  },
  {
    slug: "raglan-tay-do", title: "Raglan Tay Đỏ", category: "Brand",
    rows: [["2233", "2228"], ["2229", "2230", "2231"], ["2232", "2234", "2235"]],
  },
];

function build({ slug, title, category, rows: ids }: Spec): Project {
  const known: Record<string, number[]> = sizes[slug];
  const rows = ids.map((row) => row.map((id) => {
    const size = known[id];
    if (!size) throw new Error(`${slug}: no frame ${id} in lib/work-frames.json`);
    const [width, height] = size;
    return { id, src: `/work/${slug}/${id}.jpg`, width, height, ratio: width / height };
  }));
  const frames = rows.flat();
  // Every imported frame is placed exactly once.
  if (frames.length !== Object.keys(known).length || new Set(frames.map((f) => f.id)).size !== frames.length) {
    throw new Error(`${slug}: rows place ${frames.length} frames, the folder has ${Object.keys(known).length}`);
  }
  return { slug, title, category, rows, frames };
}

export const projects: Project[] = specs.map(build);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectIndex = (p: Project) => projects.indexOf(p) + 1;

export const nextProject = (p: Project) => projects[projectIndex(p) % projects.length];

/** Homepage reel frames that open a project, by their image. */
export const featured: Record<string, string> = {
  "/images/portfolio-11-img-2244.jpg": "adam",
  "/images/event-local-bros-2226.jpg": "the-local-bros-13",
  "/images/editorial-home-2592.jpg": "thb-home",
};

/** The view-transition name a frame carries on every page that shows it. */
export const frameName = (slug: string, id: string) => `f-${slug}-${id}`;

export const pad = (n: number) => String(n).padStart(2, "0");
