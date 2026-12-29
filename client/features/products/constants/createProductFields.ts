import { CreateProductFormValues } from "@/features/products/types/productForm";
import { DynamicInputProps } from "@/shared/types/form/dynamic-input";

export const createProductFields: DynamicInputProps[] = [
  {
    mode: "form",
    name: "title",
    label: "Title",
    placeholder: "Enter product title",
    required: true,
  },
  {
    mode: "form",
    name: "description",
    label: "Description",
    placeholder: "Enter product description",
    required: true,
  },
  {
    mode: "form",
    name: "price",
    type: "number",
    label: "Price",
    placeholder: "Enter price",
    required: true,
  },
  {
    mode: "form",
    name: "stock",
    type: "number",
    label: "Stock",
    placeholder: "Enter stock quantity",
    required: true,
  },
  {
    mode: "form",
    name: "thumbnail",
    label: "Thumbnail URL",
    placeholder: "Enter thumbnail URL",
    required: true,
  },
];
export const defaultValues: CreateProductFormValues = {
  title: "",
  description: "",
  price: 0,
  stock: 0,
  thumbnail: "",
};
