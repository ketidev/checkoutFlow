"use client";

import OrderList from "@/features/orders/components/order-list";
import OrderListHeader from "@/features/orders/components/order-list-header/OrderListHeader";

export default function OrdersPage() {

  return (
    <section className="w-full">
      <OrderListHeader />
      <OrderList />
    </section>
  );
}
