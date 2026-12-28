import { ResponseMessage } from '@common/constants/response-message';
import { ApiResponseDto } from '@common/dto/api-response.dto';
import { ResponseFactory } from '@common/factories/response.factory';
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateOrderRequestDto } from '@order/dto/order.request';
import { OrdersResponseDto } from '@order/dto/order.response';
import { OrderFacade } from '@order/services/order.facade';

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
