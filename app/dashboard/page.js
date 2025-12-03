import DashboardClient from "./DashboardClient";

export const revalidate = 60;

async function getProducts() {
  try {
    const res = await fetch("https://course.summitglobal.id/products", {
      cache: "no-store",
    });

    const json = await res.json();
    return json?.body?.data || null;
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const products = await getProducts(); 
  return <DashboardClient initialProducts={products} />;
}
