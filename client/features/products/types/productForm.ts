export interface CreateProductFormValues {
  title: string;
  description: string;
  price: number;
  stock: number;
  thumbnail: File | null;
}
