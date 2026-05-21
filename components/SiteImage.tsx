import Image from "next/image";
import type { ImageSource } from "@/lib/site-data";

type SiteImageProps = ImageSource & {
  priority?: boolean;
  sizes: string;
};

export function SiteImage({ src, alt, priority = false, sizes }: SiteImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className="media-fill"
      fill
      priority={priority}
      sizes={sizes}
    />
  );
}
