import { Injectable } from '@nestjs/common';
import { CreateProductDto } from '@product/dto/product.request';
import { ProductResponseDto } from '@product/dto/product.response';
import { ProductService } from '@product/services/product.service';

@Injectable()
export class ProductFacade {
  constructor(private readonly productService: ProductService) {}

  async create(
    dto: CreateProductDto,
    file: Express.Multer.File,
  ): Promise<ProductResponseDto> {
    return this.productService.create(dto, file);
  }

  async findAll(): Promise<ProductResponseDto[]> {
    return this.productService.findAll();
  }

  async delete(id: string): Promise<ProductResponseDto> {
    return this.productService.delete(id);
  }
}
