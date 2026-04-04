"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

type ProductCardProps = {
  name: string;
  price: string;
  images: string[];
  aspectRatio?: string;
  fit?: "contain" | "cover";
  paddingClass?: string;
  backgroundClass?: string;
};

export default function ProductCard({
  name,
  price,
  images,
  aspectRatio = "1 / 1",
  fit = "cover",
  paddingClass = "p-0",
  backgroundClass = "bg-transparent",
}: ProductCardProps) {
  const safeImages = useMemo(
    () => (images && images.length > 0 ? images : []),
    [images]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const hasImages = safeImages.length > 0;
  const hasHoverImage = safeImages.length >= 2;
  const hasCarousel = safeImages.length >= 3;

  useEffect(() => {
    setCurrentIndex(0);
  }, [safeImages]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    safeImages.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [safeImages]);

  const handleMouseEnter = () => {
    setIsHovered(true);

    if (hasHoverImage) {
      setCurrentIndex(1);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCurrentIndex(0);
  };

  const goPrev = () => {
    if (!hasCarousel) return;

    setCurrentIndex((prev) => {
      if (prev <= 1) return safeImages.length - 1;
      return prev - 1;
    });
  };

  const goNext = () => {
    if (!hasCarousel) return;

    setCurrentIndex((prev) => {
      if (prev >= safeImages.length - 1) return 1;
      return prev + 1;
    });
  };

  return (
    <article className="group">
      <div
        className={`${backgroundClass} relative overflow-hidden`}
        style={{ aspectRatio }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`relative h-full w-full ${paddingClass}`}>
          {hasImages ? (
            <div className="relative h-full w-full">
              {safeImages.map((src, index) => {
                const isActive = index === currentIndex;

                return (
                  <div
                    key={`${src}-${index}`}
                    className={`absolute inset-0 transition-opacity duration-100 ease-out ${
                      isActive ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1280px) 50vw, 33vw"
                      className={
                        fit === "cover" ? "object-cover" : "object-contain"
                      }
                      priority={index === 0}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
              Sin imagen
            </div>
          )}

          {hasCarousel && isHovered && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-lg text-neutral-800 shadow-sm transition hover:bg-white"
                aria-label="Imagen anterior"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-lg text-neutral-800 shadow-sm transition hover:bg-white"
                aria-label="Imagen siguiente"
              >
                ›
              </button>
            </>
          )}
        </div>
      </div>

      <div className="pt-2">
        <h3 className="text-[11px] leading-tight text-neutral-900">{name}</h3>
        <p className="mt-1 text-[11px] text-neutral-700">{price}</p>
      </div>
    </article>
  );
}