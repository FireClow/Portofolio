"use client";

import Image, { type ImageProps } from "next/image";
import type { Localized } from "@/lib/content";
import { usePortfolioLanguage } from "./use-language";

type LocalizedImageProps = Omit<ImageProps, "alt"> & {
  alt: Localized;
};

export function LocalizedImage({ alt, ...props }: LocalizedImageProps) {
  const lang = usePortfolioLanguage();
  return <Image {...props} alt={alt[lang]} />;
}
