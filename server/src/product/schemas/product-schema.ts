import { AbstractDocument } from '@database/abstract.schema';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class Image {
  @Prop({ type: String, required: true })
  filename!: string;

  @Prop({ type: String, required: true })
  originalName!: string;

  @Prop({ type: String, required: true })
  path!: string;
}

export const ImageSchema = SchemaFactory.createForClass(Image);

@Schema({
  versionKey: false,
  timestamps: true,
})
export class ProductDocument extends AbstractDocument {
  @Prop({ type: String, required: true, trim: true })
  title!: string;

  @Prop({ type: String, required: true, trim: true })
  description!: string;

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

  @Prop({ type: ImageSchema, required: true })
  image!: Image;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument);
