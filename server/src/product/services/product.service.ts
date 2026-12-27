import { Injectable, NotFoundException } from '@nestjs/common';
import { ApiResponseDto } from '../../common/dto/api-response.dto';

import { CreateProductDto } from '../dto/product.request';
import { ProductResponseDto } from '../dto/product.response';
import { ProductRepository } from '../repositories/product.repository';
import { ProductDocument } from '../schemas/product-schema';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async create(
    dto: CreateProductDto,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    const product: ProductDocument = await this.productRepository.create(dto);

    return {
      success: true,
      error: false,
      message: 'Product created successfully',
      data: this.toProductResponse(product),
    };
  }

  async findAll(): Promise<ApiResponseDto<ProductResponseDto[]>> {
    const products: ProductDocument[] = await this.productRepository.find();

    return {
      success: true,
      error: false,
      message: 'Products retrieved successfully',
      data: products.map((product) => this.toProductResponse(product)),
    };
  }

  async delete(id: string): Promise<ApiResponseDto<ProductResponseDto>> {
    const product: ProductDocument | null =
      await this.productRepository.findOneAndDelete({ _id: id });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return {
      success: true,
      error: false,
      message: 'Product deleted successfully',
      data: this.toProductResponse(product),
    };
  }

  private toProductResponse(product: ProductDocument): ProductResponseDto {
    return {
      id: product._id.toString(),
      title: product.title,
      description: product.description,
      category: product.category,
      price: product.price,
      stock: product.stock,
      thumbnail: product.thumbnail,
    };
  }
}
