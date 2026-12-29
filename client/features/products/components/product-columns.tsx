import { Product } from "@/features/products/types/response";
import type { TableColumn } from "@/shared/types/table.types";
import { ShoppingCart } from "lucide-react";

export const productColumns = (
  onAddToCart: (product: Product) => void,
): TableColumn<Product>[] => [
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
  {
    key: "cart",
    label: "Cart",
    render: (_, row) => (
      <button
        type="button"
        title="Add to cart"
        disabled={row.stock <= 0}
        onClick={() => onAddToCart(row)}
        className="text-blue-600 hover:text-blue-800 disabled:cursor-not-allowed disabled:text-gray-400"
      >
        <ShoppingCart size={20} />
      </button>
    ),
  },
];