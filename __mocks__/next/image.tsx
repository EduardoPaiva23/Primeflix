import React from "react";
import type { ImageProps } from "next/image";

export default function MockImage({ src, alt, fill, sizes, ...props }: ImageProps) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src as string} alt={alt} {...props} />;
}
