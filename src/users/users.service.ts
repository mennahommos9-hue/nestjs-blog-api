import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from '../posts/schemas/post.schema';

import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';

import { getImageKit } from '../utils/imagekit';
import { Express } from 'express';


@Injectable()
export class UsersService {
  constructor(
  @InjectModel(User.name)
  private userModel: Model<UserDocument>,

  @InjectModel(Post.name)
  private postModel: Model<Post>,
) {}

  async create(createUserDto: CreateUserDto) {
    const user = await this.userModel.create(createUserDto);

    return {
      message: 'User created successfully',
      user,
    };
  }

  async findAll() {
  return this.userModel.find();
}

async findOne(id: string) {
  return this.userModel.findById(id);
}

async update(id: string, updateUserDto: UpdateUserDto) {
  const user = await this.userModel.findByIdAndUpdate(
    id,
    updateUserDto,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!user) {
    throw new NotFoundException('User not found');
  }

  return user;
}

async remove(id: string) {
  const user = await this.userModel.findById(id);

  if (!user) {
    throw new NotFoundException('User not found');
  }

  await this.postModel.deleteMany({
    author: id,
  });

  await this.userModel.findByIdAndDelete(id);

  return {
    message: 'User and all related posts deleted',
  };
}


async uploadImage(
  userId: string,
  file: Express.Multer.File,
) {

  const user =
    await this.userModel.findById(userId);


  if (!user) {
    throw new NotFoundException(
      'User not found',
    );
  }


  const upload =
    await getImageKit().upload({
      file: file.buffer,
      fileName: file.originalname,
      folder: 'users',
    });


  user.profileImage = upload.url;

  await user.save();


  return {
    message: 'Image uploaded successfully',
    image: upload.url,
  };
}
}
