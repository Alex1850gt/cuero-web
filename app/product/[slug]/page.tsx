import Image from "next/image";
import { notFound } from "next/navigation";

import Header from "../../components/Header";
import ProductFloatingPurchase from "../../components/product-detail/ProductFloatingPurchase";
import ProductHeroGallery, {
  ProductAssetView,
} from "../../components/product-detail/ProductHeroGallery";
import ProductAccordions from "../../components/product-detail/ProductAccordions";
import RelatedProductsGrid from "../../components/product-detail/RelatedProductsGrid";
import { supabasePublic } from "../../../lib/supabase/public";

export const dynamic = "force-dynamic";

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  price: number | null;
  currency: string | null;
  short_description: string | null;
  description: string | null;
  details: string | null;
  care: string | null;
  delivery_type: string | null;
  material: string | null;
  show_price: boolean | null;
  category_id: string | null;
};

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
};

type AssetRow = {
  id: string;
  asset_type: "image" | "video";
  storage_path: string;
  poster_path: string | null;
  thumbnail_path: string | null;
  alt_text: string | null;
  sort_order: number;
};

type RelatedLinkRow = {
  related_product_id: string;
  sort_order: number;
};

type RelatedProductRow = {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  currency: string | null;
};

type RelatedAssetRow = {
  product_id: string;
  asset_type: "image" | "video";
  storage_path: string;
  poster_path: string | null;
  thumbnail_path: string | null;
  sort_order: number;
};

function buildPublicUrl(storagePath: string | null | undefined): string | null {
  if (!storagePath) return null;

  const { data } = supabasePublic.storage
    .from("product-images")
    .getPublicUrl(storagePath);

  return data.publicUrl;
}

function formatPrice(price: number | null, currency: string | null): string {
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

function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-[#f7f4ee]">
      <div className="mx-auto max-w-[1800px] px-4 py-10 sm:px-5 md:px-6">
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

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const productResult = await supabasePublic
    .from("products")
    .select(
      "id, name, slug, sku, price, currency, short_description, description, details, care, delivery_type, material, show_price, category_id"
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (productResult.error) {
    throw new Error(productResult.error.message);
  }

  const product = productResult.data as ProductRow | null;

  if (!product) {
    notFound();
  }

  let category: CategoryRow | null = null;

  if (product.category_id) {
    const categoryResult = await supabasePublic
      .from("categories")
      .select("id, name, slug")
      .eq("id", product.category_id)
      .maybeSingle();

    if (categoryResult.error) {
      throw new Error(categoryResult.error.message);
    }

    category = (categoryResult.data as CategoryRow | null) ?? null;
  }

  const assetsResult = await supabasePublic
    .from("product_assets")
    .select(
      "id, asset_type, storage_path, poster_path, thumbnail_path, alt_text, sort_order"
    )
    .eq("product_id", product.id)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (assetsResult.error) {
    throw new Error(assetsResult.error.message);
  }

  const assetRows = (assetsResult.data ?? []) as AssetRow[];

  const assets: ProductAssetView[] = assetRows.map((asset) => ({
    id: asset.id,
    assetType: asset.asset_type,
    src: buildPublicUrl(asset.storage_path) || "",
    posterSrc: buildPublicUrl(asset.poster_path),
    thumbnailSrc:
      buildPublicUrl(asset.thumbnail_path) ||
      buildPublicUrl(asset.poster_path) ||
      buildPublicUrl(asset.storage_path),
    alt: asset.alt_text || product.name,
    sortOrder: asset.sort_order,
  }));

  const previewAsset =
    assets.find((asset) => asset.assetType === "image" && asset.src) ||
    assets.find((asset) => asset.src || asset.posterSrc || asset.thumbnailSrc) ||
    null;

  const previewImageCandidates = Array.from(
    new Set(
      [
        previewAsset?.src || null,
        previewAsset?.thumbnailSrc || null,
        previewAsset?.posterSrc || null,
      ].filter(Boolean) as string[]
    )
  );

  const relatedLinksResult = await supabasePublic
    .from("product_related")
    .select("related_product_id, sort_order")
    .eq("product_id", product.id)
    .order("sort_order", { ascending: true });

  if (relatedLinksResult.error) {
    throw new Error(relatedLinksResult.error.message);
  }

  const relatedLinks = (relatedLinksResult.data ?? []) as RelatedLinkRow[];
  const relatedIds = relatedLinks.map((item) => item.related_product_id);

  let relatedProducts: RelatedProductRow[] = [];

  if (relatedIds.length > 0) {
    const relatedProductsResult = await supabasePublic
      .from("products")
      .select("id, name, slug, price, currency")
      .in("id", relatedIds)
      .eq("is_active", true);

    if (relatedProductsResult.error) {
      throw new Error(relatedProductsResult.error.message);
    }

    const rows = (relatedProductsResult.data ?? []) as RelatedProductRow[];

    relatedProducts = relatedIds
      .map((id) => rows.find((row) => row.id === id))
      .filter(Boolean) as RelatedProductRow[];
  }

  if (relatedProducts.length < 8) {
    const fallbackRelatedResult = await supabasePublic
      .from("products")
      .select("id, name, slug, price, currency")
      .neq("id", product.id)
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .limit(8);

    if (fallbackRelatedResult.error) {
      throw new Error(fallbackRelatedResult.error.message);
    }

    const fallbackRows =
      (fallbackRelatedResult.data ?? []) as RelatedProductRow[];

    const seen = new Set(relatedProducts.map((item) => item.id));

    for (const row of fallbackRows) {
      if (!seen.has(row.id)) {
        relatedProducts.push(row);
        seen.add(row.id);
      }
    }
  }

  const relatedAssetIds = relatedProducts.map((item) => item.id);
  let relatedAssetMap = new Map<string, string | null>();

  if (relatedAssetIds.length > 0) {
    const relatedAssetsResult = await supabasePublic
      .from("product_assets")
      .select(
        "product_id, asset_type, storage_path, poster_path, thumbnail_path, sort_order"
      )
      .in("product_id", relatedAssetIds)
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    if (relatedAssetsResult.error) {
      throw new Error(relatedAssetsResult.error.message);
    }

    const rows = (relatedAssetsResult.data ?? []) as RelatedAssetRow[];

    relatedAssetMap = rows.reduce((map, row) => {
      if (map.has(row.product_id)) return map;

      const imageSrc =
        buildPublicUrl(row.thumbnail_path) ||
        buildPublicUrl(row.poster_path) ||
        buildPublicUrl(row.storage_path);

      map.set(row.product_id, imageSrc);
      return map;
    }, new Map<string, string | null>());
  }

  const relatedCards = relatedProducts.slice(0, 8).map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    priceLabel: formatPrice(item.price, item.currency),
    imageSrc: relatedAssetMap.get(item.id) ?? null,
  }));

  const perfectPartner = relatedCards.slice(0, 4);
  const keepExploring = relatedCards.slice(4, 8);

  const accordionSections = [
    {
      key: "details",
      title: "Product details",
      content: product.details ?? "",
    },
    {
      key: "care",
      title: "Care",
      content: product.care ?? "",
    },
    {
      key: "delivery",
      title: "Delivery & returns",
      content: product.delivery_type ?? "",
    },
    {
      key: "material",
      title: "Material",
      content: product.material ?? "",
    },
  ];

  const priceLabel =
    product.show_price === false
      ? "Consultar precio"
      : formatPrice(product.price, product.currency);

  const whatsappText = encodeURIComponent(
    `Hola, me interesa este producto: ${product.name} (${product.slug})`
  );
  const whatsappUrl = `https://wa.me/50200000000?text=${whatsappText}`;

  const editorialDescription = product.description ?? "";
  const storyBehindText = product.details ?? "";

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-neutral-900">
      <Header />

      <section className="w-full px-0 py-4 md:py-0">
        <ProductHeroGallery
          productName={product.name}
          assets={assets}
          backHref="/"
        />
      </section>

      <div className="mx-auto max-w-[1800px] px-4 sm:px-5 md:px-6">
        <ProductFloatingPurchase
          name={product.name}
          priceLabel={priceLabel}
          categoryName={category?.name ?? null}
          shortDescription={product.short_description}
          sku={product.sku}
          whatsappUrl={whatsappUrl}
          previewImageCandidates={previewImageCandidates}
        />
      </div>

      <section className="mx-auto max-w-[1800px] px-4 py-8 sm:px-5 md:px-6 md:py-12 xl:py-14">
        <div className="mx-auto max-w-[1260px]">
          <div className="grid items-start gap-y-8 md:gap-y-10 xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)] xl:gap-x-[110px]">
            <div className="xl:pt-1">
              <p className="max-w-[520px] whitespace-pre-line text-[12px] leading-7 text-neutral-800 sm:text-[13px] sm:leading-8">
                {editorialDescription}
              </p>
            </div>

            <div className="xl:w-full xl:max-w-[620px] xl:justify-self-end">
              <ProductAccordions sections={accordionSections} />
            </div>
          </div>
        </div>

        {assets[1] ? (
          <section className="mt-16 md:mt-20 xl:mt-24">
            <div className="mx-auto max-w-[900px] text-center">
              <h2 className="text-[36px] font-normal italic leading-tight text-neutral-900 md:text-[40px]">
                The story behind
              </h2>
              <p className="mx-auto mt-4 max-w-[760px] text-[13px] leading-7 text-neutral-700 md:mt-5 md:leading-8">
                {storyBehindText}
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-[1100px] overflow-hidden bg-[#ece7df] md:mt-10">
              <div className="relative aspect-[16/9]">
                {assets[1].assetType === "image" ? (
                  <Image
                    src={assets[1].src}
                    alt={assets[1].alt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                ) : (
                  <video
                    src={assets[1].src}
                    poster={assets[1].posterSrc || undefined}
                    controls
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          </section>
        ) : null}

        <RelatedProductsGrid title="The Perfect Partner" items={perfectPartner} />
        <RelatedProductsGrid title="Keep exploring" items={keepExploring} />
      </section>

      <Footer />
    </main>
  );
}