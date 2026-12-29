import orderService from "@/features/orders/services/order.service";
import { OrderRequest } from "@/features/orders/types/request";
import {
  Order,
  OrderListResponse,
  OrderResponse,
} from "@/features/orders/types/response";
import { createErrorResponse } from "@/shared/utils/createErrorResponse";

const ordersFacade = {
  async createOrder(payload: OrderRequest): Promise<OrderResponse> {
    try {
      return await orderService.create(payload);
    } catch (error) {
      return createErrorResponse<Order>(error);
    }
  },

  async getOrders(): Promise<OrderListResponse> {
    try {
      return await orderService.getAll();
    } catch (error) {
      return createErrorResponse(error);
    }
  },
};

export default ordersFacade;
