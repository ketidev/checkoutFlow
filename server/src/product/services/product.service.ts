import { Injectable } from '@nestjs/common';

import { AppException } from 'src/common/errors/app.exception';
import { ErrorCode } from 'src/common/errors/error_codes';
import { CreateProductDto } from '../dto/product.request';
import { ProductResponseDto } from '../dto/product.response';
import { ProductRepository } from '../repositories/product.repository';
import { ProductDocument } from '../schemas/product-schema';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async create(dto: CreateProductDto): Promise<ProductResponseDto> {
    const product = await this.productRepository.create(dto);

    return this.toProductResponse(product);
  }

  async findAll(): Promise<ProductResponseDto[]> {
    const products: ProductDocument[] = await this.productRepository.find();

    return products.map((product) => this.toProductResponse(product));
  }

  async delete(id: string): Promise<ProductResponseDto> {
    const product: ProductDocument | null =
      await this.productRepository.findOneAndDelete({ _id: id });

    if (!product) {
      throw new AppException(ErrorCode.NOT_FOUND, {
        resource: 'Product',
      });
    }

    return this.toProductResponse(product);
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
