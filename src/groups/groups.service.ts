import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
  Group,
  GroupDocument,
} from './schemas/group.schema';

import { CreateGroupDto } from './dto/create-group.dto';
import {
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';


@Injectable()
export class GroupsService {

  constructor(
    @InjectModel(Group.name)
    private groupModel: Model<GroupDocument>,
  ) {}


  async create(
    createGroupDto: CreateGroupDto,
    userId: string,
  ) {

    return this.groupModel.create({

      name: createGroupDto.name,

      admins: [
        userId,
      ],

      members: [
        userId,
      ],

      permissions: [],
    });

  }


async findAll() {
  return this.groupModel.find()
    .populate('admins', 'name email')
    .populate('members', 'name email');
}


async findOne(id: string) {
  return this.groupModel.findById(id)
    .populate('admins', 'name email')
    .populate('members', 'name email');
}


async addMember(
  groupId: string,
  userId: string,
  adminId: string,
) {

  const group = await this.groupModel.findById(groupId);

  if (!group) {
    throw new NotFoundException(
      'Group not found',
    );
  }


  const isAdmin =
    group.admins.some(
      (id) => id.toString() === adminId,
    );


  if (!isAdmin) {
    throw new ForbiddenException(
      'Only admins can add members',
    );
  }


  if (
    group.members.some(
      (id) => id.toString() === userId,
    )
  ) {
    throw new ForbiddenException(
      'User already in group',
    );
  }


  group.members.push(userId as any);

  return group.save();
}


async removeMember(
  groupId: string,
  userId: string,
  adminId: string,
) {

  const group = await this.groupModel.findById(groupId);


  if (!group) {
    throw new NotFoundException(
      'Group not found',
    );
  }


  const isAdmin =
    group.admins.some(
      (id) => id.toString() === adminId,
    );


  if (!isAdmin) {
    throw new ForbiddenException(
      'Only admins can remove members',
    );
  }


  group.members =
    group.members.filter(
      (id) =>
        id.toString() !== userId,
    );


  return group.save();
}

async addAdmin(
  groupId: string,
  userId: string,
  adminId: string,
) {

  const group =
    await this.groupModel.findById(groupId);


  if (!group) {
    throw new NotFoundException(
      'Group not found',
    );
  }


  const isAdmin =
    group.admins.some(
      (id) => id.toString() === adminId,
    );


  if (!isAdmin) {
    throw new ForbiddenException(
      'Only admins can add admins',
    );
  }


  if (
    group.admins.some(
      (id) => id.toString() === userId,
    )
  ) {
    throw new ForbiddenException(
      'Already admin',
    );
  }


  group.admins.push(userId as any);

  return group.save();
}

async removeAdmin(
  groupId: string,
  userId: string,
  adminId: string,
) {

  const group =
    await this.groupModel.findById(groupId);


  if (!group) {
    throw new NotFoundException(
      'Group not found',
    );
  }


  const isAdmin =
    group.admins.some(
      (id) => id.toString() === adminId,
    );


  if (!isAdmin) {
    throw new ForbiddenException(
      'Only admins can remove admins',
    );
  }


  group.admins =
    group.admins.filter(
      (id) =>
        id.toString() !== userId,
    );


  return group.save();
}


async updatePermissions(
  groupId: string,
  permissions: string[],
  adminId: string,
) {

  const group =
    await this.groupModel.findById(groupId);


  if (!group) {
    throw new NotFoundException(
      'Group not found',
    );
  }


  const isAdmin =
    group.admins.some(
      (id) =>
        id.toString() === adminId,
    );


  if (!isAdmin) {
    throw new ForbiddenException(
      'Only admins can manage permissions',
    );
  }


  group.permissions = permissions;


  return group.save();
}
}
