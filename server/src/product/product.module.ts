import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductController } from '@product/controllers/product.controller';
import { ProductRepository } from '@product/repositories/product.repository';
import {
  ProductDocument,
  ProductSchema,
} from '@product/schemas/product-schema';
import { ProductService } from '@product/services/product.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ProductDocument.name, schema: ProductSchema },
    ]),
  ],
  controllers: [ProductController],
  providers: [ProductService, ProductRepository],
  exports: [ProductRepository],
})
export class ProductModule {}
