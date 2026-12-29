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
    const formData = new FormData();

    formData.append("title", payload.title);
    formData.append("description", payload.description);
    formData.append("price", String(payload.price));
    formData.append("stock", String(payload.stock));

    if (payload.thumbnail) {
      formData.append("thumbnail", payload.thumbnail);
    }

    return this.api.post<ProductResponse>(
      API_ENDPOINTS.products.create,
      formData,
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
