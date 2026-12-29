import productService from "@/features/products/services/product.service";
import { ProductRequest } from "@/features/products/types/request";
import { createErrorResponse } from "@/shared/utils/createErrorResponse";
import type {
  Product,
  ProductDeleteResponse,
  ProductListResponse,
  ProductResponse,
} from "../types/response";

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
