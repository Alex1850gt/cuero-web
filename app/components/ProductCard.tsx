"use client";

import { useState } from "react";

type ProductCardProps = {
  name: string;
  price: string;
  category: string;
  images: string[];
};

export default function ProductCard({
  name,
  price,
  category,
  images,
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
      className="group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[32px] bg-neutral-100">
        <img
          src={images[currentIndex]}
          alt={name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.01]"
        />

        {isHovered && images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/88 text-[22px] text-neutral-900 shadow-sm transition hover:bg-white"
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goToNext}
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/88 text-[22px] text-neutral-900 shadow-sm transition hover:bg-white"
              aria-label="Imagen siguiente"
            >
              ›
            </button>
          </>
        )}
      </div>

      <div className="mt-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
          {category}
        </p>

        <h3 className="mt-2 text-[17px] font-medium leading-tight text-neutral-900 transition group-hover:opacity-70">
          {name}
        </h3>

        <p className="mt-2 text-[15px] text-neutral-700">{price}</p>
      </div>
    </article>
  );
}