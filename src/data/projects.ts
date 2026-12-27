import type { PhotoKey } from "./photos";
import type { RoomSlug } from "./rooms";
import type { ServiceSlug } from "./services";

export type Project = {
  slug: string;
  title: string;
  category: "Residential" | "Commercial";
  image: PhotoKey;
  description: string;
  overview: string;
  concept: string;
  materials: string;
  rooms: RoomSlug[];
  spaces?: string[];
  services: ServiceSlug[];
  gallery: PhotoKey[];
  featured: boolean;
};
export const projects: Project[] = [
  {
    slug: "the-quiet-residence",
    title: "The Quiet Residence",
    category: "Residential",
    image: "quiet",
    featured: true,
    description: "Curved seating softens a double-height living room.",
    overview:
      "A family home built around an open stair and a view of the garden. Low furniture keeps the view clear from the entrance to the dining table.",
    concept:
      "The stair draws the eye up. At floor level, a sweeping sofa and a round table bring the conversation back together. A window-side dining space makes room for slow breakfasts.",
    materials:
      "Chalk walls catch the changing light. Oiled oak, nubby upholstery and a sage fabric headboard carry that warmth into the bedroom.",
    rooms: ["living-room", "dining-room", "bedroom"],
    services: ["residential-interiors", "turnkey-interiors"],
    gallery: ["dining-room", "sage-bedroom"],
  },
  {
    slug: "earth-and-light",
    title: "Earth & Light",
    category: "Residential",
    image: "earth",
    featured: true,
    description: "Terracotta walls frame a pale marble kitchen island.",
    overview:
      "An apartment kitchen opens into a dining nook, with enough space for one person to cook while others gather around the island.",
    concept:
      "The window side holds the sink and everyday prep tools. A fitted bench makes space for a generous table without a row of chairs blocking the path to the kitchen.",
    materials:
      "Clay tones run through both rooms. Pale veined stone brightens the counters, while cane, copper and walnut add texture at the table.",
    rooms: ["kitchen", "dining-room"],
    services: ["modular-kitchens", "renovation", "residential-interiors"],
    gallery: ["copper", "banquette"],
  },
  {
    slug: "urban-harmony",
    title: "Urban Harmony",
    category: "Commercial",
    image: "urban",
    featured: true,
    description: "Glass partitions bring daylight deep into the office.",
    overview:
      "A workplace with three distinct settings for welcoming visitors, concentrating at a desk and sharing ideas around a table.",
    concept:
      "Visitors arrive at a low seating group beside reception. Meeting rooms follow the main walkway so guests can reach them without passing between desks.",
    materials:
      "Fine black frames give the glazing a clear outline. Soft green chairs, fabric panels and warm oak temper the hard surfaces.",
    rooms: [],
    spaces: ["Reception", "Open office", "Meeting room"],
    services: ["commercial-spaces", "turnkey-interiors"],
    gallery: ["reception", "workstations", "meeting"],
  },
  {
    slug: "the-window-seat",
    title: "The Window Seat",
    category: "Residential",
    image: "study",
    featured: false,
    description: "A window-side desk gives work a place of its own.",
    overview:
      "A compact home for someone who works and reads in the same room. A desk at the window leaves the centre free for an evening with friends.",
    concept:
      "Shelves stop at arm’s reach from the chair. Paperwork can disappear into closed storage at the end of the day, leaving the sofa and artwork as the focus.",
    materials:
      "Warm plaster, honey-coloured oak and woven cane link the study to the bedroom. Linen and soft pools of lamplight mark the quieter corners.",
    rooms: ["home-office", "living-room", "bedroom"],
    services: ["residential-interiors", "renovation"],
    gallery: ["living-room", "bedroom"],
  },
];
