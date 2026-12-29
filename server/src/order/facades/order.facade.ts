import { Injectable } from '@nestjs/common';
import { CreateOrderRequestDto } from '@order/dto/order.request';
import { OrderResponseDto } from '@order/dto/order.response';
import { OrderService } from '@order/services/order.service';

@Injectable()
export class OrderFacade {
  constructor(private readonly orderService: OrderService) {}

  async create(dto: CreateOrderRequestDto): Promise<OrderResponseDto> {
    return this.orderService.create(dto);
  }

  async findAll(): Promise<OrderResponseDto[]> {
    return this.orderService.findAll();
  }
}
