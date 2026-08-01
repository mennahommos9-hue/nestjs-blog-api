import {
  IsMongoId,
  IsOptional,
  IsArray,
  IsString,
} from 'class-validator';

export class CreatePostDto {

  @IsString()
  title!: string;


  @IsString()
  content!: string;


  @IsOptional()
  @IsMongoId()
  group?: string;


  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

}