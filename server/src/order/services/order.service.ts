import { Injectable } from '@nestjs/common';
import type { CreateOrderRequestDto } from '@order/dto/order.request';
import type {
  OrderResponseDto,
  PopulatedOrder,
} from '@order/dto/order.response';
import { OrderRepository } from '@order/repositories/order.repository';
import { OrderCreateService } from '@order/services/order-create.service';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderCreateService: OrderCreateService,
    private readonly orderRepository: OrderRepository,
  ) {}

  async create(dto: CreateOrderRequestDto): Promise<OrderResponseDto> {
    return this.orderCreateService.create(dto);
  }

  async findAll(): Promise<OrderResponseDto[]> {
    const orders: PopulatedOrder[] = await this.orderRepository.findAll();

    console.log(JSON.stringify(orders, null, 2), 'order list');

    return orders.map((order) => this.toOrderResponse(order));
  }

  toOrderResponse(order: any): OrderResponseDto {
    return {
      id: order._id.toString(),
      products: order.products.map((item) => ({
        id: item.productId._id.toString(),
        title: item.productId.title,
        description: item.productId.description,
        price: item.productId.price,
        stock: item.productId.stock,
        image: item.productId.image,
        quantity: item.quantity,
        subTotal: item.subTotal,
      })),
      total: order.total,
      status: order.status,
    };
  }
}
