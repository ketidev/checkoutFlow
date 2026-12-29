"use client";

import { useState } from "react";

import { CartProduct } from "@/features/cart/types/response";
import ordersFacade from "@/features/orders/facade/order.facade";
import { OrderRequest } from "@/features/orders/types/request";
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
  const [selectedProduct, setSelectedProduct] = useState<
    (typeof items)[number] | null
  >(null);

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

  const handleOrder = async (data: CartProduct[]): Promise<void> => {
    const payload: OrderRequest = {
      products: data.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await ordersFacade.createOrder(payload);

      console.log("order", response);
    } catch (error) {
      console.error("Failed to create order:", error);
    }
  };

  return (
    <div className="mt-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">
        Shopping Cart
      </h1>

      <GenericTable
        columns={cartColumns({
          onUpdateQuantity: updateQuantity,
          onRemove: handleDeleteClick,
        })}
        data={items}
      />

      {items.length > 0 && (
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
        
      )}

      <button
        type="button"
        disabled={!items.length}
        onClick={() => handleOrder(items)}
        className="h-11 rounded-xl bg-blue-600 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Order
      </button>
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