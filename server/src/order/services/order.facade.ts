import { Injectable } from '@nestjs/common';

import { CreateOrderRequestDto } from '../dto/order.request';
import { OrdersResponseDto } from '../dto/order.response';
import { OrderService } from '../services/order.service';

@Injectable()
export class OrderFacade {
  constructor(private readonly orderService: OrderService) {}

  async create(dto: CreateOrderRequestDto): Promise<OrdersResponseDto> {
    return this.orderService.create(dto);
  }
}
