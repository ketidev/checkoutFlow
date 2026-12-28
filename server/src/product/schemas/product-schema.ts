import { AbstractDocument } from '@database/abstract.schema';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({
  versionKey: false,
  timestamps: true,
})
export class ProductDocument extends AbstractDocument {
  @Prop({ type: String, required: true, trim: true })
  title!: string;

  @Prop({ type: String, required: true, trim: true })
  description!: string;

  @Prop({ type: String, required: true, trim: true })
  category!: string;

  @Prop({ type: Number, required: true, min: 0.01 })
  price!: number;

  @Prop({
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: 'Stock must be an integer',
    },
  })
  stock!: number;

  @Prop({ type: String, required: true, trim: true })
  thumbnail!: string;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument);
