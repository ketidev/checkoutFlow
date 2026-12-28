import errorMessages from '@common/errors/error_messages.json';
import { AbstractRepository } from '@common/repositories/abstract.repository';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ProductDocument } from '@product/schemas/product-schema';
import { ClientSession, Model, Types } from 'mongoose';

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
      throw new NotFoundException(
        errorMessages.NOT_FOUND.message.replace('{resource}', 'Product'),
      );
    }
  }
}
