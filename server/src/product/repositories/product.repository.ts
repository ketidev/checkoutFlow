import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model, Types } from 'mongoose';

import { AbstractRepository } from 'src/common/repositories/abstract.repository';
import { ProductDocument } from 'src/product/schemas/product-schema';
import errorMessages from '../../common/errors/error_messages.json';

@Injectable()
export class ProductRepository extends AbstractRepository<ProductDocument> {
  protected readonly logger = new Logger(ProductRepository.name);

  constructor(
    @InjectModel(ProductDocument.name)
    ProductModel: Model<ProductDocument>,
  ) {
    super(ProductModel);
  }

  async decreaseStock(
    productId: Types.ObjectId,
    quantity: number,
    session: ClientSession,
  ): Promise<void> {
    const product = await this.model.findOneAndUpdate(
      {
        _id: productId,
        stock: { $gte: quantity },
      },
      {
        $inc: { stock: -quantity },
      },
      {
        new: true,
        session,
      },
    );

    if (!product) {
      throw new BadRequestException(errorMessages.INSUFFICIENT_STOCK.message);
    }
  }
}
