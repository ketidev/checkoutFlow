"use client";

import ProductList from "@/features/products/components/product-list";
import ProductListHeader from "@/features/products/components/product-list-header/ProductListHeader";

export default function ProductsPage() {

  return (
    <section className="w-full">
      <ProductListHeader />
      <ProductList />
    </section>
  );
}
