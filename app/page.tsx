import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

const leadProducts = [
  {
    name: "Toiser Saddle bag",
    price: "$1,250",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Herme V pocket bag",
    price: "$990",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Lindy Mini bag",
    price: "$1,120",
    images: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Arcon bag",
    price: "$1,480",
    images: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606522754091-a3bbf9ad4cb3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Lindy 24 bag",
    price: "$2,520",
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

const moreProducts = [
  {
    name: "Garden 16 Voyage bag",
    price: "$1,380",
    images: [
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Bolide 1923 Voyage bag",
    price: "$1,760",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Herbag Zip 31 bag",
    price: "$1,510",
    images: [
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Mini canvas voyage bag",
    price: "$1,285",
    images: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1606522754091-a3bbf9ad4cb3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Mini Evelyne bag",
    price: "$1,115",
    images: [
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    name: "Lindy 18 Mini bag",
    price: "$1,390",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ee] text-neutral-900">
      <Header />

      <section className="mx-auto max-w-[1600px] px-6 py-6 md:py-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Leather goods
            </p>
            <h1 className="mt-2 text-[22px] font-normal tracking-[0.01em] text-neutral-900 md:text-[28px]">
              Women&apos;s bags and clutches
            </h1>
          </div>

          <button className="text-[10px] uppercase tracking-[0.22em] text-neutral-600 transition hover:text-black">
            Filter
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <ProductCard
              name={leadProducts[0].name}
              price={leadProducts[0].price}
              images={leadProducts[0].images}
              aspectRatio="1 / 1"
            />
          </div>

          <div className="xl:col-span-4">
            <ProductCard
              name={leadProducts[1].name}
              price={leadProducts[1].price}
              images={leadProducts[1].images}
              aspectRatio="1 / 1"
            />
          </div>

          <div className="xl:col-span-4">
            <ProductCard
              name={leadProducts[2].name}
              price={leadProducts[2].price}
              images={leadProducts[2].images}
              aspectRatio="1 / 1"
            />
          </div>

          <div className="xl:col-span-5">
            <ProductCard
              name={leadProducts[3].name}
              price={leadProducts[3].price}
              images={leadProducts[3].images}
              aspectRatio="4 / 5"
            />
          </div>

          <div className="xl:col-span-7">
            <ProductCard
              name={leadProducts[4].name}
              price={leadProducts[4].price}
              images={leadProducts[4].images}
              aspectRatio="4 / 5"
            />
          </div>
        </div>

        <div className="my-16 grid grid-cols-1 gap-6 md:my-20 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="bg-[#ece7df]">
            <img
              src="https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1800&q=80"
              alt="Editorial block"
              className="h-full w-full object-cover"
              style={{ aspectRatio: "16 / 8" }}
            />
          </div>

          <div className="flex items-end justify-center bg-[#efe9df] px-8 py-10 text-center lg:text-left">
            <div className="max-w-sm">
              <p className="text-[20px] italic text-neutral-900">Rodeo style</p>
              <p className="mt-4 text-[12px] leading-6 text-neutral-600">
                Una pausa editorial dentro del flujo de categoría. Aquí luego
                podremos colocar storytelling, campaña o colección destacada.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {moreProducts.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              price={product.price}
              images={product.images}
              aspectRatio="1 / 1"
            />
          ))}
        </div>
      </section>
    </main>
  );
}