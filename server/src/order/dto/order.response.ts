import { ApiProperty } from '@nestjs/swagger';
import { ProductResponseDto } from 'src/product/dto/product.response';
import { OrderStatus } from '../enums/order.enum';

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
  status!: OrderStatus;
}
