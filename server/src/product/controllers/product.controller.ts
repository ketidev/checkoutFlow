import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ApiResponseDto } from 'src/common/dto/api-response.dto';
import { CreateProductDto } from '../dto/product.request';
import { ProductResponseDto } from '../dto/product.response';
import { ProductService } from '../services/product.service';

@Controller('products')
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

  @Get()
  @ApiOkResponse({ type: ApiResponseDto })
  findAll(): Promise<ApiResponseDto<ProductResponseDto[]>> {
    return this.productService.findAll();
  }

  @Delete(':id')
  @ApiOkResponse({ type: ProductResponseDto })
  delete(@Param('id') id: string) {
    return this.productService.delete(id);
  }
}
