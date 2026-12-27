import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';

import { CreateOrderRequestDto } from '../dto/order.request';
import { OrderResponseDto } from '../dto/order.response';
import { OrderRepository } from '../repositories/order.repository';
import { OrderDocument } from '../schemas/order.schema';

@Injectable()
export class OrderService {
  constructor(private readonly orderRepository: OrderRepository) {}

  async create(dto: CreateOrderRequestDto): Promise<OrderResponseDto> {
    const order = await this.orderRepository.create({
      productId: new Types.ObjectId(dto.productId),
      total: dto.total,
    } as Omit<OrderDocument, '_id'>);

    return {
      id: order._id.toString(),
      productId: order.productId.toString(),
      total: order.total,
    };
  }
}
