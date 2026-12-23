import Image from "next/image";
import { images, type ImageKey, type SitePhoto } from "@/config/images";

/** Every colour a board or a door can be painted, with the text colour that goes on it. */
export const paint = {
  white: "bg-white text-iron",
  mist: "bg-mist text-iron",
  tub: "bg-tub text-iron",
  egg: "bg-egg text-iron",
  door: "bg-door text-white",
  iron: "bg-iron text-white",
};
export type Paint = keyof typeof paint;

type PhotoProps = {
  image: ImageKey;
  className?: string;
  /** For the photo at the top of a page: loads straight away. */
  first?: boolean;
  sizes?: string;
  focus?: string;
};

export function Photo({ image, className = "", first, sizes = "100vw", focus }: PhotoProps) {
  const photo: SitePhoto = images[image];
  return (
    <div className={`relative overflow-hidden bg-iron ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={first}
        className="object-cover"
        style={{ objectPosition: focus ?? photo.focus }}
      />
    </div>
  );
}

type SceneProps = {
  image: ImageKey;
  color?: Paint;
  side?: "left" | "right";
  /** How much of the width the board takes on a wide screen. */
  width?: string;
  first?: boolean;
  id?: string;
  focus?: string;
  children: React.ReactNode;
};

/**
 * A photo from edge to edge with a painted board fixed to one corner. Words go on the board,
 * never on the photo. On phones the board sits underneath.
 */
export function Scene({
  image,
  color = "white",
  side = "left",
  width = "wide:w-[45%]",
  first,
  id,
  focus,
  children,
}: SceneProps) {
  return (
    <section id={id} className="relative wide:h-[clamp(600px,56vw,1100px)]">
      <Photo
        image={image}
        first={first}
        focus={focus}
        sizes="(width < 961px) 150vw, 100vw"
        className="max-wide:h-[clamp(300px,100vw,820px)] wide:absolute! wide:inset-0"
      />
      <div
        data-m={side === "left" ? "board" : "board-right"}
        className={`relative max-w-none px-gutter pt-6 pb-8 wide:absolute wide:bottom-0 wide:max-w-[800px] wide:pt-[clamp(24px,2.5vw,42px)] wide:pr-[clamp(22px,2.6vw,44px)] wide:pb-[clamp(26px,2.7vw,44px)] ${width} ${side === "left" ? "wide:left-0" : "wide:right-0 wide:pl-[clamp(22px,2.6vw,44px)]"} ${paint[color]}`}
      >
        {children}
      </div>
    </section>
  );
}
