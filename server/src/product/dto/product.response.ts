import { ApiProperty } from '@nestjs/swagger';
import { Image } from '@product/schemas/product-schema';

export class ProductResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  title!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  price!: number;

  @ApiProperty()
  stock!: number;

  @ApiProperty()
  image!: Image;
}
