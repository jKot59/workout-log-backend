import { IsNotEmpty } from 'class-validator';

export class exerciseDto {
  @IsNotEmpty()
  name: string;

  image: string;

  @IsNotEmpty()
  muscleGroup: string;
}
