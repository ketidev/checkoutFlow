
"use client";

import { useState } from "react";

import { cartColumns } from "@/features/cart/components/cart-columns";
import { CART_MESSAGES } from "@/features/cart/constants/cart.messages";
import useCartStore from "@/features/cart/store/cart.store";
import { CartProduct } from "@/features/cart/types/response";
import ordersFacade from "@/features/orders/facade/order.facade";
import { OrderRequest } from "@/features/orders/types/request";
import GenericTable from "@/shared/components/table/GenericTable";
import DeleteDialog from "@/shared/components/ui/DeleteDialog";
import { useNotification } from "@/shared/providers/NotificationProvider";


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

  const { notify } = useNotification();

  const handleOrder = async (data: CartProduct[]): Promise<void> => {
    const payload: OrderRequest = {
      products: data.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await ordersFacade.createOrder(payload);

      if (!response.success) {
        notify(response.message, "error");
        return;
      }

      notify(CART_MESSAGES.ordered, "success");
      clearCart();
      clearCart();
    } catch {
      notify(CART_MESSAGES.orderFailed, "error");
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
        <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-red-500 transition-colors hover:text-red-700"
          >
            Clear cart
          </button>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="text-lg font-semibold text-gray-900">
              Total: {total.toFixed(2)} $
            </p>

            <button
              type="button"
              onClick={() => handleOrder(items)}
              className="flex h-11 min-w-32 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md active:scale-[0.98]"
            >
              Order
            </button>
          </div>
        </div>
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
