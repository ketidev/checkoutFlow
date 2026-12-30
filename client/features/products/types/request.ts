import { Product } from "@/features/products/types/response";

export type ProductRequest = Omit<
  Product,
  "id" | "created_at" | "updated_at"
> & {
  thumbnail: File | null;
};
