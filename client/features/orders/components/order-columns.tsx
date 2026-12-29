import type { Order } from "@/features/orders/types/response";
import type { TableColumn } from "@/shared/types/table.types";

const statusStyles: Record<Order["status"], string> = {
  pending: "bg-green-50 text-green-600",
};

const statusLabels: Record<Order["status"], string> = {
  pending: "Pending",
};

export const orderColumns: TableColumn<Order>[] = [
  {
    key: "id",
    label: "Order ID",
    className: "font-medium text-gray-900",
  },
  // {
  //   key: "createdAt",
  //   label: "Order Date",
  //   render: (value) =>
  //     value ? new Date(String(value)).toLocaleString() : "—",
  // },
  {
    key: "total",
    label: "Total",
    className: "font-semibold text-gray-900",
    render: (value) => `${Number(value).toFixed(2)} ₾`,
  },
  {
    key: "status",
    label: "Status",
    render: (value) => {
      const status = String(value) as Order["status"];

      return (
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
          {statusLabels[status]}
        </span>
      );
    },
  },
];