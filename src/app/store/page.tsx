import PageHeader from "@/app/components/PageHeader";
import { Suspense } from "react";
import CartSheet from "./components/CartSheet";
import ProductCard from "./components/ProductCard";
import { getProducts } from "./data";

export const metadata = {
  title: "Store",
  description: "Professional website development packages with customizable addons.",
};

function Message({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-xl border border-dashed py-12 text-center">
      <p className="text-muted-foreground">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
    </div>
  );
}

async function ProductsGrid() {
  let products: Awaited<ReturnType<typeof getProducts>> | null = null;
  try {
    products = await getProducts();
  } catch (error) {
    console.error("Error loading products:", error);
    return <Message title="Failed to load products." detail="Please try refreshing the page." />;
  }

  if (!products || products.length === 0) {
    return <Message title="No products available at the moment." detail="Please check back later." />;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export default function StorePage() {
  return (
    <main className="mx-auto w-full max-w-[1120px] px-4 pb-24 sm:px-6">
      <PageHeader
        eyebrow="Store"
        title="Website packages"
        description="Professional website development packages, with add-ons you can tailor to your project."
        actions={<CartSheet />}
      />
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading products…</p>}>
        <ProductsGrid />
      </Suspense>
    </main>
  );
}
