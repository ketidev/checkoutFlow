import { ResponseMessage } from '@common/constants/response-message';
import { ApiResponseDto } from '@common/dto/api-response.dto';
import { ResponseFactory } from '@common/factories/response.factory';
import { uploadConfig } from '@config/multer.config';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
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
  @UseInterceptors(FileInterceptor('thumbnail', uploadConfig('products')))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'iPhone 15 Pro' },
        description: { type: 'string', example: 'Apple smartphone' },
        price: { type: 'number', example: 1200 },
        stock: { type: 'integer', example: 10 },
        thumbnail: { type: 'string', format: 'binary' },
      },
      required: ['title', 'description', 'price', 'stock', 'thumbnail'],
    },
  })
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
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    const product = await this.productService.create(dto, file);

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
