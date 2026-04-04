"use client";

import Link from "next/link";
import Image from "next/image";
import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type ProductAssetView = {
  id: string;
  assetType: "image" | "video";
  src: string;
  posterSrc?: string | null;
  thumbnailSrc?: string | null;
  alt: string;
  sortOrder: number;
};

type ProductHeroGalleryProps = {
  productName: string;
  assets: ProductAssetView[];
  backHref?: string;
};

function AssetThumb({
  asset,
  active,
  onClick,
}: {
  asset: ProductAssetView;
  active: boolean;
  onClick: () => void;
}) {
  const thumbSrc = asset.thumbnailSrc || asset.posterSrc || asset.src;

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-9 w-9 overflow-hidden border border-neutral-200 bg-white sm:h-10 sm:w-10"
      aria-label={`Ver asset ${asset.sortOrder}`}
    >
      {active ? (
        <div className="absolute inset-x-0 top-0 z-10 h-[2px] bg-black" />
      ) : null}

      {asset.assetType === "image" ? (
        <Image
          src={thumbSrc}
          alt={asset.alt}
          fill
          sizes="40px"
          className="object-cover"
        />
      ) : (
        <>
          <Image
            src={thumbSrc}
            alt={asset.alt}
            fill
            sizes="40px"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/15">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-[9px] text-black">
              ▶
            </div>
          </div>
        </>
      )}
    </button>
  );
}

function ZoomRail({
  zoom,
  onZoomChange,
  onZoomIn,
  onZoomOut,
}: {
  zoom: number;
  onZoomChange: (value: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(max, value));

  const updateFromClientY = (clientY: number) => {
    if (!barRef.current) return;

    const rect = barRef.current.getBoundingClientRect();
    const ratio = clamp((clientY - rect.top) / rect.height, 0, 1);
    const nextZoom = 3 - ratio * 2;
    onZoomChange(Math.round(nextZoom * 100) / 100);
  };

  useEffect(() => {
    if (!dragging) return;

    const handleMove = (event: MouseEvent) => {
      updateFromClientY(event.clientY);
    };

    const handleUp = () => {
      setDragging(false);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [dragging, onZoomChange]);

  const knobTopPercent = ((3 - zoom) / 2) * 100;

  return (
    <div className="absolute left-5 top-1/2 z-[110] hidden -translate-y-1/2 md:flex md:flex-col md:items-center">
      <button
        type="button"
        onClick={onZoomIn}
        className="flex h-9 w-9 items-center justify-center border border-neutral-300 bg-white/90 text-xl text-neutral-900"
        aria-label="Zoom in"
      >
        +
      </button>

      <div
        ref={barRef}
        onMouseDown={(event) => {
          setDragging(true);
          updateFromClientY(event.clientY);
        }}
        className="relative my-3 h-56 w-px cursor-pointer bg-neutral-300"
      >
        <button
          type="button"
          onMouseDown={(event) => {
            event.stopPropagation();
            setDragging(true);
          }}
          className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-neutral-900"
          style={{
            top: `${knobTopPercent}%`,
            transform: "translate(-50%, -50%)",
          }}
          aria-label="Zoom handle"
        />
      </div>

      <button
        type="button"
        onClick={onZoomOut}
        className="flex h-9 w-9 items-center justify-center border border-neutral-300 bg-white/90 text-xl text-neutral-900"
        aria-label="Zoom out"
      >
        −
      </button>
    </div>
  );
}

function Lightbox({
  assets,
  activeIndex,
  setActiveIndex,
  onClose,
}: {
  assets: ProductAssetView[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  onClose: () => void;
}) {
  const activeAsset = assets[activeIndex];
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [zoom, setZoom] = useState(1);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const [imageNatural, setImageNatural] = useState({ width: 0, height: 0 });
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const dragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
  }>({
    dragging: false,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
  });

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setImageNatural({ width: 0, height: 0 });
  }, [activeIndex]);

  useEffect(() => {
    if (!stageRef.current) return;

    const updateStage = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      setStageSize({
        width: rect.width,
        height: rect.height,
      });
    };

    updateStage();

    const ro = new ResizeObserver(() => updateStage());
    ro.observe(stageRef.current);

    return () => ro.disconnect();
  }, []);

  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(max, value));

  const getBaseContainSize = () => {
    const sw = stageSize.width;
    const sh = stageSize.height;
    const iw = imageNatural.width;
    const ih = imageNatural.height;

    if (!sw || !sh || !iw || !ih) {
      return { width: sw, height: sh };
    }

    const scale = Math.min(sw / iw, sh / ih);
    return {
      width: iw * scale,
      height: ih * scale,
    };
  };

  const getPanLimits = () => {
    const base = getBaseContainSize();
    const scaledWidth = base.width * zoom;
    const scaledHeight = base.height * zoom;

    return {
      x: Math.max(0, (scaledWidth - stageSize.width) / 2),
      y: Math.max(0, (scaledHeight - stageSize.height) / 2),
    };
  };

  const clampPan = (nextPan: { x: number; y: number }) => {
    const limits = getPanLimits();

    return {
      x: clamp(nextPan.x, -limits.x, limits.x),
      y: clamp(nextPan.y, -limits.y, limits.y),
    };
  };

  useEffect(() => {
    setPan((current) => clampPan(current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    zoom,
    stageSize.width,
    stageSize.height,
    imageNatural.width,
    imageNatural.height,
  ]);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      if (!dragRef.current.dragging) return;

      const deltaX = event.clientX - dragRef.current.startX;
      const deltaY = event.clientY - dragRef.current.startY;

      const nextPan = clampPan({
        x: dragRef.current.startPanX + deltaX,
        y: dragRef.current.startPanY + deltaY,
      });

      setPan(nextPan);
    };

    const handleUp = () => {
      dragRef.current.dragging = false;
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  });

  const canPan =
    activeAsset.assetType === "image" &&
    zoom > 1 &&
    (getPanLimits().x > 0 || getPanLimits().y > 0);

  return (
    <div className="fixed inset-0 z-[100] bg-[#f7f4ee]">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-6 top-6 z-[120] flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-neutral-900 shadow-sm"
        aria-label="Cerrar galería"
      >
        ×
      </button>

      {activeAsset.assetType === "image" ? (
        <ZoomRail
          zoom={zoom}
          onZoomChange={(value) => setZoom(clamp(value, 1, 3))}
          onZoomIn={() => setZoom((z) => clamp(z + 0.5, 1, 3))}
          onZoomOut={() => setZoom((z) => clamp(z - 0.5, 1, 3))}
        />
      ) : null}

      <div className="flex h-full w-full flex-col">
        <div
          ref={stageRef}
          className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden"
        >
          <div
            className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
              canPan ? "cursor-grab active:cursor-grabbing" : ""
            }`}
            onMouseDown={(event) => {
              if (!canPan) return;

              dragRef.current.dragging = true;
              dragRef.current.startX = event.clientX;
              dragRef.current.startY = event.clientY;
              dragRef.current.startPanX = pan.x;
              dragRef.current.startPanY = pan.y;
            }}
          >
            {activeAsset.assetType === "image" ? (
              <img
                src={activeAsset.src}
                alt={activeAsset.alt}
                draggable={false}
                onLoad={(event) => {
                  const img = event.currentTarget;
                  setImageNatural({
                    width: img.naturalWidth,
                    height: img.naturalHeight,
                  });
                }}
                className="select-none"
                style={{
                  width: `${getBaseContainSize().width}px`,
                  height: `${getBaseContainSize().height}px`,
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: "center center",
                  transition: dragRef.current.dragging
                    ? "none"
                    : "transform 150ms ease-out",
                  maxWidth: "none",
                  maxHeight: "none",
                }}
              />
            ) : (
              <video
                src={activeAsset.src}
                poster={activeAsset.posterSrc || undefined}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            )}
          </div>

          <div className="absolute bottom-5 left-6 z-[110] bg-white/85 p-2">
            <div className="flex gap-2">
              {assets.map((asset, index) => (
                <AssetThumb
                  key={asset.id}
                  asset={asset}
                  active={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CrawlAsset({
  asset,
  onOpen,
  interactive = true,
  imageClassName = "object-cover",
  sizes = "(max-width: 1024px) 82vw, 40vw",
}: {
  asset: ProductAssetView;
  onOpen?: () => void;
  interactive?: boolean;
  imageClassName?: string;
  sizes?: string;
}) {
  if (asset.assetType === "video") {
    if (!interactive) {
      return (
        <div className="block h-full w-full">
          <video
            src={asset.src}
            poster={asset.posterSrc || undefined}
            muted
            autoPlay
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <button type="button" onClick={onOpen} className="block h-full w-full">
        <video
          src={asset.src}
          poster={asset.posterSrc || undefined}
          muted
          autoPlay
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      </button>
    );
  }

  if (!interactive) {
    return (
      <div className="relative block h-full w-full">
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          className={imageClassName}
          priority
        />
      </div>
    );
  }

  return (
    <button type="button" onClick={onOpen} className="relative block h-full w-full">
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        className={imageClassName}
        priority
      />
    </button>
  );
}

function MobileDot({
  active,
  onClick,
  index,
}: {
  active: boolean;
  onClick: () => void;
  index: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Ir a imagen ${index + 1}`}
      className="flex h-5 w-5 items-center justify-center"
    >
      <span
        className={`block h-[4px] w-[4px] rounded-full transition-all duration-200 ${
          active ? "bg-neutral-900" : "bg-neutral-400"
        }`}
      />
    </button>
  );
}

export default function ProductHeroGallery({
  productName,
  assets,
  backHref = "/",
}: ProductHeroGalleryProps) {
  const orderedAssets = useMemo(
    () => [...assets].sort((a, b) => a.sortOrder - b.sortOrder),
    [assets]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxIndex(0);
  }, [orderedAssets]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    orderedAssets.forEach((asset) => {
      if (asset.assetType === "image") {
        const img = new window.Image();
        img.src = asset.src;
      } else if (asset.posterSrc) {
        const img = new window.Image();
        img.src = asset.posterSrc;
      }
    });
  }, [orderedAssets]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    updateDesktop();
    window.addEventListener("resize", updateDesktop);
    return () => window.removeEventListener("resize", updateDesktop);
  }, []);

  useEffect(() => {
    if (!viewportRef.current || !trackRef.current) return;
    if (!isDesktop) return;

    const calculate = () => {
      const viewportWidth = viewportRef.current?.clientWidth ?? 0;
      const trackWidth = trackRef.current?.scrollWidth ?? 0;
      const max = Math.max(0, trackWidth - viewportWidth);
      setMaxTranslate(max);
      setTranslateX((prev) => Math.min(prev, max));
    };

    calculate();

    const ro = new ResizeObserver(() => calculate());
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);

    return () => ro.disconnect();
  }, [orderedAssets, isDesktop]);

  useEffect(() => {
    if (!viewportRef.current || !itemRefs.current.length) return;
    if (!isDesktop) return;

    const raf = requestAnimationFrame(() => {
      const viewportRect = viewportRef.current?.getBoundingClientRect();
      if (!viewportRect) return;

      const focusX = 350;
      const targetX = viewportRect.left + focusX;

      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((node, index) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const distance = Math.abs(centerX - targetX);

        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      setActiveIndex(bestIndex);
    });

    return () => cancelAnimationFrame(raf);
  }, [translateX, isDesktop, orderedAssets]);

  const handleMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDesktop || !viewportRef.current) return;

    const rect = viewportRef.current.getBoundingClientRect();
    const relativeX = event.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, relativeX / rect.width));
    setTranslateX(maxTranslate * ratio);
  };

  const moveHeroToIndex = (index: number) => {
    if (!isDesktop) {
      setActiveIndex(index);
      return;
    }

    const viewport = viewportRef.current;
    const item = itemRefs.current[index];
    if (!viewport || !item) return;

    const focusX = 350;
    const itemCenter = item.offsetLeft + item.offsetWidth / 2;
    const nextTranslate = Math.max(
      0,
      Math.min(maxTranslate, itemCenter - focusX)
    );

    setTranslateX(nextTranslate);
    setActiveIndex(index);
  };

  const goToPrev = () => {
    setActiveIndex((current) => Math.max(0, current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => Math.min(orderedAssets.length - 1, current + 1));
  };

  if (!orderedAssets.length) {
    return (
      <div className="flex aspect-square w-full items-center justify-center bg-neutral-100 text-sm text-neutral-500">
        Sin assets para {productName}
      </div>
    );
  }

  const activeMobileAsset = orderedAssets[activeIndex];

  return (
    <>
      <div className="space-y-0">
        {/* Mobile / Tablet */}
        <div className="block lg:hidden">
          <div className="relative bg-[#ece7df]">
            <Link
              href={backHref}
              className="absolute left-4 top-4 z-30 inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-700 shadow-sm"
            >
              ← Back
            </Link>

            <div className="relative aspect-[1/1] w-full">
              <CrawlAsset
                asset={activeMobileAsset}
                interactive={false}
                sizes="100vw"
                imageClassName="object-contain"
              />
            </div>

            {activeIndex > 0 ? (
              <button
                type="button"
                onClick={goToPrev}
                className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-neutral-700 shadow-sm"
                aria-label="Imagen anterior"
              >
                ‹
              </button>
            ) : null}

            {activeIndex < orderedAssets.length - 1 ? (
              <button
                type="button"
                onClick={goToNext}
                className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-neutral-700 shadow-sm"
                aria-label="Siguiente imagen"
              >
                ›
              </button>
            ) : null}
          </div>

          {orderedAssets.length > 1 ? (
            <div className="flex items-center justify-center gap-0 py-3">
              {orderedAssets.map((asset, index) => (
                <MobileDot
                  key={asset.id}
                  index={index}
                  active={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          ) : null}
        </div>

        {/* Desktop */}
        <div className="hidden lg:block">
          <div
            ref={viewportRef}
            onMouseMove={handleMouseMove}
            className="group relative overflow-x-auto overflow-y-hidden bg-[#ece7df] lg:overflow-hidden"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <Link
              href={backHref}
              className="absolute left-6 top-6 z-30 inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-700 shadow-sm"
            >
              ← Back
            </Link>

            <div
              ref={trackRef}
              className="flex w-max transition-transform duration-150 ease-out"
              style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
            >
              {orderedAssets.map((asset, index) => (
                <div
                  key={asset.id}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  className="relative h-[calc(100vh-125px)] w-[40vw] shrink-0 bg-[#ece7df]"
                >
                  <CrawlAsset
                    asset={asset}
                    onOpen={() => {
                      setLightboxIndex(index);
                      setLightboxOpen(true);
                    }}
                    sizes="40vw"
                    imageClassName="object-cover"
                  />
                </div>
              ))}
            </div>

            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            <div className="absolute bottom-4 left-4 z-20 border border-neutral-200 bg-white/75 p-2 opacity-55 transition duration-200 group-hover:opacity-100">
              <div className="flex gap-2">
                {orderedAssets.map((asset, index) => (
                  <AssetThumb
                    key={asset.id}
                    asset={asset}
                    active={index === activeIndex}
                    onClick={() => moveHeroToIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen ? (
        <Lightbox
          assets={orderedAssets}
          activeIndex={lightboxIndex}
          setActiveIndex={setLightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </>
  );
}