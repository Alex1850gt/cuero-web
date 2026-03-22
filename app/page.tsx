import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

const products = [
  {
    name: "Bolso Cuero A01",
    price: "Q1,250",
    category: "Bolsos",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Tote Clásico B02",
    price: "Q1,480",
    category: "Bolsos",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Cartera Minimal C03",
    price: "Q690",
    category: "Carteras",
    images: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Mochila Premium D04",
    price: "Q1,950",
    category: "Mochilas",
    images: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1606522754091-a3bbf9ad4cb3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Porta documentos E05",
    price: "Q980",
    category: "Accesorios",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1606522754091-a3bbf9ad4cb3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    name: "Bandolera F06",
    price: "Q1,390",
    category: "Bolsos",
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <Header />

      <section className="mx-auto max-w-[1480px] px-8 py-20 lg:px-12 lg:py-24">
        <div className="max-w-4xl">
          <p className="text-[13px] uppercase tracking-[0.28em] text-neutral-500">
            Base inicial
          </p>

          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-neutral-900 lg:text-[64px] lg:leading-[0.98]">
            Referencia tienda cuero 01
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-600 lg:text-[20px]">
            Esta será la base de la tienda administrable que vamos a construir
            juntos, sección por sección.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1480px] px-8 pb-24 lg:px-12">
        <div className="flex items-end justify-between gap-6 border-b border-neutral-200 pb-8">
          <div>
            <h2 className="text-[36px] font-semibold tracking-tight text-neutral-900">
              Catálogo
            </h2>
            <p className="mt-3 text-[15px] text-neutral-500">
              {products.length} productos
            </p>
          </div>

          <button className="rounded-full border border-neutral-300 px-6 py-3 text-sm text-neutral-800 transition hover:bg-neutral-100">
            Filter
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              price={product.price}
              category={product.category}
              images={product.images}
            />
          ))}
        </div>
      </section>
    </main>
  );
}