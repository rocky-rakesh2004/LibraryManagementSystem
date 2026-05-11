import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class CreateBookDto {

  @IsNotEmpty()
  title!: string;

  @IsNotEmpty()
  author!: string;

  @IsNotEmpty()
  category!: string;

  @IsOptional()
  @IsBoolean()
  available?: boolean;
}