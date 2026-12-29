import { Product } from "@/features/products/types/response";
import type { TableColumn } from "@/shared/types/table.types";

export const productColumns: TableColumn<Product>[] = [
  {
    key: "image",
    label: "Image",
    render: (value) => {
      const image = value as Product["image"];

      return (
        <img
          src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${image.path}`}
          alt={image.originalName}
          className="h-12 w-12 rounded-md object-cover"
        />
      );
    },
  },
  {
    key: "title",
    label: "Title",
    className: "font-medium text-gray-900",
  },
  {
    key: "description",
    label: "Description",
  },
  {
    key: "price",
    label: "Price",
    render: (value) => `$${Number(value).toFixed(2)}`,
  },
  {
    key: "stock",
    label: "Stock",
    render: (value) => (
      <span
        className={`font-medium ${
          Number(value) > 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {value}
      </span>
    ),
  },
];