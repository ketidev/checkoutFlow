import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { ApiResponseDto } from 'src/common/dto/api-response.dto';
import { CreateProductDto } from '../dto/product.request';
import { ProductResponseDto } from '../dto/product.response';
import { ProductService } from '../services/product.service';

@Controller('product')
@ApiTags('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post('create')
  @ApiBody({ type: CreateProductDto })
  @ApiCreatedResponse({ type: ProductResponseDto })
  create(
    @Body() dto: CreateProductDto,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    return this.productService.create(dto);
  }
}
