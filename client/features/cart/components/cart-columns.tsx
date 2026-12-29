import { CartProduct } from "@/features/cart/types/response";
import type { TableColumn } from "@/shared/types/table.types";
import { Minus, Plus, Trash2 } from "lucide-react";

interface CartColumnActions {
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: CartProduct) => void;
}

export const cartColumns = ({
  onUpdateQuantity,
  onRemove,
}: CartColumnActions): TableColumn<CartProduct>[] => [
  {
    key: "image",
    label: "Image",
    render: (value) => (
      <img
        src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${value.path}`}
        alt={value.originalName}
        className="h-12 w-12 rounded-md object-cover"
      />
    ),
  },
  {
    key: "title",
    label: "Product",
    className: "font-medium text-gray-900",
  },
  {
    key: "price",
    label: "Price",
    render: (value) => `${Number(value).toFixed(2)} ₾`,
  },
  {
    key: "quantity",
    label: "Quantity",
    render: (value, row) => (
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={value <= 1}
          onClick={() => onUpdateQuantity(row.id, value - 1)}
          className="rounded border p-1 disabled:opacity-40"
        >
          <Minus size={14} />
        </button>

        <span>{value}</span>

        <button
          type="button"
          disabled={value >= row.stock}
          onClick={() => onUpdateQuantity(row.id, value + 1)}
          className="rounded border p-1 disabled:opacity-40"
        >
          <Plus size={14} />
        </button>
      </div>
    ),
  },
  {
    key: "subTotal",
    label: "Subtotal",
    className: "font-semibold text-gray-900",
    render: (value) => `${Number(value).toFixed(2)} ₾`,
  },
  {
    key: "description",
    label: "Actions",
    render: (_, row) => (
      <button
        type="button"
        title="Remove from cart"
        onClick={() => onRemove(row)}
        className="text-red-600 hover:text-red-800"
      >
        <Trash2 size={18} />
      </button>
    ),
  },
];