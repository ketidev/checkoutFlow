import { CartProduct } from "@/features/cart/types/response";

export interface CartColumnActions {
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: CartProduct) => void;
}
