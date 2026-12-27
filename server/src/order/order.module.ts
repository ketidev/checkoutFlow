import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ProductModule } from 'src/product/product.module';
import { OrderController } from './controllers/order.controller';
import { OrderRepository } from './repositories/order.repository';
import { OrderDocument, OrderSchema } from './schemas/order.schema';
import { OrderFacade } from './services/order.facade';
import { OrderService } from './services/order.service';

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
