export type ProjectImage = {
  src: string;
  kind: "cover" | "mood-board" | "palette" | "product" | "looks" | "print" | "editorial";
  alt: string;
};

export type ProjectAssets = {
  palette: string[];
  images: ProjectImage[];
};

const pageImages = (
  slug: string,
  first: number,
  kinds: ProjectImage["kind"][],
  descriptions: string[],
): ProjectImage[] => kinds.map((kind, index) => {
  const page = first + index;
  return {
    src: "/images/portfolio-2026/" + slug + "/page-" + String(page).padStart(2, "0") + ".webp",
    kind,
    alt: "Portfolio page " + page + ": " + descriptions[index],
  };
});

/** Current project artwork, rendered from the updated 2026 portfolio PDF. */
export const projectAssets: Record<string, ProjectAssets> = {
  "fluidity-in-form": {
    palette: ["#162B44", "#526F8C", "#51948B", "#F2EDE1", "#282C2D"],
    images: pageImages("fluidity-in-form", 4,
      ["cover", "mood-board", "mood-board", "product", "product", "product", "product", "product"],
      [
        "Fluidity in Form project cover introducing the water-inspired collection.",
        "Collection overview and bag design concepts.",
        "Water-elements mood board and colour palette.",
        "Bag 1: cloud appliqué and pearl-rain drawstring bag.",
        "Bag 2: ivory clutch embellished with pearls and suspended droplets.",
        "Bag 3: denim coastal pouch with sailboat, waves and shells.",
        "Bag 4: lake ripples and sunset-inspired reversible bag.",
        "Bag 5: ocean-inspired clutch with starfish, beadwork and wave smocking.",
      ]),
  },
  "videsi-nari": {
    palette: ["#149C90", "#386B38", "#EE702D", "#C62E51", "#233F75"],
    images: pageImages("videsi-nari", 12,
      ["cover", "mood-board", "mood-board", "palette", "print", "looks", "print", "looks", "print", "looks"],
      [
        "Videsi Nari: Neo-Mughal Tropicalet project cover.",
        "House of Masaba inspiration and collection rationale.",
        "Neo-Mughal Tropicalet visual mood board.",
        "Illustrated motifs and colour palette.",
        "Placement-print collection, first set.",
        "First four Videsi Nari looks.",
        "Placement-print collection, second set.",
        "Videsi Nari looks five through eight.",
        "Placement-print collection, final set.",
        "Videsi Nari looks nine through twelve.",
      ]),
  },
  "bagh-e-hind": {
    palette: ["#672C10", "#C38B4E", "#506F3B", "#34447C"],
    images: pageImages("bagh-e-hind", 22,
      ["cover", "mood-board", "print", "product", "print", "product", "print", "product", "print", "product", "print", "product", "print", "product", "print", "product"],
      [
        "Bagh-e-Hind contemporary Indian botanical collection cover.",
        "Mughal garden and Indian botanical inspiration board.",
        "Botanical repeat print 1, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 1.",
        "Botanical repeat print 2, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 2.",
        "Botanical repeat print 3, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 3.",
        "Botanical repeat print 4, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 4.",
        "Botanical repeat print 5, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 5.",
        "Botanical repeat print 6, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 6.",
        "Botanical repeat print 7, colourways and motif scale.",
        "Bedroom mockup for Bagh-e-Hind print collection 7.",
      ]),
  },
  "echoes-of-kanakavathi": {
    palette: ["#030401", "#1E0E03", "#A02B22", "#B58865", "#D07848"],
    images: pageImages("echoes-of-kanakavathi", 38,
      ["editorial", "editorial", "editorial", "editorial"],
      [
        "Echoes of Kanakavathi concept note, editorial images and credits.",
        "Crimson and gold Kanakavathi editorial styling contact sheet.",
        "Editorial portraits in dramatic chiaroscuro light.",
        "Editorial portraits against a warm textured backdrop.",
      ]),
  },
};
