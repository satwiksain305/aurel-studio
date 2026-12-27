"use client";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { captions, type PhotoKey } from "@/data/photos";
import { Photo } from "@/components/ui/Photo";

export function Gallery({
  images,
  title,
}: {
  images: readonly PhotoKey[];
  title: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const current = images[index ?? 0];
  function move(step: number) {
    setZoomed(false);
    setIndex((i) => ((i ?? 0) + step + images.length) % images.length);
  }
  return (
    <section className="reveal">
      <h2>{title}</h2>
      <div className="photo-grid">
        {images.map((image, i) => (
          <button
            key={image}
            type="button"
            aria-label={"Enlarge image: " + captions[image]}
            aria-haspopup="dialog"
            onClick={(event) => {
              opener.current = event.currentTarget;
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Photo
              fill
              loading={i < 2 ? "eager" : "lazy"}
              src={"/images/" + image + ".webp"}
              sizes={
                images.length === 3
                  ? i
                    ? "(max-width:760px) 44vw, 30vw"
                    : "(max-width:760px) 90vw, 30vw"
                  : "(max-width:760px) 90vw, 45vw"
              }
              alt={captions[image]}
            />
            <Expand size={20} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={title}
        onClose={() => {
          setIndex(null);
          setZoomed(false);
          opener.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (event.target === viewport.current) return;
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="viewer-tools">
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <button
            type="button"
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? <ZoomOut /> : <ZoomIn />}
          </button>
        </div>
        <div
          ref={viewport}
          className="photo-window"
          tabIndex={zoomed ? 0 : undefined}
          role="group"
          aria-label="Image detail"
        >
          <div className="large-photo" data-zoomed={zoomed}>
            {index !== null && (
              <Photo
                key={current}
                src={"/images/" + current + ".webp"}
                fill
                sizes={zoomed ? "188vw" : "94vw"}
                alt={captions[current]}
              />
            )}
          </div>
        </div>
        <div className="viewer-controls">
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <p aria-live="polite" aria-atomic="true">
            {index !== null && index + 1} / {images.length} ·{" "}
            {captions[current]}
          </p>
          <button type="button" aria-label="Next image" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
