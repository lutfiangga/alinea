import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export interface ResponsiveImg {
  src: string;
  srcset: string;
  width: number;
  height: number;
}

// Server-only: turns an imported JPG into WebP srcset props React islands can render.
export async function toImg(src: ImageMetadata, widths = [480, 800, 1200]): Promise<ResponsiveImg> {
  const img = await getImage({ src, widths, format: 'webp', quality: 72 });
  return {
    src: img.src,
    srcset: img.srcSet.attribute,
    width: Number(img.attributes.width ?? src.width),
    height: Number(img.attributes.height ?? src.height),
  };
}
