import backgroundImage from "../../photos/background.webp";
import gal1Image from "../../photos/gal1.jpg";
import gal2Image from "../../photos/gal2.jpg";
import gal3Image from "../../photos/gal3.jpg";
import aboutImage from "../../photos/about.jpg";
import extraJpegImage from "../../photos/extra.jpg";
import tarsierImage from "../../photos/tarsier.jpg";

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
      image: gal2Image,
      location: "Initao and Libertad, Misamis Oriental",
      details:
        "The protected area preserves the limestone forest of the former Initao National Park. Lasang is Cebuano for “forest.”",
      target: "land",
    },
    {
      id: "caves",
      label: "Caves & Forest Trails",
      blurb: "Discover a landscape shaped by limestone, forest, and coastal terrain.",
      image: gal3Image,
      location: "Initao–Libertad Protected Landscape and Seascape",
      details:
        "The source reports at least 30 caves in the protected area, with four accessible to visitors at the time of writing. Access may change, so check with local park staff before visiting.",
      target: "land",
    },
    {
      id: "coast",
      label: "Cliffs, Reefs & Shore",
      blurb: "A rugged coast of cliffs, short beaches, and coral reefs.",
      image: backgroundImage,
      location: "Northeastern entrance of Iligan Bay",
      details:
        "The protected seascape includes coral reefs and a rugged coastline where cliffs are interspersed with short sandy beaches.",
      target: "location",
    },
    {
      id: "lasang-park",
      label: "Lasang Secret Adventure Park",
      blurb: "A nature-based destination within the protected area.",
      image: extraJpegImage,
      location: "Initao–Libertad Protected Landscape and Seascape",
      details:
        "The source describes a treetop boardwalk, hanging bridges, a zipline, cave trails, and picnic facilities. Check locally to confirm current operations and visitor services.",
      target: "location",
    },
    {
      id: "wildlife",
      label: "Forest & Marine Wildlife",
      blurb: "A protected home for native species on land and in the sea.",
      image: tarsierImage,
      location: "Forest and marine habitats of Initao–Libertad",
      details:
        "The source lists native forest birds and animals, including the Philippine tarsier, along with a variety of reef and coastal fish. Wildlife sightings are not guaranteed.",
      target: "about",
    },
  ] as const,
  contact: {
    phone: "0905 218 3049",
    phoneHref: "+639052183049",
    email: "iprotectedlandscapeandseascape@gmail.com",
    address: "Tubigan, Initao, Misamis Oriental, Philippines 9022",
    facebook: "https://www.facebook.com/profile.php?id=61567941038989",
    instagram: null,
  },
};

export const HERO_VIDEO = backgroundImage;

export const HERO_POSTER = backgroundImage;

export const SEASIDE_BG = gal1Image;

export const SCENE = {
  farMountain: gal3Image,
  midMountain: gal2Image,
  nearRidge: aboutImage,
  beach: gal1Image,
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
    src: gal1Image,
    title: "Shoreline at First Light",
    category: "Beaches",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g2",
    src: gal2Image,
    title: "Forested Slope",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g3",
    src: gal3Image,
    title: "Ridge Above the Sea",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g4",
    src: backgroundImage,
    title: "Coast from Above",
    category: "Aerial",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g5",
    src: extraJpegImage,
    title: "Open Landscape",
    category: "Land",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g6",
    src: tarsierImage,
    title: "Path Through the Community",
    category: "Community",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g7",
    src: aboutImage,
    title: "Dusk Over the Ridge",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
  },
  {
    id: "g8",
    src: extraJpegImage,
    title: "Waves on the Shore",
    category: "Beaches",
    location: "Initao-Libertad",
    caption: "Local destination photography.",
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