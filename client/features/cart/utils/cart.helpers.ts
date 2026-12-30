import type { CartState } from "@/features/cart/types/cart.state";

type CartProduct = Parameters<CartState["addToCart"]>[0];
type CartItem = CartState["items"][number];

export const createCartItem = (product: CartProduct): CartItem => ({
  ...product,
  quantity: 1,
  subTotal: product.price,
});

export const getNextQuantity = (quantity: number, stock: number): number =>
  Math.max(1, Math.min(quantity, stock));

export const canAddToCart = (
  existingProduct: CartItem | undefined,
  product: CartProduct,
): boolean => {
  if (product.stock <= 0) return false;

  return !existingProduct || existingProduct.quantity < product.stock;
};

export const incrementCartItem = (item: CartItem): CartItem => {
  const quantity = item.quantity + 1;

  return {
    ...item,
    quantity,
    subTotal: quantity * item.price,
  };
};
