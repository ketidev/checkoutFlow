import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection, Types } from 'mongoose';

import { ProductRepository } from 'src/product/repositories/product.repository';
import { CreateOrderRequestDto } from '../dto/order.request';
import { OrdersResponseDto } from '../dto/order.response';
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
      let response: OrdersResponseDto;

      await session.withTransaction(async () => {
        const products = await Promise.all(
          dto.products.map(async (item) => {
            const product = await this.productRepository.findOne({
              _id: new Types.ObjectId(item.productId),
            });

            if (product.stock < item.quantity) {
              throw new BadRequestException(
                `Insufficient stock for product: ${product.title}`,
              );
            }

            return {
              productId: product._id,
              quantity: item.quantity,
              subTotal: product.price * item.quantity,
            };
          }),
        );

        const total = products.reduce(
          (sum, product) => sum + product.subTotal,
          0,
        );

        const order = await this.orderRepository.createAndPopulate(
          { products, total },
          session,
        );

        for (const item of products) {
          await this.productRepository.decreaseStock(
            item.productId,
            item.quantity,
            session,
          );
        }

        response = {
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
      });

      return response!;
    } finally {
      await session.endSession();
    }
  }
}
