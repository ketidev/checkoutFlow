import { AbstractRepository } from '@common/repositories/abstract.repository';
import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { PopulatedOrder } from '@order/dto/order.response';
import { OrderDocument } from '@order/schemas/order.schema';
import { ClientSession, Model } from 'mongoose';

@Injectable()
export class OrderRepository extends AbstractRepository<OrderDocument> {
  protected readonly logger = new Logger(OrderRepository.name);

  constructor(
    @InjectModel(OrderDocument.name)
    OrderModel: Model<OrderDocument>,
  ) {
    super(OrderModel);
  }

  async createAndPopulate(
    data: Omit<OrderDocument, '_id'>,
    session?: ClientSession,
  ): Promise<PopulatedOrder> {
    const order = await super.create(data, session);

    const populatedOrder = await this.model
      .findById(order._id)
      .populate<{ products: PopulatedOrder['products'] }>('products.productId')
      .session(session ?? null)
      .lean<PopulatedOrder>();

    if (!populatedOrder) {
      throw new Error('Created order could not be retrieved');
    }

    return populatedOrder;
  }

  async findAll(): Promise<PopulatedOrder[]> {
    return this.model
      .find()
      .populate<{ products: PopulatedOrder['products'] }>('products.productId')
      .lean<PopulatedOrder[]>();
  }
}
