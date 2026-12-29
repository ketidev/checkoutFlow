import type { CartState } from "@/features/cart/types/cart.state";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  canAddToCart,
  createCartItem,
  getNextQuantity,
  incrementCartItem,
} from "@/features/cart/utils/cart.helpers";

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product) => {
        const existingProduct = get().items.find(
          (item) => item.id === product.id,
        );

        if (!canAddToCart(existingProduct, product)) {
          return false;
        }

        if (existingProduct) {
          set((state) => ({
            items: state.items.map((item) =>
              item.id === product.id ? incrementCartItem(item) : item,
            ),
          }));
        } else {
          set((state) => ({
            items: [...state.items, createCartItem(product)],
          }));
        }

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

            const nextQuantity = getNextQuantity(quantity, item.stock);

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
