import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ClientSession, Model } from 'mongoose';

import { AbstractRepository } from 'src/common/repositories/abstract.repository';
import { OrderDocument } from '../schemas/order.schema';

@Injectable()
export class OrderRepository extends AbstractRepository<OrderDocument> {
  protected readonly logger = new Logger(OrderRepository.name);

  constructor(
    @InjectModel(OrderDocument.name)
    OrderModel: Model<OrderDocument>,
  ) {
    super(OrderModel);
  }

  async create(
    data: Partial<OrderDocument>,
    session?: ClientSession,
  ): Promise<any> {
    const order = await super.create(
      data as Omit<OrderDocument, '_id'>,
      session,
    );

    return this.model
      .findById(order._id)
      .populate('products.productId')
      .session(session ?? null)
      .lean();
  }
}
