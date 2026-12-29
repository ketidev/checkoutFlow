
"use client";

import { useState } from "react";

import useCartStore from "@/features/cart/store/cart.store";
import { productColumns } from "@/features/products/components/product-columns";
import { PRODUCT_MESSAGES } from "@/features/products/constants/product.message";
import productsFacade from "@/features/products/facade/product.facade";
import useProducts from "@/features/products/hooks/useProduct";
import type { Product } from "@/features/products/types/response";
import GenericTable from "@/shared/components/table/GenericTable";
import DeleteDialog from "@/shared/components/ui/DeleteDialog";
import { useNotification } from "@/shared/providers/NotificationProvider";

export default function ProductList() {
  const { products, error, refetch } = useProducts();
  const { notify } = useNotification();

  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleAddToCart = (product: Product) => {
    if (!addToCart(product)) {
      notify(
        product.stock <= 0
          ? PRODUCT_MESSAGES.outOfStock
          : PRODUCT_MESSAGES.alreadyInCart,
        "error",
      );
      return;
    }

    notify(PRODUCT_MESSAGES.added, "success");
  };

  const handleDeleteClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteDialogClose = () => {
    if (isDeleting) return;

    setIsDeleteDialogOpen(false);
    setSelectedProduct(null);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedProduct) return;

    setIsDeleting(true);

    try {
      await productsFacade.deleteProduct(selectedProduct.id);
      removeFromCart(selectedProduct.id);
      await refetch();

      setIsDeleteDialogOpen(false);
      setSelectedProduct(null);

      notify(PRODUCT_MESSAGES.deleted, "success");
    } catch {
      notify(PRODUCT_MESSAGES.deleteFailed, "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mt-6">
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <GenericTable<Product>
        columns={productColumns}
        data={products.data ?? []}
        onDelete={handleDeleteClick}
        onCart={handleAddToCart}
      />

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={handleDeleteDialogClose}
        onConfirm={handleDeleteConfirm}
        itemName={selectedProduct?.title}
        isDeleting={isDeleting}
      />
    </div>
  );
}
