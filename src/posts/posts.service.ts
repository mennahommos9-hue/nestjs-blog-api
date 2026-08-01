import {
  Injectable,
  NotFoundException,
   ForbiddenException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Post } from './schemas/post.schema';
import { User } from '../users/schemas/user.schema';

import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import {
  Group,
  GroupDocument,
} from '../groups/schemas/group.schema';
import { getImageKit } from '../utils/imagekit';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name)
    private postModel: Model<Post>,

    @InjectModel(User.name)
    private userModel: Model<User>,

    @InjectModel(Group.name)
private groupModel: Model<GroupDocument>,
  ) {}

async create(
  createPostDto: CreatePostDto,
  userId: string,
  files: Express.Multer.File[],
) {

  if (createPostDto.group) {

    const group =
      await this.groupModel.findById(
        createPostDto.group,
      );


    if (!group) {
      throw new NotFoundException(
        'Group not found',
      );
    }


    const allowed =
      group.members.some(
        (id) =>
          id.toString() === userId,
      )
      ||
      group.admins.some(
        (id) =>
          id.toString() === userId,
      );


    if (!allowed) {
      throw new ForbiddenException(
        'You are not allowed to post in this group',
      );
    }

  }

  let images: string[] = [];

for (const file of files) {

  const upload =
    await getImageKit().upload({
      file: file.buffer,
      fileName: file.originalname,
      folder: 'posts',
    });

  images.push(upload.url);
}


  return this.postModel.create({
    ...createPostDto,
    author: userId,
    images,
  });

}


 async findAll(userId: string) {

  const groups = await this.groupModel.find({
    members: userId,
  });

  const groupIds = groups.map(
    (group) => group._id,
  );


  return this.postModel.find({
    $or: [
      {
        group: null,
      },
      {
        group: {
          $in: groupIds,
        },
      },
    ],
  })
  .populate('author', 'name email')
  .populate('group', 'name')
  .sort({
    createdAt: -1,
  });

}


async findOne(id: string) {
  const post = await this.postModel
    .findById(id)
    .populate('author', 'name email age image');

  if (!post) {
    throw new NotFoundException('Post not found');
  }

  return post;
}


async update(
  id: string,
  updatePostDto: UpdatePostDto,
  userId: string,
  role: string,
){
  const post = await this.postModel.findById(id);

  if (!post) {
    throw new NotFoundException(
      'Post not found',
    );
  }

  if (
  post.author.toString() !== userId &&
  role !== 'superAdmin'
) {
  throw new ForbiddenException(
    'You can only edit your own posts',
  );
}

  return this.postModel.findByIdAndUpdate(
    id,
    updatePostDto,
    { new: true },
  );
}


async remove(
  id: string,
  userId: string,
  role: string,
) {
  const post = await this.postModel.findById(id);

  if (!post) {
    throw new NotFoundException(
      'Post not found',
    );
  }

  if (
  post.author.toString() !== userId &&
  role !== 'superAdmin'
) {
  throw new ForbiddenException(
    'You can only delete your own posts',
  );
}

  return this.postModel.findByIdAndDelete(id);
}


async findUserPosts(userId: string) {

  return this.postModel
    .find({
      author: userId,
    })
    .populate(
      'author',
      'name email image',
    )
    .populate(
      'group',
      'name',
    )
    .sort({
      createdAt: -1,
    });

}

}