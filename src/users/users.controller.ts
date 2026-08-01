import { Body, Controller, Get, Post } from '@nestjs/common';

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Patch, Param} from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { Delete } from '@nestjs/common';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import {
  UseInterceptors,
  UploadedFile,
  Req,
} from '@nestjs/common';

import {
  FileInterceptor,
} from '@nestjs/platform-express';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

 @UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get()
findAll() {
  return this.usersService.findAll();
}

@Get(':id')
findOne(@Param('id') id: string) {
  return this.usersService.findOne(id);
}

@Patch(':id')
update(
  @Param('id') id: string,
  @Body() updateUserDto: UpdateUserDto,
) {
  return this.usersService.update(id, updateUserDto);
}

@Delete(':id')
@UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('admin')
remove(
 @Param('id') id:string
){
 return this.usersService.remove(id);
}

@Patch('profile-image')
@UseGuards(JwtAuthGuard)
@UseInterceptors(
  FileInterceptor('image'),
)
uploadProfileImage(
  @UploadedFile() file: Express.Multer.File,
  @Req() req: any,
) {

  return this.usersService.uploadImage(
    req.user.id,
    file,
  );

}

}
