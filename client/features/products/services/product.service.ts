import { ProductRequest } from "@/features/products/types/request";
import {
  ProductDeleteResponse,
  ProductListResponse,
  ProductResponse,
} from "@/features/products/types/response";
import API_ENDPOINTS from "@/shared/config/endpoints";

import { ApiService } from "@/shared/services/api.service";

class ProductService {
  private readonly api = new ApiService();

  getAll(): Promise<ProductListResponse> {
    return this.api.get<ProductListResponse>(API_ENDPOINTS.products.root, {
      showGlobalLoading: true,
    });
  }

  create(payload: ProductRequest): Promise<ProductResponse> {
    return this.api.post<ProductResponse>(
      API_ENDPOINTS.products.create,
      payload,
      {
        showGlobalLoading: false,
      },
    );
  }

  delete(id: string): Promise<ProductDeleteResponse> {
    return this.api.delete<ProductDeleteResponse>(
      API_ENDPOINTS.products.byId(id),
      {
        showGlobalLoading: false,
      },
    );
  }
}

const productService = new ProductService();

export default productService;
