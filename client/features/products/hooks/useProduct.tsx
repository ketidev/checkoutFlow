"use client";

import productsFacade from "@/features/products/services/product.facade";
import { ProductListResponse } from "@/features/products/types/response";
import { useCallback, useEffect, useState } from "react";

const INITIAL_PRODUCTS: ProductListResponse = {
  data: [],
  success: false,
  error: false,
  message: "",
};

export default function useProducts() {
  const [products, setProducts] =
    useState<ProductListResponse>(INITIAL_PRODUCTS);

  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setError(null);

    try {
      const response = await productsFacade.getProducts();

      if (!response.success || response.error) {
        setError(response.message);
        return;
      }

      setProducts(response);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to retrieve products.",
      );
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  const refetch = fetchProducts;

  return {
    products,
    error,
    refetch,
  };
}