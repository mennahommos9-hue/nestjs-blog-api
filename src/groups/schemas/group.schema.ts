import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type GroupDocument = Group & Document;

@Schema({
  timestamps: true,
})
export class Group {

  @Prop({
    required: true,
    unique: true,
  })
  name!: string;


  @Prop([
    {
      type: Types.ObjectId,
      ref : 'User',
    },
  ])
  admins!: Types.ObjectId[];


  @Prop([
    {
      type: Types.ObjectId,
      ref: 'User',
    },
  ])
  members!: Types.ObjectId[];


  @Prop()
  permissions!: string[];
}

export const GroupSchema =
  SchemaFactory.createForClass(Group);