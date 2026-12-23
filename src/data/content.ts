import backgroundImage from "../../photos/background.webp";
import background640Image from "../../photos/background-640.webp";
import background1280Image from "../../photos/background-1280.webp";
import background1920Image from "../../photos/background-1920.webp";
import gal1Image from "../../photos/gal1.jpg";
import gal2Image from "../../photos/gal2.jpg";
import gal3Image from "../../photos/gal3.jpg";
import aboutImage from "../../photos/about.jpg";
import extraJpegImage from "../../photos/extra.jpg";
import tarsierImage from "../../photos/tarsier.jpg";
import birdPerchImage from "../../photos/bird-perch.webp";
import birdBranchImage from "../../photos/bird-branch.webp";
import birdsPairImage from "../../photos/birds-pair.webp";
import birdCanopyImage from "../../photos/bird-canopy.webp";
import forestBirdImage from "../../photos/forest-bird.webp";
import birdWaterImage from "../../photos/bird-water.webp";
import orangeFlowerImage from "../../photos/orange-flower.webp";
import purpleFlowerImage from "../../photos/purple-flower.webp";
import wildFlowerImage from "../../photos/wild-flower.webp";
import forestOrchidImage from "../../photos/forest-orchid.webp";
import whiteFlowerImage from "../../photos/white-flower.webp";
import paleFlowerImage from "../../photos/pale-flower.webp";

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
      image: "/photos/lasang-forest-placeholder.jpg",
      location: "Initao and Libertad, Misamis Oriental",
      details:
        "The protected area preserves the limestone forest of the former Initao National Park. Lasang is Cebuano for “forest.”",
    },
    {
      id: "caves",
      label: "Caves & Forest Trails",
      blurb: "Discover a landscape shaped by limestone, forest, and coastal terrain.",
      image: "/photos/caves-trails-placeholder.jpg",
      location: "Initao–Libertad Protected Landscape and Seascape",
      details:
        "The source reports at least 30 caves in the protected area, with four accessible to visitors at the time of writing. Access may change, so check with local park staff before visiting.",
    },
    {
      id: "coast",
      label: "Cliffs, Reefs & Shore",
      blurb: "A rugged coast of cliffs, short beaches, and coral reefs.",
      image: backgroundImage,
      srcSet: `${background640Image} 640w, ${background1280Image} 1280w, ${background1920Image} 1920w`,
      location: "Northeastern entrance of Iligan Bay",
      details:
        "The protected seascape includes coral reefs and a rugged coastline where cliffs are interspersed with short sandy beaches.",
    },
    {
      id: "lasang-park",
      label: "Lasang Secret Adventure Park",
      blurb: "A nature-based destination within the protected area.",
      image: extraJpegImage,
      location: "Initao–Libertad Protected Landscape and Seascape",
      details:
        "The source describes a treetop boardwalk, hanging bridges, a zipline, cave trails, and picnic facilities. Check locally to confirm current operations and visitor services.",
    },
    {
      id: "wildlife",
      label: "Forest & Marine Wildlife",
      blurb: "A protected home for native species on land and in the sea.",
      image: tarsierImage,
      location: "Forest and marine habitats of Initao–Libertad",
      details:
        "The source lists native forest birds and animals, including the Philippine tarsier, along with a variety of reef and coastal fish. Wildlife sightings are not guaranteed.",
    },
  ] as const,
  contact: {
    phone: "0905 218 3049",
    phoneHref: "+639052183049",
    email: "iprotectedlandscapeandseascape@gmail.com",
    visitEmail: "prja.lapiz.coc@phinmaed.com",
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

export const GALLERY = [
  {
    id: "n1",
    src: birdPerchImage,
    title: "A Quiet Perch",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "A bird photographed among the protected forest branches.",
  },
  {
    id: "n2",
    src: orangeFlowerImage,
    title: "Orange Wildflower",
    category: "Flora",
    location: "Initao-Libertad",
    caption: "A bright wildflower found in the protected landscape.",
  },
  {
    id: "n3",
    src: birdsPairImage,
    title: "Birds in the Canopy",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "Two birds resting together in the forest canopy.",
  },
  {
    id: "n4",
    src: purpleFlowerImage,
    title: "Purple Forest Bloom",
    category: "Flora",
    location: "Initao-Libertad",
    caption: "A purple bloom photographed in soft forest light.",
  },
  {
    id: "n5",
    src: birdCanopyImage,
    title: "Bird in the Trees",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "A forest bird perched among leaves and branches.",
  },
  {
    id: "n6",
    src: wildFlowerImage,
    title: "Wildflower in Bloom",
    category: "Flora",
    location: "Initao-Libertad",
    caption: "A delicate wildflower from the protected area.",
  },
  {
    id: "n7",
    src: forestBirdImage,
    title: "Forest Bird",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "A quiet moment with local forest wildlife.",
  },
  {
    id: "n8",
    src: whiteFlowerImage,
    title: "White Forest Flower",
    category: "Flora",
    location: "Initao-Libertad",
    caption: "A pale forest flower photographed in natural light.",
  },
  {
    id: "n9",
    src: birdBranchImage,
    title: "Bird on a Branch",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "A bird perched quietly in the protected forest.",
  },
  {
    id: "n10",
    src: forestOrchidImage,
    title: "Forest Orchid",
    category: "Flora",
    location: "Initao-Libertad",
    caption: "A white orchid blooming among green leaves.",
  },
  {
    id: "n11",
    src: birdWaterImage,
    title: "Bird Beside the Water",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "A water-edge bird photographed in the destination.",
  },
  {
    id: "n12",
    src: paleFlowerImage,
    title: "Pale Wildflower",
    category: "Flora",
    location: "Initao-Libertad",
    caption: "A pale bloom growing in the protected landscape.",
  },
  {
    id: "g1",
    src: gal1Image,
    title: "Shoreline at First Light",
    category: "Beaches",
    location: "Initao-Libertad",
    caption: "A coastal view from the Initao-Libertad destination.",
  },
  {
    id: "g2",
    src: gal2Image,
    title: "Forested Slope",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "A forested slope within the protected landscape.",
  },
  {
    id: "g3",
    src: gal3Image,
    title: "Ridge Above the Sea",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "A ridge rising above the coastal landscape.",
  },
  {
    id: "g4",
    src: backgroundImage,
    srcSet: `${background640Image} 640w, ${background1280Image} 1280w, ${background1920Image} 1920w`,
    title: "Coast from Above",
    category: "Aerial",
    location: "Initao-Libertad",
    caption: "A coastal perspective over the protected seascape.",
  },
  {
    id: "g5",
    src: extraJpegImage,
    title: "Protected Landscape",
    category: "Land",
    location: "Initao-Libertad",
    caption: "A view of the protected area's natural surroundings.",
  },
  {
    id: "g6",
    src: tarsierImage,
    title: "Forest Wildlife",
    category: "Wildlife",
    location: "Initao-Libertad",
    caption: "Local wildlife photography from the protected area.",
  },
  {
    id: "g7",
    src: aboutImage,
    title: "Dusk Over the Ridge",
    category: "Landscapes",
    location: "Initao-Libertad",
    caption: "Dusk settles over the protected landscape.",
  },
  {
    id: "g8",
    src: extraJpegImage,
    title: "Natural Surroundings",
    category: "Land",
    location: "Initao-Libertad",
    caption: "A local view of the protected area's natural surroundings.",
  },
] as const;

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
    text: "The protected-area history records visitor and event facilities opening in this year. Check locally for current availability.",
  },
];

export const SOURCE_URL =
  "https://en.wikipedia.org/wiki/Initao%E2%80%93Libertad_Protected_Landscape_and_Seascape";

export const SOURCE_LABEL = "Background source: Wikipedia";