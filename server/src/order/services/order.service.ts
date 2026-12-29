import { Injectable } from '@nestjs/common';
import type { CreateOrderRequestDto } from '@order/dto/order.request';
import type { OrdersResponseDto } from '@order/dto/order.response';
import { OrderCreateService } from '@order/services/order-create.service';

@Injectable()
export class OrderService {
  constructor(private readonly orderCreateService: OrderCreateService) {}

  async create(dto: CreateOrderRequestDto): Promise<OrdersResponseDto> {
    return this.orderCreateService.create(dto);
  }
}
