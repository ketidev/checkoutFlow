import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrderController } from '@order/controllers/order.controller';
import { OrderFacade } from '@order/facades/order.facade';
import { OrderRepository } from '@order/repositories/order.repository';
import { OrderDocument, OrderSchema } from '@order/schemas/order.schema';
import { OrderCreateService } from '@order/services/order-create.service';

import { OrderService } from '@order/services/order.service';
import { ProductModule } from '@product/product.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: OrderDocument.name,
        schema: OrderSchema,
      },
    ]),
    ProductModule,
  ],
  controllers: [OrderController],
  providers: [OrderService, OrderRepository, OrderFacade, OrderCreateService],
  exports: [OrderService, OrderFacade],
})
export class OrderModule {}
