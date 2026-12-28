import productService from "@/features/products/services/product.service";
import { createErrorResponse } from "@/shared/utils/createErrorResponse";
import type {
  ProductDeleteResponse,
  ProductListResponse,
} from "../types/response";

const productsFacade = {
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
