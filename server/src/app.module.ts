import { LoggerModule } from '@config/logger/logger.module';
import { DatabaseModule } from '@database/database.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OrderModule } from '@order/order.module';
import { ProductModule } from '@product/product.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule,
    DatabaseModule,
    ProductModule,
    OrderModule,
  ],
})
export class AppModule {}
