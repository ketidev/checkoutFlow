import type { CreateOrderFormValues } from "@/features/orders/types/orderForm";
import type { DynamicInputProps } from "@/shared/types/form/dynamic-input";

export const createOrderFields: DynamicInputProps[] = [
  {
    mode: "form",
    name: "productId",
    label: "ProductId",
    placeholder: "Enter product ID",
    required: true,
  },
  {
    mode: "form",
    name: "quantity",
    type: "number",
    label: "Quantity",
    placeholder: "Enter quantity",
    required: true,
  },
];

export const defaultValues: CreateOrderFormValues = {
  products: [
    {
      productId: "",
      quantity: 1,
    },
  ],
};
