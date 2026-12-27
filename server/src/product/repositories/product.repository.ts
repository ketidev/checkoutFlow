import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AbstractRepository } from 'src/common/repositories/abstract.repository';
import { ProductDocument } from 'src/product/schemas/product-schema';

@Injectable()
export class ProductRepository extends AbstractRepository<ProductDocument> {
  protected readonly logger = new Logger(ProductRepository.name);

  constructor(
    @InjectModel(ProductDocument.name)
    ProductModel: Model<ProductDocument>,
  ) {
    super(ProductModel);
  }
}
