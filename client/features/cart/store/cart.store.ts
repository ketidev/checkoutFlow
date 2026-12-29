import type { CartState } from "@/features/cart/types/cart.state";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product) => {
        const existingProduct = get().items.find(
          (item) => item.id === product.id,
        );

        if (product.stock <= 0) return false;

        if (existingProduct) {
          if (existingProduct.quantity >= product.stock) {
            return false;
          }

          set((state) => ({
            items: state.items.map((item) =>
              item.id === product.id
                ? {
                    ...item,
                    quantity: item.quantity + 1,
                    subTotal: (item.quantity + 1) * item.price,
                  }
                : item,
            ),
          }));

          return true;
        }

        set((state) => ({
          items: [
            ...state.items,
            {
              ...product,
              quantity: 1,
              subTotal: product.price,
            },
          ],
        }));

        return true;
      },

      removeFromCart: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) => {
            if (item.id !== productId) return item;

            const nextQuantity = Math.max(1, Math.min(quantity, item.stock));

            return {
              ...item,
              quantity: nextQuantity,
              subTotal: nextQuantity * item.price,
            };
          }),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "checkout-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useCartStore;
