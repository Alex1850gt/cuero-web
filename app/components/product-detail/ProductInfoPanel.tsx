type ProductInfoPanelProps = {
  name: string;
  priceLabel: string;
  categoryName?: string | null;
  shortDescription?: string | null;
  sku?: string | null;
  whatsappUrl: string;
};

export default function ProductInfoPanel({
  name,
  priceLabel,
  categoryName,
  shortDescription,
  sku,
  whatsappUrl,
}: ProductInfoPanelProps) {
  return (
    <aside className="lg:sticky lg:top-24">
      <div className="border border-neutral-200 bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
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
    </aside>
  );
}