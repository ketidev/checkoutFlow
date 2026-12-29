export interface OrderRequest {
  products: {
    productId: string;
    quantity: number;
  }[];
}
