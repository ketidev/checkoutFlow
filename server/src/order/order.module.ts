import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrderController } from '@order/controllers/order.controller';
import { OrderRepository } from '@order/repositories/order.repository';
import { OrderDocument, OrderSchema } from '@order/schemas/order.schema';
import { OrderFacade } from '@order/services/order.facade';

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
  providers: [OrderService, OrderRepository, OrderFacade],
  exports: [OrderService, OrderFacade],
})
export class OrderModule {}
