import Link from "next/link";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

type CatalogItem = {
  name: string;
  price: string;
  images: string[];
  fit?: "contain" | "cover";
  paddingClass?: string;
  backgroundClass?: string;
};

const products: CatalogItem[] = [
  {
    name: "Lindy 26 bag",
    price: "$5,290",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1600&q=80",
    ],
    fit: "contain",
    paddingClass: "p-4 sm:p-5 md:p-8 lg:p-10",
  },
  {
    name: "Picotin 18 bag",
    price: "$4,980",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1600&q=80",
    ],
    fit: "cover",
    paddingClass: "p-0",
  },
  {
    name: "Mini Sac bag",
    price: "$3,950",
    images: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80",
    ],
    fit: "contain",
    paddingClass: "p-4 sm:p-5 md:p-8 lg:p-10",
  },
  {
    name: "Evelyne 29 bag",
    price: "$4,210",
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1600&q=80",
    ],
    fit: "cover",
    paddingClass: "p-0",
  },
  {
    name: "Kelly 28 bag",
    price: "$8,490",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80",
    ],
    fit: "contain",
    paddingClass: "p-4 sm:p-5 md:p-8 lg:p-10",
  },
  {
    name: "Garden Party bag",
    price: "$4,980",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1600&q=80",
    ],
    fit: "cover",
    paddingClass: "p-0",
  },
];

const ITEMS_PER_PAGE = 4;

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

function renderCard(product: CatalogItem) {
  return (
    <ProductCard
      name={product.name}
      price={product.price}
      images={product.images}
      aspectRatio="1 / 1"
      fit={product.fit ?? "contain"}
      paddingClass={product.paddingClass ?? "p-4 sm:p-5 md:p-8"}
      backgroundClass={product.backgroundClass ?? "bg-[#ece7df]"}
    />
  );
}

function getPageHref(page: number) {
  return page === 1 ? "/" : `/?page=${page}`;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  let currentPage = Number(rawPage ?? "1");
  if (!Number.isFinite(currentPage) || currentPage < 1) currentPage = 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = products.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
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
                ({products.length})
              </span>
            </h1>
          </div>

          <button className="mt-7 text-[10px] uppercase tracking-[0.22em] text-neutral-700 transition hover:text-black md:mt-0 md:self-end">
            Filter
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-7 md:grid-cols-2 xl:grid-cols-3">
          {paginatedProducts.map((product) => (
            <div key={product.name}>{renderCard(product)}</div>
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