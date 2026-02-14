import { IsString, MinLength } from 'class-validator';

export class ChatDto {
  @IsString()
  @MinLength(1, { message: 'Le message ne peut pas être vide.' })
  message!: string;
}
