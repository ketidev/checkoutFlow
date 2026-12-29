import { CartProduct } from "@/features/cart/types/response";
import { Product } from "@/features/products/types/response";

export interface CartState {
  items: CartProduct[];

  addToCart: (product: Product) => boolean;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}
