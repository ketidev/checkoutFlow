import { AppException } from '@common/errors/app.exception';
import { ErrorCode } from '@common/errors/error_codes';
import { Injectable } from '@nestjs/common';
import { UPLOAD_PATHS } from '@product/constants/upload.constants';
import { CreateProductDto } from '@product/dto/product.request';
import { ProductResponseDto } from '@product/dto/product.response';
import { ProductRepository } from '@product/repositories/product.repository';
import { ProductDocument } from '@product/schemas/product-schema';
import { unlink } from 'fs/promises';
import { join } from 'path';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async create(
    dto: CreateProductDto,
    file: Express.Multer.File,
  ): Promise<ProductResponseDto> {
    try {
      const product = await this.productRepository.create({
        ...dto,
        image: {
          filename: file.filename,
          originalName: file.originalname,
          path: `/${UPLOAD_PATHS.PRODUCTS}/${file.filename}`,
        },
      });
      return this.toProductResponse(product);
    } catch (error) {
      await unlink(file.path).catch(() => undefined);
      throw error;
    }
  }

  async findAll(): Promise<ProductResponseDto[]> {
    const products: ProductDocument[] = await this.productRepository.find();

    return products.map((product) => this.toProductResponse(product));
  }

  async delete(id: string): Promise<ProductResponseDto> {
    const product = await this.productRepository.findOne({ _id: id });

    if (!product) {
      throw new AppException(ErrorCode.NOT_FOUND, {
        resource: 'Product',
      });
    }

    await this.deleteImage(product.image.path);

    await this.productRepository.findOneAndDelete({ _id: id });

    return this.toProductResponse(product);
  }

  private async deleteImage(path: string): Promise<void> {
    const imagePath = join(process.cwd(), path.replace(/^[/\\]+/, ''));

    try {
      await unlink(imagePath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
    }
  }

  private toProductResponse(product: ProductDocument): ProductResponseDto {
    return {
      id: product._id.toString(),
      title: product.title,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: product.image,
    };
  }
}
