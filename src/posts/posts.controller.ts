import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Req,
} from '@nestjs/common';

import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Param } from '@nestjs/common';
import { Patch } from '@nestjs/common';
import { Delete } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import {
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';

import {
  FilesInterceptor,
} from '@nestjs/platform-express';

@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
  ) {}

@Post()
@UseGuards(JwtAuthGuard)
@UseInterceptors(
  FilesInterceptor('images', 5),
)
create(
  @Body() createPostDto: CreatePostDto,

  @UploadedFiles()
  files: Express.Multer.File[],

  @Req() req: any,
) {

  return this.postsService.create(
    createPostDto,
    req.user.id,
    files,
  );

}

 @UseGuards(JwtAuthGuard)
@Get()
findAll(
  @Req() req: any,
) {
  return this.postsService.findAll(
    req.user.id,
  );
}


@Get(':id')
findOne(@Param('id') id: string) {
  return this.postsService.findOne(id);
}


@UseGuards(JwtAuthGuard)
@Patch(':id')
update(
  @Param('id') id: string,
  @Body() updatePostDto: UpdatePostDto,
  @Req() req: any,
) {
  return this.postsService.update(
  id,
  updatePostDto,
  req.user.id,
  req.user.role,
);
}

@UseGuards(JwtAuthGuard)
@Delete(':id')
remove(
  @Param('id') id: string,
  @Req() req: any,
) {
  return this.postsService.remove(
  id,
  req.user.id,
  req.user.role,
);
}

@Get('my-posts')
@UseGuards(JwtAuthGuard)
findUserPosts(
  @Req() req: any,
) {
  return this.postsService.findUserPosts(
    req.user.id,
  );
}

}
