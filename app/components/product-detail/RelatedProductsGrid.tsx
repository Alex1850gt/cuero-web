import Link from "next/link";
import Image from "next/image";

type RelatedProductItem = {
  id: string;
  name: string;
  slug: string;
  priceLabel: string;
  imageSrc: string | null;
};

type RelatedProductsGridProps = {
  title: string;
  items: RelatedProductItem[];
};

export default function RelatedProductsGrid({
  title,
  items,
}: RelatedProductsGridProps) {
  if (!items.length) return null;

  return (
    <section className="mt-14">
      <h2 className="mb-5 text-[28px] font-normal italic leading-tight text-neutral-900">
        {title}
      </h2>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((item) => (
          <Link key={item.id} href={`/product/${item.slug}`} className="block">
            <div className="relative aspect-square overflow-hidden bg-[#ece7df]">
              {item.imageSrc ? (
                <Image
                  src={item.imageSrc}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition duration-200 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
                  Sin imagen
                </div>
              )}
            </div>

            <div className="pt-2">
              <h3 className="text-[11px] leading-tight text-neutral-900">
                {item.name}
              </h3>
              <p className="mt-1 text-[11px] text-neutral-700">
                {item.priceLabel}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}