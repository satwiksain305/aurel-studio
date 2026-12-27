import type { PhotoKey } from "./photos";
type Service = {
  slug: string;
  title: string;
  image: PhotoKey;
  description: string;
  problem: string;
  scope: string[];
  approach: string;
  faq: [string, string][];
};
export const services = [
  {
    slug: "residential-interiors",
    title: "Residential interiors",
    image: "hero",
    description:
      "Room layouts, furniture and finishes for a home that fits your daily routine.",
    problem:
      "An open living space may need to handle homework, family meals and guests all in the same evening.",
    scope: [
      "Furniture and circulation plans",
      "Storage and lighting suggestions",
      "Room-by-room colours and finishes",
    ],
    approach:
      "Start with the pieces you want to keep. We map where people sit, eat and put things away before choosing new furniture.",
    faq: [
      [
        "Can I keep my existing furniture?",
        "Yes. Bring measurements and photos of favourite pieces so the layout can make space for them.",
      ],
      [
        "Can we start with a single room?",
        "Describe the room and its connection to the rest of the home. That helps define a useful first phase.",
      ],
    ],
  },
  {
    slug: "commercial-spaces",
    title: "Commercial spaces",
    image: "workstations",
    description:
      "Welcoming offices with space for private conversations, focused work and team meetings.",
    problem:
      "A visitor route that runs through the desks can interrupt quiet work. A meeting room may need daylight and privacy at the same time.",
    scope: [
      "Workstation and meeting layouts",
      "Reception and visitor routes",
      "Lighting, finishes and acoustic treatment ideas",
    ],
    approach:
      "We trace a visitor’s first few minutes and a team’s typical day, then compare layouts against both journeys.",
    faq: [
      [
        "What information should I bring?",
        "A floor plan, team size, visitor patterns and a list of rooms that need privacy are a good start.",
      ],
      [
        "Can we plan for a growing team?",
        "Share your expected seating needs so we can explore flexible furniture and future desk positions.",
      ],
    ],
  },
  {
    slug: "renovation",
    title: "Home renovation",
    image: "living-room",
    description:
      "A fresh layout for an existing home, built around the details you still love.",
    problem:
      "A room can feel short on space even when the real issue is a door swing, bulky storage or a dark corner.",
    scope: [
      "Existing room and furniture review",
      "Keep, adapt and replace list",
      "Proposed layouts and finish options",
    ],
    approach:
      "We test small moves first and identify changes that require a site assessment before the scope is agreed.",
    faq: [
      [
        "Do we have to replace everything?",
        "No. We look at what can be repaired, refinished or used in another room.",
      ],
      [
        "Can the work happen in stages?",
        "We can group changes by room and flag shared work, such as flooring, that may affect the sequence.",
      ],
    ],
  },
  {
    slug: "modular-kitchens",
    title: "Modular kitchens",
    image: "copper",
    description:
      "Cabinets, worktops and storage arranged around the way you cook.",
    problem:
      "A crowded preparation area or hard-to-reach pans can make an everyday meal take more effort than it should.",
    scope: [
      "Cooking, washing and preparation zones",
      "Cabinet and drawer layouts",
      "Worktop, handle and backsplash selections",
    ],
    approach:
      "Walk us through a meal you make often. We place tools and ingredients near the point of use and check appliance clearances.",
    faq: [
      [
        "When should I choose appliances?",
        "Bring the dimensions of any appliances you own. Confirm new models before final cabinet measurements.",
      ],
      [
        "Does a small kitchen need an island?",
        "An open worktop or a pull-out surface can work better when an island would block a walkway.",
      ],
    ],
  },
  {
    slug: "turnkey-interiors",
    title: "Turnkey interiors",
    image: "samples",
    description:
      "Design and execution planning with one agreed scope from material selection through installation.",
    problem:
      "Several trades can depend on the same decisions. A late lighting change, for example, can affect joinery and finishes.",
    scope: [
      "Agreed design and finish schedule",
      "Coordination of trade dependencies",
      "Installation review and handover checklist",
    ],
    approach:
      "We identify who is responsible for each part of the work and when your approval is needed before the next stage.",
    faq: [
      [
        "What does turnkey include?",
        "The written scope defines included trades, materials and purchases. Ask for exclusions to be listed alongside them.",
      ],
      [
        "Can I source a piece myself?",
        "Discuss the piece early so its dimensions and arrival date can be included in the installation plan.",
      ],
    ],
  },
] as const satisfies readonly Service[];
export type ServiceSlug = (typeof services)[number]["slug"];
