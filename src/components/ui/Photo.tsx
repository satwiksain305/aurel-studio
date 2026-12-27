"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function Photo(props: ImageProps) {
  const [failed, setFailed] = useState<ImageProps["src"]>();
  if (failed === props.src)
    return (
      <span
        className="photo-fallback"
        role="img"
        aria-label={props.alt || "Interior image unavailable"}
      >
        Image unavailable
      </span>
    );
  return (
    <Image {...props} alt={props.alt} onError={() => setFailed(props.src)} />
  );
}
