import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from '@order/enums/order.enum';
import { OrderDocument } from '@order/schemas/order.schema';
import { ProductResponseDto } from '@product/dto/product.response';
import { ProductDocument } from '@product/schemas/product-schema';
import { Types } from 'mongoose';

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
