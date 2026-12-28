import { ResponseMessage } from '@common/constants/response-message';
import { ApiResponseDto } from '@common/dto/api-response.dto';
import { ResponseFactory } from '@common/factories/response.factory';
import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiOkResponse,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import { CreateProductDto } from '@product/dto/product.request';
import { ProductResponseDto } from '@product/dto/product.response';
import { ProductService } from '@product/services/product.service';

@Controller('products')
@ApiTags('product')
@ApiExtraModels(ApiResponseDto, ProductResponseDto)
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post('create')
  @ApiBody({ type: CreateProductDto })
  @ApiCreatedResponse({
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiResponseDto) },
        {
          properties: {
            data: { $ref: getSchemaPath(ProductResponseDto) },
          },
        },
      ],
    },
  })
  async create(
    @Body() dto: CreateProductDto,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    const product = await this.productService.create(dto);

    return ResponseFactory.success(
      ResponseMessage.CREATED,
      this.constructor.name,
      product,
    );
  }

  @Get()
  @ApiOkResponse({
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiResponseDto) },
        {
          properties: {
            data: {
              type: 'array',
              items: { $ref: getSchemaPath(ProductResponseDto) },
            },
          },
        },
      ],
    },
  })
  async findAll(): Promise<ApiResponseDto<ProductResponseDto[]>> {
    const products = await this.productService.findAll();

    return ResponseFactory.success(
      ResponseMessage.LIST_RETRIEVED,
      this.constructor.name,
      products,
    );
  }

  @Delete(':id')
  @ApiOkResponse({
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiResponseDto) },
        {
          properties: {
            data: { $ref: getSchemaPath(ProductResponseDto) },
          },
        },
      ],
    },
  })
  async delete(
    @Param('id') id: string,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    const product = await this.productService.delete(id);

    return ResponseFactory.success(
      ResponseMessage.DELETED,
      this.constructor.name,
      product,
    );
  }
}
