import Image from "next/image";
import type { Picture } from "@/data/projects";

interface DemoImageProps {
  gif: string;
  /** One frame of the GIF */
  still: Picture;
  /** Unset until the visitor chooses, so that their motion setting decides */
  isPlaying?: boolean;
}

/** A looping GIF that can swap for a still frame. */
export function DemoImage({ gif, still, isPlaying }: DemoImageProps) {
  return (
    <picture>
      {isPlaying === undefined && <source media="(prefers-reduced-motion: reduce)" srcSet={still.src} />}
      <Image
        src={isPlaying === false ? still.src : gif}
        width={still.width}
        height={still.height}
        alt={still.alt}
        unoptimized
        className="h-auto w-full"
      />
    </picture>
  );
}
