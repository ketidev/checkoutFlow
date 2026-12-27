import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ description: 'Product title', example: 'iPhone 15 Pro' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({
    description: 'Product description',
    example: 'Apple smartphone',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ description: 'Product category', example: 'smartphones' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ description: 'Product price', example: 999.99, minimum: 0 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  price!: number;

  @ApiProperty({ description: 'Available stock', example: 10, minimum: 0 })
  @IsInt()
  @Min(0)
  stock!: number;

  @ApiProperty({
    description: 'Product thumbnail URL',
    example: 'https://example.com/product.jpg',
  })
  @IsString()
  @IsNotEmpty()
  thumbnail!: string;
}
