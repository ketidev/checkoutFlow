"use client";

import GenericTable from "@/shared/components/table/GenericTable";
import useCartStore from "../store/cart.store";
import { cartColumns } from "./cart-columns";

export default function CartProducts() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = items.reduce((sum, item) => sum + item.subTotal, 0);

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
              onRemove: removeFromCart,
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
    </div>
  );
}