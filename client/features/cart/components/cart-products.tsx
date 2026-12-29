"use client";

import { useState } from "react";

import GenericTable from "@/shared/components/table/GenericTable";
import DeleteDialog from "@/shared/components/ui/DeleteDialog";
import useCartStore from "../store/cart.store";
import { cartColumns } from "./cart-columns";

export default function CartProducts() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<(typeof items)[number] | null>(null);

  const total = items.reduce((sum, item) => sum + item.subTotal, 0);

  const handleDeleteClick = (product: (typeof items)[number]) => {
    setSelectedProduct(product);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteDialogClose = () => {
    setIsDeleteDialogOpen(false);
    setSelectedProduct(null);
  };

  const handleDeleteConfirm = () => {
    if (!selectedProduct) return;

    removeFromCart(selectedProduct.id);
    handleDeleteDialogClose();
  };

  return (
    <div className="mt-6 space-y-6">
      {items.length === 0 ? (
        <p className="text-center text-gray-500">
          Your cart is empty.
        </p>
      ) : (
        <>
          <GenericTable
            columns={cartColumns({
              onUpdateQuantity: updateQuantity,
              onRemove: handleDeleteClick,
            })}
            data={items}
          />

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={clearCart}
              className="text-red-600 hover:text-red-800"
            >
              Clear cart
            </button>

            <p className="text-lg font-semibold">
              Total: {total.toFixed(2)} ₾
            </p>
          </div>
        </>
      )}

      <DeleteDialog
        isOpen={isDeleteDialogOpen}
        onClose={handleDeleteDialogClose}
        onConfirm={handleDeleteConfirm}
        itemName={selectedProduct?.title}
        isDeleting={false}
      />
    </div>
  );
}