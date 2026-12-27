import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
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
}
