import { AbstractDocument } from '@database/abstract.schema';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { OrderStatus } from '@order/enums/order.enum';
import { ProductDocument } from '@product/schemas/product-schema';
import { SchemaTypes, Types } from 'mongoose';

@Schema({ _id: false })
export class OrderProductDocument {
  @Prop({
    type: SchemaTypes.ObjectId,
    ref: ProductDocument.name,
    required: true,
  })
  productId!: Types.ObjectId;

  @Prop({
    type: Number,
    required: true,
    min: 1,
  })
  quantity!: number;

  @Prop({
    type: Number,
    required: true,
    min: 0,
  })
  subTotal!: number;
}

export const OrderProductSchema =
  SchemaFactory.createForClass(OrderProductDocument);

@Schema({
  versionKey: false,
  timestamps: true,
})
export class OrderDocument extends AbstractDocument {
  @Prop({
    type: [OrderProductSchema],
    required: true,
  })
  products!: OrderProductDocument[];

  @Prop({
    type: Number,
    required: true,
    min: 0,
  })
  total!: number;
  @Prop({
    type: String,
    enum: OrderStatus,
    default: OrderStatus.PENDING,
    required: false,
  })
  status?: OrderStatus;
}

export const OrderSchema = SchemaFactory.createForClass(OrderDocument);
