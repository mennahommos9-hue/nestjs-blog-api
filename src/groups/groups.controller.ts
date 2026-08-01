import {
  Body,
  Controller,
  Post,
  UseGuards,
  Patch,
  Req,
} from '@nestjs/common';

import {
  Get,
  Param,
} from '@nestjs/common';


import { GroupsService } from './groups.service';

import { CreateGroupDto } from './dto/create-group.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';


@Controller('groups')
export class GroupsController {

  constructor(
    private readonly groupsService: GroupsService,
  ) {}


  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Body() createGroupDto: CreateGroupDto,
    @Req() req: any,
  ) {

    return this.groupsService.create(
      createGroupDto,
      req.user.id,
    );

  }


  @Get()
findAll() {
  return this.groupsService.findAll();
}


@Get(':id')
findOne(
  @Param('id') id: string,
) {
  return this.groupsService.findOne(id);
}


@UseGuards(JwtAuthGuard)
@Patch(':groupId/add-member/:userId')
addMember(
  @Param('groupId') groupId: string,
  @Param('userId') userId: string,
  @Req() req: any,
) {

  return this.groupsService.addMember(
    groupId,
    userId,
    req.user.id,
  );

}


@UseGuards(JwtAuthGuard)
@Patch(':groupId/remove-member/:userId')
removeMember(
  @Param('groupId') groupId: string,
  @Param('userId') userId: string,
  @Req() req: any,
) {

  return this.groupsService.removeMember(
    groupId,
    userId,
    req.user.id,
  );

}

@Patch(':id/add-admin')
@UseGuards(JwtAuthGuard)
addAdmin(
  @Param('id') id:string,
  @Body('userId') userId:string,
  @Req() req:any,
){
 return this.groupsService.addAdmin(
   id,
   userId,
   req.user.id,
 );
}

@Patch(':id/remove-admin')
@UseGuards(JwtAuthGuard)
removeAdmin(
  @Param('id') id:string,
  @Body('userId') userId:string,
  @Req() req:any,
){
 return this.groupsService.removeAdmin(
   id,
   userId,
   req.user.id,
 );
}


@Patch(':id/permissions')
@UseGuards(JwtAuthGuard)
updatePermissions(
  @Param('id') id:string,

  @Body('permissions')
  permissions:string[],

  @Req() req:any,
){

 return this.groupsService.updatePermissions(
   id,
   permissions,
   req.user.id,
 );

}

}
