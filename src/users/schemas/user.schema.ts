import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';

export type UserDocument = User & Document;

@Schema()
export class User {

  @Prop({ required: true })
  name!: string;

  @Prop({
    required: true,
    unique: true,
  })
  email!: string;

  @Prop({ required: true })
  password!: string;

  @Prop()
  age!: number;

  @Prop()
  profileImage!: string;

  @Prop({
  enum: ['user', 'admin', 'super-admin'],
  default: 'user',
})
role!: string;

}



export const UserSchema =
  SchemaFactory.createForClass(User);

UserSchema.pre('save', async function () {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});