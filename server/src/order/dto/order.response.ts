import { ApiProperty } from '@nestjs/swagger';
import { Types } from 'mongoose';
import { ProductResponseDto } from 'src/product/dto/product.response';
import { ProductDocument } from 'src/product/schemas/product-schema';
import { OrderStatus } from '../enums/order.enum';
import { OrderDocument } from '../schemas/order.schema';

export class OrderedProductDto extends ProductResponseDto {
  @ApiProperty({ example: 2 })
  quantity!: number;

  @ApiProperty({ example: 1999.98 })
  subTotal!: number;
}

export class OrdersResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({ type: [OrderedProductDto] })
  products!: OrderedProductDto[];

  @ApiProperty({ example: 3799.96 })
  total!: number;

  @ApiProperty({
    enum: OrderStatus,
    example: OrderStatus.PENDING,
  })
  status?: OrderStatus;
}

export type PopulatedOrder = Omit<OrderDocument, 'products'> & {
  products: (Omit<OrderDocument['products'][number], 'productId'> & {
    productId: ProductDocument;
  })[];
};

export type OrderProductInput = {
  productId: Types.ObjectId;
  quantity: number;
  subTotal: number;
};
