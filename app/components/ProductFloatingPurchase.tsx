"use client";

import { useEffect, useState } from "react";

type ProductFloatingPurchaseProps = {
  name: string;
  priceLabel: string;
  categoryName?: string | null;
  shortDescription?: string | null;
  sku?: string | null;
  whatsappUrl: string;
};

export default function ProductFloatingPurchase({
  name,
  priceLabel,
  categoryName,
  shortDescription,
  sku,
  whatsappUrl,
}: ProductFloatingPurchaseProps) {
  const [showBottomBar, setShowBottomBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const trigger = Math.max(520, window.innerHeight * 0.58);
      setShowBottomBar(window.scrollY > trigger);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating card */}
      <aside
        className={`hidden xl:block fixed right-8 bottom-8 z-40 w-[310px] border border-neutral-200 bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)] transition duration-300 ${
          showBottomBar
            ? "pointer-events-none translate-y-4 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        {categoryName ? (
          <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
            {categoryName}
          </p>
        ) : null}

        <h1 className="mt-3 text-[24px] font-normal leading-tight text-neutral-900">
          {name}
        </h1>

        <p className="mt-3 text-[15px] text-neutral-900">{priceLabel}</p>

        {shortDescription ? (
          <p className="mt-4 text-[13px] leading-6 text-neutral-600">
            {shortDescription}
          </p>
        ) : null}

        {sku ? (
          <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            SKU: {sku}
          </p>
        ) : null}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block w-full border border-neutral-900 bg-neutral-900 px-4 py-3 text-center text-[11px] uppercase tracking-[0.18em] text-white transition hover:bg-black"
        >
          Pedir por WhatsApp
        </a>
      </aside>

      {/* Desktop bottom sticky bar */}
      <div
        className={`hidden xl:flex fixed inset-x-0 bottom-0 z-50 items-center justify-between border-t border-neutral-200 bg-white/96 px-8 py-4 shadow-[0_-8px_24px_rgba(0,0,0,0.04)] backdrop-blur-sm transition duration-300 ${
          showBottomBar
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <div className="min-w-0">
          <p className="truncate text-[13px] text-neutral-900">{name}</p>
          <p className="mt-1 text-[18px] text-neutral-900">{priceLabel}</p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-6 inline-flex shrink-0 items-center justify-center border border-neutral-900 bg-neutral-900 px-8 py-3 text-[11px] uppercase tracking-[0.18em] text-white transition hover:bg-black"
        >
          Pedir por WhatsApp
        </a>
      </div>

      {/* Mobile / tablet static card */}
      <div className="xl:hidden border border-neutral-200 bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
        {categoryName ? (
          <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
            {categoryName}
          </p>
        ) : null}

        <h1 className="mt-3 text-[24px] font-normal leading-tight text-neutral-900">
          {name}
        </h1>

        <p className="mt-3 text-[15px] text-neutral-900">{priceLabel}</p>

        {shortDescription ? (
          <p className="mt-4 text-[13px] leading-6 text-neutral-600">
            {shortDescription}
          </p>
        ) : null}

        {sku ? (
          <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            SKU: {sku}
          </p>
        ) : null}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block w-full border border-neutral-900 bg-neutral-900 px-4 py-3 text-center text-[11px] uppercase tracking-[0.18em] text-white transition hover:bg-black"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </>
  );
}