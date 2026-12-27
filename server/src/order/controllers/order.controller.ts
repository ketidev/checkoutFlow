import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { ResponseMessage } from 'src/common/constants/response-message';
import { ApiResponseDto } from 'src/common/dto/api-response.dto';
import { ResponseFactory } from 'src/common/factories/response.factory';

import { CreateOrderRequestDto } from '../dto/order.request';
import { OrdersResponseDto } from '../dto/order.response';
import { OrderFacade } from '../services/order.facade';

@ApiTags('Orders')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderFacade: OrderFacade) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create order' })
  @ApiBody({ type: CreateOrderRequestDto })
  @ApiCreatedResponse({
    description: 'Order created successfully',
    type: OrdersResponseDto,
  })
  async create(
    @Body() dto: CreateOrderRequestDto,
  ): Promise<ApiResponseDto<OrdersResponseDto>> {
    const order = await this.orderFacade.create(dto);

    return ResponseFactory.success(
      ResponseMessage.CREATED,
      OrderController.name,
      order,
    );
  }
}
