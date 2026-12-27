import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { ClientSession, Connection, Types } from 'mongoose';

import { ProductRepository } from 'src/product/repositories/product.repository';
import errorMessages from '../../common/errors/error_messages.json';
import { CreateOrderRequestDto } from '../dto/order.request';
import { OrderProductInput, OrdersResponseDto } from '../dto/order.response';
import { OrderRepository } from '../repositories/order.repository';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
    @InjectConnection()
    private readonly connection: Connection,
  ) {}

  async create(dto: CreateOrderRequestDto): Promise<OrdersResponseDto> {
    const session = await this.connection.startSession();

    try {
      let response!: OrdersResponseDto;

      await session.withTransaction(async () => {
        const products = await this.prepareOrderProducts(dto);

        await this.decreaseProductsStock(products, session);

        const total = this.calculateTotal(products);

        const order = await this.orderRepository.createAndPopulate(
          { products, total },
          session,
        );

        response = this.toOrderResponse(order);
      });

      return response;
    } finally {
      await session.endSession();
    }
  }

  private async prepareOrderProducts(dto: CreateOrderRequestDto) {
    const products: OrderProductInput[] = [];

    for (const item of dto.products) {
      const product = await this.productRepository.findOne({
        _id: new Types.ObjectId(item.productId),
      });

      if (!product || product.stock < item.quantity) {
        throw new BadRequestException(
          !product
            ? errorMessages.NOT_FOUND.message.replace('{resource}', 'Product')
            : errorMessages.INSUFFICIENT_STOCK.message,
        );
      }
      products.push({
        productId: product._id,
        quantity: item.quantity,
        subTotal: product.price * item.quantity,
      });
    }

    return products;
  }

  private async decreaseProductsStock(
    products: Awaited<ReturnType<OrderService['prepareOrderProducts']>>,
    session: ClientSession,
  ): Promise<void> {
    for (const item of products) {
      await this.productRepository.decreaseStock(
        item.productId,
        item.quantity,
        session,
      );
    }
  }

  private calculateTotal(
    products: Awaited<ReturnType<OrderService['prepareOrderProducts']>>,
  ): number {
    return products.reduce((sum, product) => sum + product.subTotal, 0);
  }

  private toOrderResponse(
    order: Awaited<ReturnType<OrderRepository['createAndPopulate']>>,
  ): OrdersResponseDto {
    return {
      id: order._id.toString(),
      products: order.products.map((item) => ({
        id: item.productId._id.toString(),
        title: item.productId.title,
        description: item.productId.description,
        category: item.productId.category,
        price: item.productId.price,
        stock: item.productId.stock,
        thumbnail: item.productId.thumbnail,
        quantity: item.quantity,
        subTotal: item.subTotal,
      })),
      total: order.total,
      status: order.status,
    };
  }
}
