import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Types } from 'mongoose';

@Schema({
  timestamps: true,
})
export class Post {

  @Prop({
    required: true,
  })
  title!: string;

  @Prop({
    required: true,
  })
  content!: string;

  @Prop()
  image?: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  author!: mongoose.Types.ObjectId;

  @Prop({
  type: Types.ObjectId,
  ref: 'Group',
})
group?: Types.ObjectId;

@Prop({
  type: [String],
  default: [],
})
images!: string[];
}

export const PostSchema =
  SchemaFactory.createForClass(Post);