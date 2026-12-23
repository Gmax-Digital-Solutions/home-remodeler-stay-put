/**
 * Every photo on the site. To swap one, put the new file in public/images and change
 * `src`, then update `alt` to describe what is in it. `focus` is the point that stays
 * in view when the photo is cropped (across, then down). Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; focus: string };

export const images = {
  /** The first screen. The wall above the door is bare, so the visitor's number can hang there. */
  pinkDoor: {
    src: "/images/pink-door.jpg",
    alt: "A bright pink front door on a white clapboard house with black shutters",
    focus: "50% 0%",
  },
  redKitchen: {
    src: "/images/red-kitchen.jpg",
    alt: "A sunny kitchen with tomato-red counters, dark cabinets and a checkered floor",
    focus: "50% 62%",
  },
  yellowBathroom: {
    src: "/images/yellow-bathroom.jpg",
    alt: "A green clawfoot tub in a bathroom with yellow board walls",
    focus: "56% 74%",
  },
  sunnyLivingRoom: {
    src: "/images/sunny-living-room.jpg",
    alt: "A woman reading with her feet up in a sunlit living room",
    focus: "50% 58%",
  },
  oakStreet: {
    src: "/images/oak-street.jpg",
    alt: "A Southern street of old painted houses under a mossy oak",
    focus: "50% 40%",
  },
  dancing: {
    src: "/images/dancing.jpg",
    alt: "An older couple dancing in their living room in front of a painted wall",
    focus: "60% 30%",
  },
  dancingWide: {
    src: "/images/dancing-wide.jpg",
    alt: "An older couple dancing in a bright living room with a gray sofa",
    focus: "34% 40%",
  },
  miterSaw: {
    src: "/images/miter-saw.jpg",
    alt: "Two carpenters cutting trim in a bright, half-finished room",
    focus: "46% 50%",
  },
  rockingChair: {
    src: "/images/rocking-chair.jpg",
    alt: "A red rocking chair on a white-railed porch by a black front door",
    focus: "50% 60%",
  },
  greenKitchen: {
    src: "/images/green-kitchen.jpg",
    alt: "A green kitchen with a wooden island and a big gas range",
    focus: "50% 60%",
  },
  unmadeBed: {
    src: "/images/unmade-bed.jpg",
    alt: "An unmade bed under olive curtains in the morning sun",
    focus: "40% 60%",
  },
  youngCarpenter: {
    src: "/images/young-carpenter.jpg",
    alt: "A young carpenter sitting in a sunny workshop",
    focus: "50% 36%",
  },
  windowMaker: {
    src: "/images/window-maker.jpg",
    alt: "A carpenter with long fair hair lifting an old window sash in a workshop",
    focus: "46% 32%",
  },
  sanding: {
    src: "/images/sanding.jpg",
    alt: "A curly-haired woman in a dust mask sanding a wooden table outdoors",
    focus: "40% 40%",
  },
  bigLaugh: {
    src: "/images/big-laugh.jpg",
    alt: "A laughing man in a white T-shirt holding an orange grinder",
    focus: "40% 30%",
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
