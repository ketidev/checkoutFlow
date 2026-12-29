// export type OrderRequest = Omit<Order, "id" | "created_at" | "updated_at">;

export interface OrderRequest {
  products: {
    productId: string;
    quantity: number;
  }[];
}
