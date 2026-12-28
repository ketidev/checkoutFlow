import type { TableColumn } from "@/shared/types/table.types";
import type { Product } from "../types/response";

export const productColumns: TableColumn<Product>[] = [
  {
    key: "thumbnail",
    label: "Image",
    render: (value) => (
      <img
        src={String(value)}
        alt="Product"
        className="h-12 w-12 rounded-md object-cover"
      />
    ),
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
    key: "category",
    label: "Category",
    className: "capitalize",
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