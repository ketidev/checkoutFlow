import errorMessages from '@common/errors/error_messages.json';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import type { CreateOrderRequestDto } from '@order/dto/order.request';
import type {
  OrderProductInput,
  OrdersResponseDto,
} from '@order/dto/order.response';
import { OrderRepository } from '@order/repositories/order.repository';
import { ProductRepository } from '@product/repositories/product.repository';
import type { ClientSession, Connection } from 'mongoose';
import { Types } from 'mongoose';

@Injectable()
export class OrderCreateService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
    @InjectConnection()
    private readonly connection: Connection,
  ) {}

  async create(dto: CreateOrderRequestDto): Promise<OrdersResponseDto> {
    const session = await this.connection.startSession();

    try {
      return await session.withTransaction(async () => {
        const products = await this.prepareOrderProducts(dto, session);

        await this.decreaseProductsStock(products, session);

        const total = this.calculateTotal(products);

        const order = await this.orderRepository.createAndPopulate(
          { products, total },
          session,
        );

        return this.toOrderResponse(order);
      });
    } finally {
      await session.endSession();
    }
  }

  private async prepareOrderProducts(
    dto: CreateOrderRequestDto,
    session: ClientSession,
  ): Promise<OrderProductInput[]> {
    this.validateDuplicateProducts(dto);

    const products: OrderProductInput[] = [];

    for (const item of dto.products) {
      const product = await this.productRepository.findOne(
        { _id: new Types.ObjectId(item.productId) },
        session,
      );

      if (product.stock < item.quantity) {
        throw new BadRequestException(errorMessages.INSUFFICIENT_STOCK.message);
      }

      products.push({
        productId: product._id,
        quantity: item.quantity,
        subTotal: product.price * item.quantity,
      });
    }

    return products;
  }

  private validateDuplicateProducts(dto: CreateOrderRequestDto): void {
    const productIds = dto.products.map((item) => item.productId);

    if (new Set(productIds).size !== productIds.length) {
      throw new BadRequestException(errorMessages.DUPLICATE_PRODUCTS.message);
    }
  }

  private async decreaseProductsStock(
    products: OrderProductInput[],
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

  private calculateTotal(products: OrderProductInput[]): number {
    return products.reduce((total, item) => total + item.subTotal, 0);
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
