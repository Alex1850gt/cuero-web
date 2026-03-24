"use client";

import { useState } from "react";

type ProductCardProps = {
  name: string;
  price: string;
  images: string[];
  aspectRatio?: string;
};

export default function ProductCard({
  name,
  price,
  images,
  aspectRatio = "4 / 5",
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasHoverImages = images.length > 1;

  const handleMouseEnter = () => {
    setIsHovered(true);

    if (hasHoverImages) {
      setCurrentIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCurrentIndex(0);
  };

  const goToNext = () => {
    if (images.length <= 2) return;

    setCurrentIndex((prev) => {
      if (prev < 1) return 1;
      return prev === images.length - 1 ? 1 : prev + 1;
    });
  };

  const goToPrev = () => {
    if (images.length <= 2) return;

    setCurrentIndex((prev) => {
      if (prev < 1) return images.length - 1;
      return prev === 1 ? images.length - 1 : prev - 1;
    });
  };

  return (
    <article
      className="group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative w-full overflow-hidden bg-[#ece7df]"
        style={{ aspectRatio }}
      >
        <img
          src={images[currentIndex]}
          alt={name}
          className="h-full w-full object-cover transition duration-500"
        />

        {isHovered && images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[18px] text-neutral-900 transition hover:bg-white"
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goToNext}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-[18px] text-neutral-900 transition hover:bg-white"
              aria-label="Imagen siguiente"
            >
              ›
            </button>
          </>
        )}
      </div>

      <div className="pt-2">
        <h3 className="text-[11px] font-normal tracking-[0.01em] text-neutral-900">
          {name}
        </h3>
        <p className="mt-1 text-[11px] text-neutral-600">{price}</p>
      </div>
    </article>
  );
}