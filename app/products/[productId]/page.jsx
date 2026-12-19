import { categories } from "@/Data";
import ProductPageClient from "./ProductPageClient";
import { withCanonical } from "@/lib/metadata";


// Pre-render every product page at build time
export function generateStaticParams() {
  return categories.flatMap((c) =>
    c.products.map((p) => ({ productId: p.id }))
  );
}

export async function generateMetadata({ params }) {
  const { productId } = await params;

  const allProducts = categories.flatMap((c) => c.products);
  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    return withCanonical(`products/${productId}`, {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    });
  }

  return withCanonical(`products/${productId}`, {
    title: product.metaTitle || product.name,
    description: product.metaDescription || product.name,
    openGraph: {
      title: product.metaTitle || product.name,
      description: product.metaDescription || product.name,
      images: [product.image],
    },
  });
}


export default function Page({ params }) {
  return <ProductPageClient params={params} />;
}
