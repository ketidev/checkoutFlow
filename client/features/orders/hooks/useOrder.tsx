"use client";

import orderFacade from "@/features/orders/facade/order.facade";
import { OrderListResponse } from "@/features/orders/types/response";
import { useCallback, useEffect, useState } from "react";

const INITIAL_ORDERS: OrderListResponse = {
  data: [],
  success: false,
  error: false,
  message: "",
};

export default function useOrders() {
  const [orders, setOrders] =
    useState<OrderListResponse>(INITIAL_ORDERS);

  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setError(null);

    try {
      const response = await orderFacade.getOrders();

      if (!response.success || response.error) {
        setError(response.message);
        return;
      }

      setOrders(response);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to retrieve orders.",
      );
    }
  }, []);

  useEffect(() => {
    void fetchOrders();
  }, [fetchOrders]);

  const refetch = fetchOrders;

  return {
    orders,
    error,
    refetch,
  };
}