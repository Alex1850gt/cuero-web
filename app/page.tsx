import Link from "next/link";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import { supabasePublic } from "../lib/supabase/public";

export const dynamic = "force-dynamic";

type DbProduct = {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  currency: string | null;
  sort_order: number | null;
};

type DbProductImage = {
  product_id: string;
  storage_path: string;
  sort_order: number;
  image_role: string | null;
};

type ProductWithImages = {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  currency: string | null;
  images: string[];
};

const ITEMS_PER_PAGE = 4;

const genericFallbackImages = [
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
];

function formatPrice(price: number | null, currency: string | null) {
  if (price === null) return "Precio pendiente";

  const code = currency || "USD";

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    return `${code} ${price}`;
  }
}

function buildPublicUrl(storagePath: string) {
  const { data } = supabasePublic.storage
    .from("product-images")
    .getPublicUrl(storagePath);

  return data.publicUrl;
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-200 bg-[#f7f4ee]">
      <div className="mx-auto max-w-[1720px] px-4 py-8 sm:px-5 md:px-6 md:py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-neutral-900">
              Cliente
            </h4>
            <ul className="mt-3 space-y-2 text-[10px] text-neutral-600">
              <li>Contacto</li>
              <li>Envíos</li>
              <li>Devoluciones</li>
              <li>Ayuda</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-neutral-900">
              Servicios
            </h4>
            <ul className="mt-3 space-y-2 text-[10px] text-neutral-600">
              <li>Personalización</li>
              <li>Gift card</li>
              <li>Cuidado del cuero</li>
              <li>Agenda cita</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-neutral-900">
              Marca
            </h4>
            <ul className="mt-3 space-y-2 text-[10px] text-neutral-600">
              <li>Historia</li>
              <li>Atelier</li>
              <li>Editorial</li>
              <li>Journal</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.22em] text-neutral-900">
              Legal
            </h4>
            <ul className="mt-3 space-y-2 text-[10px] text-neutral-600">
              <li>Términos</li>
              <li>Privacidad</li>
              <li>Cookies</li>
              <li>Accesibilidad</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function getPageHref(page: number) {
  return page === 1 ? "/" : `/?page=${page}`;
}

function renderCard(product: ProductWithImages) {
  return (
    <ProductCard
      name={product.name}
      price={formatPrice(product.price, product.currency)}
      images={product.images.length ? product.images : genericFallbackImages}
      aspectRatio="1 / 1"
      fit="cover"
      paddingClass="p-0"
      backgroundClass="bg-transparent"
    />
  );
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;

  const allProductsResult = await supabasePublic
    .from("products")
    .select("id, name, slug, price, currency, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (allProductsResult.error) {
    throw new Error(allProductsResult.error.message);
  }

  const allProducts = (allProductsResult.data ?? []) as DbProduct[];
  const totalProducts = allProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalProducts / ITEMS_PER_PAGE));

  let currentPage = Number(rawPage ?? "1");
  if (!Number.isFinite(currentPage) || currentPage < 1) currentPage = 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const from = (currentPage - 1) * ITEMS_PER_PAGE;
  const to = from + ITEMS_PER_PAGE;

  const paginatedProducts = allProducts.slice(from, to);
  const productIds = paginatedProducts.map((p) => p.id);

  let imagesByProductId = new Map<string, string[]>();

  if (productIds.length > 0) {
    const imagesResult = await supabasePublic
      .from("product_images")
      .select("product_id, storage_path, sort_order, image_role")
      .in("product_id", productIds)
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (imagesResult.error) {
      throw new Error(imagesResult.error.message);
    }

    const imageRows = (imagesResult.data ?? []) as DbProductImage[];

    imagesByProductId = imageRows.reduce((map, row) => {
      const current = map.get(row.product_id) ?? [];
      current.push(buildPublicUrl(row.storage_path));
      map.set(row.product_id, current);
      return map;
    }, new Map<string, string[]>());
  }

  const productsForView: ProductWithImages[] = paginatedProducts.map(
    (product) => ({
      ...product,
      images: imagesByProductId.get(product.id) ?? [],
    })
  );

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-neutral-900">
      <Header />

      <section className="mx-auto max-w-[1720px] px-4 py-5 sm:px-5 md:px-6 md:py-6">
        <div className="mb-5 grid grid-cols-[1fr_auto] items-start gap-4 md:mb-6">
          <div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-neutral-500">
              Leather goods
            </p>

            <h1 className="mt-2 max-w-[11ch] text-[28px] font-normal leading-[1.05] tracking-[0.005em] text-neutral-900 sm:max-w-none sm:text-[30px] md:text-[24px]">
              Women&apos;s bags and clutches
              <span className="ml-2 text-[18px] text-neutral-600 md:text-[14px]">
                ({totalProducts})
              </span>
            </h1>
          </div>

          <button className="mt-7 text-[10px] uppercase tracking-[0.22em] text-neutral-700 transition hover:text-black md:mt-0 md:self-end">
            Filter
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-7 md:grid-cols-2 xl:grid-cols-3">
          {productsForView.map((product) => (
            <div key={product.id}>{renderCard(product)}</div>
          ))}
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-5 md:mt-10 md:pt-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {currentPage > 1 ? (
              <Link
                href={getPageHref(currentPage - 1)}
                className="rounded-full border border-neutral-300 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-700 transition hover:bg-neutral-100 md:px-4"
              >
                Previous
              </Link>
            ) : (
              <span className="rounded-full border border-neutral-200 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-300 md:px-4">
                Previous
              </span>
            )}

            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              const isActive = page === currentPage;

              return (
                <Link
                  key={page}
                  href={getPageHref(page)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-[10px] uppercase tracking-[0.18em] transition ${
                    isActive
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {page}
                </Link>
              );
            })}

            {currentPage < totalPages ? (
              <Link
                href={getPageHref(currentPage + 1)}
                className="rounded-full border border-neutral-300 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-700 transition hover:bg-neutral-100 md:px-4"
              >
                Next
              </Link>
            ) : (
              <span className="rounded-full border border-neutral-200 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-300 md:px-4">
                Next
              </span>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}