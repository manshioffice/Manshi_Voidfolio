/** Portfolio content, transcribed and adapted from portfolio-2026.pdf. */

export type PortfolioProject = {
  slug: string;
  title: string;
  pitch: string;
  description: string;
  techniques: string[];
  role?: string;
  mood: string;
};

export const content = {
  name: "Manshi Kholi",
  tagline: "Creating stories through colours, patterns and textures.",
  about:
    "I'm a third-year Textile Design student at NIFT Daman. I love exploring creativity through colours, prints, patterns and surface embellishments. I'm passionate about experimenting with textures and techniques to turn simple ideas into unique textile stories.",

  skills: [
    "Design Development",
    "Critical Thinking",
    "Surface Exploration",
    "Digital Illustration",
    "Graphic Design",
    "Modelling, Styling and Draping",
    "English",
    "Hindi",
    "Marathi",
    "German",
  ],

  education: [
    {
      institution: "National Institute of Fashion Technology, Daman",
      program: "Textile Design",
      dates: "2024–2028",
      location: "Daman",
    },
    {
      institution: "Rajkiya Sarvodaya Kanya Vidyalaya",
      dates: "2016–2022",
      location: "Delhi",
    },
  ],

  commendations: [
    {
      title: "Spectrum Fashion Show",
      date: "2025",
      recognition: "Secured 1st Place and was honored as the Showstopper.",
    },
    {
      title: "Fashion Show",
      date: "2026",
      recognition: "Secured 1st Place.",
    },
  ],

  contact: {
    phone: "+91 7011736894",
    email: "Manshi@nift.ac.in",
    location: "Delhi, India",
    linkedin: "https://www.linkedin.com/in/manshi-kholi-172a083a1",
  },

  portfolioDownload: "/portfolio-2026.pdf",

  projects: [
    {
      slug: "fluidity-in-form",
      title: "Fluidity in Form: Water & Its Elements",
      pitch: "Water's changing states become tactile, wearable art.",
      description:
        "I explored water as an element of constant transformation: weightless yet powerful, fluid yet structured, serene yet untamed. Through fabric manipulation, dimensional hand-embroidery and organic materials, I translated aquatic movement, rainfall and coastal life into tactile, wearable pieces. Across five bags, clouds, droplets, shorelines, lake ripples, sunset reflections and starfish take shape in hand-worked details.",
      techniques: [
        "Fabric manipulation",
        "Dimensional hand-embroidery",
        "Hand beadwork",
        "Textile appliqué",
        "Mixed-media embellishment",
      ],
      role: "Designed, constructed and hand-embellished the five bags.",
      mood: "Serene",
    },
    {
      slug: "videsi-nari",
      title: "Videsi Nari: Neo-Mughal Tropicalet",
      pitch: "A playful, maximalist print collection rooted in Indian motifs.",
      description:
        "I brought together a contemporary Indian maximalist mood with bold florals, quirky illustrations and vibrant colour combinations. Inspired by House of Masaba, the collection explores placement prints through a brand study, a visual mood board, an illustrated motif and colour study, three print presentations and twelve looks.",
      techniques: [
        "Contemporary placement prints",
        "Bold floral motifs",
        "Illustration",
        "Colour composition",
      ],
      mood: "Playful",
    },
    {
      slug: "bagh-e-hind",
      title: "Bagh-e-Hind",
      pitch: "Contemporary Indian botanical prints inspired by garden heritage.",
      description:
        "I looked to India's garden heritage for a contemporary botanical collection inspired by Mughal gardens, Indian flora, traditional floral compositions and architectural landscapes. Organic forms meet structured garden geometry in seven seamless print collections, with colourways, motif-scale studies and bedroom mockups.",
      techniques: [
        "Seamless prints",
        "Botanical composition",
        "Garden geometry",
      ],
      mood: "Heritage",
    },
    {
      slug: "echoes-of-kanakavathi",
      title: "Echoes of Kanakavathi: Folklore Reimagined",
      pitch: "A self-styled editorial reimagining South Indian royal attire.",
      description:
        "Inspired by the period-drama aesthetic of Kantara 2 (Chapter 1), I reimagined traditional South Indian royal attire through a modern editorial. A crimson-and-gold brocade silk dhoti drape, a contemporary strapless blouse and layered antique temple jewellery bring historical grandeur into a look with raw, effortless movement. The direction shifts between high-drama chiaroscuro shadows and warm, textured backdrops to capture both poised strength and intimate grace.",
      techniques: [
        "Brocade silk draping",
        "Wardrobe styling",
        "Antique temple jewellery",
        "Chiaroscuro lighting",
      ],
      role: "Model and wardrobe stylist.",
      mood: "Poised",
    },
  ] satisfies PortfolioProject[],
};

export type PortfolioContent = typeof content;
