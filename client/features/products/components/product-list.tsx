"use client";

import { useState } from "react";

import { productColumns } from "@/features/products/components/product-columns";
import productsFacade from "@/features/products/facade/product.facade";
import useProducts from "@/features/products/hooks/useProduct";
import { Product } from "@/features/products/types/response";
import GenericTable from "@/shared/components/table/GenericTable";
import DeleteDialog from "@/shared/components/ui/DeleteDialog";
import { useNotification } from "@/shared/providers/NotificationProvider";

export default function ProductList() {
  const { products, error, refetch } = useProducts();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteDialogClose = () => {
    if (isDeleting) return;

    setIsDeleteDialogOpen(false);
    setSelectedProduct(null);
  };

  const { notify } = useNotification();

  const handleAddToCart = (product: Product) => {
  console.log("Add to cart:", product);
};
  const handleDeleteConfirm = async () => {
    if (!selectedProduct) return;

    try {
      setIsDeleting(true);

      await productsFacade.deleteProduct(selectedProduct.id);
      await refetch();

      setIsDeleteDialogOpen(false);
      setSelectedProduct(null);

      notify("Product deleted successfully!", "success");
    } catch {
      notify("Failed to delete product.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mt-6">
      {error && (
        <p className="mb-4 text-sm text-red-600">{error}</p>
      )}

      <GenericTable<Product>
        columns={productColumns(handleAddToCart)}
        data={products.data}
        onDelete={handleDeleteClick}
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