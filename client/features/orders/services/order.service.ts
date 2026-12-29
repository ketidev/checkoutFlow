import { OrderRequest } from "@/features/orders/types/request";
import {
  OrderListResponse,
  OrderResponse,
} from "@/features/orders/types/response";
import API_ENDPOINTS from "@/shared/config/endpoints";

import { ApiService } from "@/shared/services/api.service";

class OrderService {
  private readonly api = new ApiService();

  getAll(): Promise<OrderListResponse> {
    return this.api.get<OrderListResponse>(API_ENDPOINTS.orders.root, {
      showGlobalLoading: true,
    });
  }

  create(payload: OrderRequest): Promise<OrderResponse> {
    return this.api.post<OrderResponse>(API_ENDPOINTS.orders.create, payload, {
      showGlobalLoading: false,
    });
  }
}

const orderService = new OrderService();

export default orderService;
