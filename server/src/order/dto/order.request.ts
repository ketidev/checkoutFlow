import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class CreateOrderRequestDto {
  @ApiProperty({
    example: '695000000000000000000001',
    description: 'Product ID',
  })
  @IsMongoId()
  @IsNotEmpty()
  productId!: string;

  @ApiProperty({
    example: 1999.98,
    description: 'Order total',
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  total!: number;
}
