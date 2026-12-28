import { ApiProperty } from '@nestjs/swagger';
import { ProductResponseDto } from '@product/dto/product.response';

export class OrderedProductDto extends ProductResponseDto {
  @ApiProperty({ example: 1999.98 })
  subTotal?: number;

  @ApiProperty({ example: 2 })
  quantity?: number;
}
