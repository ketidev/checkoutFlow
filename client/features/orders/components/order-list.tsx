"use client";

import { orderColumns } from "@/features/orders/components/order-columns";
import useOrders from "@/features/orders/hooks/useOrder";
import { Order } from "@/features/orders/types/response";
import GenericTable from "@/shared/components/table/GenericTable";

export default function OrderList() {
  const { orders, error, refetch } = useOrders();

  return (
    <div className="mt-6">
      {error && (
        <p className="mb-4 text-sm text-red-600">{error}</p>
      )}

      <GenericTable<Order>
        columns={orderColumns}
        data={orders.data}
      />
    </div>
  );
}