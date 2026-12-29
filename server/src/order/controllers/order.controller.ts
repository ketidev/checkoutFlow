import { ResponseMessage } from '@common/constants/response-message';
import { ApiResponseDto } from '@common/dto/api-response.dto';
import { ResponseFactory } from '@common/factories/response.factory';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import { CreateOrderRequestDto } from '@order/dto/order.request';
import { OrderResponseDto } from '@order/dto/order.response';
import { OrderFacade } from '@order/facades/order.facade';

@ApiTags('Orders')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderFacade: OrderFacade) {}

  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create order' })
  @ApiBody({ type: CreateOrderRequestDto })
  @ApiCreatedResponse({
    description: 'Order created successfully',
    type: OrderResponseDto,
  })
  async create(
    @Body() dto: CreateOrderRequestDto,
  ): Promise<ApiResponseDto<OrderResponseDto>> {
    const order = await this.orderFacade.create(dto);

    return ResponseFactory.success(
      ResponseMessage.CREATED,
      OrderController.name,
      order,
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
              items: { $ref: getSchemaPath(OrderResponseDto) },
            },
          },
        },
      ],
    },
  })
  async findAll(): Promise<ApiResponseDto<OrderResponseDto[]>> {
    const orders = await this.orderFacade.findAll();

    return ResponseFactory.success(
      ResponseMessage.LIST_RETRIEVED,
      this.constructor.name,
      orders,
    );
  }
}
