import ProductDetailClient from "./ProductDetailClient";

async function getProducts() {
  const res = await fetch("https://course.summitglobal.id/products", {
    cache: "no-store",
  });

  const json = await res.json();
  return json?.body?.data || [];
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.id == id);

  return <ProductDetailClient product={product} />;
}
