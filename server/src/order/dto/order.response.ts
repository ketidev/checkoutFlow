import { ApiProperty } from '@nestjs/swagger';

export class OrderResponseDto {
  @ApiProperty({
    example: '695000000000000000000010',
    description: 'Order ID',
  })
  id!: string;

  @ApiProperty({
    example: '695000000000000000000001',
    description: 'Product ID',
  })
  productId!: string;

  @ApiProperty({
    example: 1999.98,
    description: 'Order total',
  })
  total!: number;
}
