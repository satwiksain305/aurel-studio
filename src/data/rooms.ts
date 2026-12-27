import type { PhotoKey } from "./photos";
type Room = {
  slug: PhotoKey;
  title: string;
  description: string;
  gallery: PhotoKey[];
  idea: string;
  palette: string;
  practical: string;
};
export const rooms = [
  {
    slug: "living-room",
    title: "Living Room",
    description:
      "Give conversation a natural centre, with seating that also leaves a clear path to the window.",
    gallery: ["living-room", "quiet", "hero"],
    idea: "Angle a reading chair towards the sofa and give it its own lamp. The same corner can join a conversation or feel tucked away.",
    palette:
      "Try oatmeal linen, an olive accent chair and a round oak table. Repeat one shade from a favourite artwork in the cushions.",
    practical:
      "Mark the sofa footprint with tape and walk from the entrance to the balcony before choosing its depth.",
  },
  {
    slug: "kitchen",
    title: "Kitchen",
    description:
      "Compare earthy finishes and practical ways to keep preparation space clear.",
    gallery: ["kitchen", "earth", "copper"],
    idea: "Group everyday cups near the kettle and keep a clear stretch of worktop between the sink and hob.",
    palette:
      "Pair muted olive doors with pale stone for a quiet kitchen, or try clay walls with warm oak and copper.",
    practical:
      "Open the dishwasher and opposite drawers on your plan. Check that someone can still walk through.",
  },
  {
    slug: "bedroom",
    title: "Bedroom",
    description:
      "Layer soft light and tactile fabrics to make the end of the day feel quieter.",
    gallery: ["bedroom", "sage-bedroom"],
    idea: "Use a wide headboard to frame the bed. Hanging bedside lights can free up small tables for a book and a glass of water.",
    palette:
      "Layer sage upholstery with ivory cotton, pale oak and a textured throw. Deeper walnut adds warmth to a shaded room.",
    practical:
      "Leave space for wardrobe doors and check light switches from the bed. Test curtain samples in morning light.",
  },
  {
    slug: "dining-room",
    title: "Dining Room",
    description:
      "Pull another chair up to the table, from the first cup of coffee to a long family dinner.",
    gallery: ["dining-room", "banquette", "estimate"],
    idea: "A round table keeps conversation open. A built-in bench along a wall gives a narrow room more usable floor space.",
    palette:
      "Mix cane and walnut with cream upholstery. A muted clay wall makes a warm backdrop for everyday ceramics.",
    practical:
      "Pull every chair out before measuring the path to the kitchen. Centre a pendant over the table itself.",
  },
  {
    slug: "home-office",
    title: "Home Office",
    description:
      "Make room for focused work and a simple way to put it away at the end of the day.",
    gallery: ["home-office", "study"],
    idea: "Use a shelf for items you reach for daily. Keep a drawer or closed cabinet for papers that can wait until tomorrow.",
    palette:
      "Walnut and brushed brass feel rich in a bright room. Try pale oak, woven cane and soft clay in a smaller nook.",
    practical:
      "Place the screen side-on to a window to reduce reflections. Check chair clearance, sockets and your video-call background.",
  },
] as const satisfies readonly Room[];
export type RoomSlug = (typeof rooms)[number]["slug"];
