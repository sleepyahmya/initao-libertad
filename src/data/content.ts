export const DESTINATION = {
  name: "Initao-Libertad",
  tagline: "Protected Landscape and Seascape",
  welcome: {
    eyebrow: "Welcome",
    heading: "A protected forest meeting the waters of Iligan Bay.",
    body: [
      "In western Misamis Oriental, this 1,300.78-hectare protected area brings together the limestone forest known locally as Lasang and nearby marine waters.",
      "Its rugged coast includes cliffs, short sandy beaches, and coral reefs. The park also contains caves and forest trails; visitor access and facilities may change, so check locally before a trip.",
    ],
  },
  intro:
    "A 1,300.78-hectare protected landscape in western Misamis Oriental, where the Lasang limestone forest meets the coastal waters of Iligan Bay.",
  highlights: [
    {
      id: "land",
      label: "Lasang Limestone Forest",
      blurb: "Explore the protected forest landscape known locally as Lasang.",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80",
      location: "Initao and Libertad, Misamis Oriental",
      details:
        "The protected area preserves the limestone forest of the former Initao National Park. Lasang is Cebuano for “forest.”",
      target: "land",
    },
    {
      id: "caves",
      label: "Caves & Forest Trails",
      blurb: "Discover a landscape shaped by limestone, forest, and coastal terrain.",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
      location: "Initao–Libertad Protected Landscape and Seascape",
      details:
        "The source reports at least 30 caves in the protected area, with four accessible to visitors at the time of writing. Access may change, so check with local park staff before visiting.",
      target: "land",
    },
    {
      id: "coast",
      label: "Cliffs, Reefs & Shore",
      blurb: "A rugged coast of cliffs, short beaches, and coral reefs.",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
      location: "Northeastern entrance of Iligan Bay",
      details:
        "The protected seascape includes coral reefs and a rugged coastline where cliffs are interspersed with short sandy beaches.",
      target: "location",
    },
    {
      id: "lasang-park",
      label: "Lasang Secret Adventure Park",
      blurb: "A nature-based destination within the protected area.",
      image:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80",
      location: "Initao–Libertad Protected Landscape and Seascape",
      details:
        "The source describes a treetop boardwalk, hanging bridges, a zipline, cave trails, and picnic facilities. Check locally to confirm current operations and visitor services.",
      target: "location",
    },
    {
      id: "wildlife",
      label: "Forest & Marine Wildlife",
      blurb: "A protected home for native species on land and in the sea.",
      image:
        "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1600&q=80",
      location: "Forest and marine habitats of Initao–Libertad",
      details:
        "The source lists native forest birds and animals, including the Philippine tarsier, along with a variety of reef and coastal fish. Wildlife sightings are not guaranteed.",
      target: "about",
    },
  ] as const,
  contact: {
    phone: "+63 000 000 0000",
    email: "hello@initao-libertad.example",
    address: "Initao, Misamis Oriental, Philippines",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
};

export const HERO_VIDEO =
  "https://cdn.coverr.co/videos/coverr-waves-on-the-beach-1573/1080p.mp4";

export const HERO_POSTER =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80";

export const SEASIDE_BG =
  "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=2400&q=80";

export const SCENE = {
  farMountain:
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80",
  midMountain:
    "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=2000&q=80",
  nearRidge:
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80",
  beach:
    "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=2000&q=80",
};

export const HIGHLIGHTS = DESTINATION.highlights;

export const CATEGORIES = [
  "All",
  "Beaches",
  "Landscapes",
  "Land",
  "Aerial",
  "Community",
] as const;

export const GALLERY: {
  id: string;
  src: string;
  title: string;
  category: (typeof CATEGORIES)[number];
  location: string;
  caption: string;
}[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    title: "Shoreline at First Light",
    category: "Beaches",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80",
    title: "Forested Slope",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
    title: "Ridge Above the Sea",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1600&q=80",
    title: "Coast from Above",
    category: "Aerial",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80",
    title: "Open Landscape",
    category: "Land",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1600&q=80",
    title: "Path Through the Community",
    category: "Community",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80",
    title: "Dusk Over the Ridge",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80",
    title: "Waves on the Shore",
    category: "Beaches",
    location: "Initao-Libertad",
    caption: "Illustrative photograph; not verified as a photograph of Initao-Libertad.",
  },
];

export const TIMELINE = [
  {
    year: "2002",
    title: "Protected landscape and seascape established",
    text: "The protected area was established to conserve the forest and adjacent marine waters.",
  },
  {
    year: "2009",
    title: "Lasang Secret Adventure Park developed",
    text: "The provincial government developed the eco-tourism site within the protected area.",
  },
  {
    year: "2011",
    title: "Eco-Lodge and Day Spa opened",
    text: "The provincial government opened visitor and event facilities, according to the cited source. Check locally for current availability.",
  },
];

export const SOURCE_URL =
  "https://en.wikipedia.org/wiki/Initao%E2%80%93Libertad_Protected_Landscape_and_Seascape";