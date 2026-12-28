import productService from "@/features/products/services/product.service";
import { createErrorResponse } from "@/shared/utils/createErrorResponse";
import type { ProductListResponse } from "../types/response";

const productsFacade = {
  async getProducts(): Promise<ProductListResponse> {
    try {
      return await productService.getAll();
    } catch (error) {
      return createErrorResponse(error);
    }
  },
};

export default productsFacade;
