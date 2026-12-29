import productService from "@/features/products/services/product.service";
import { ProductRequest } from "@/features/products/types/request";
import type {
  Product,
  ProductDeleteResponse,
  ProductListResponse,
  ProductResponse,
} from "@/features/products/types/response";
import { createErrorResponse } from "@/shared/utils/createErrorResponse";

const productsFacade = {
  async createProduct(payload: ProductRequest): Promise<ProductResponse> {
    try {
      return await productService.create(payload);
    } catch (error) {
      return createErrorResponse<Product>(error);
    }
  },

  async getProducts(): Promise<ProductListResponse> {
    try {
      return await productService.getAll();
    } catch (error) {
      return createErrorResponse(error);
    }
  },

  deleteProduct(id: string): Promise<ProductDeleteResponse> {
    return productService.delete(id);
  },
};

export default productsFacade;
