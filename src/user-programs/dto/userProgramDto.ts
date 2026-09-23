import {
  IsArray,
  IsDefined,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class SetDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  setNumber: number;

  @IsDefined()
  @IsString()
  @IsNotEmpty()
  reps: string;
}

class ExerciseDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  exerciseId: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SetDto)
  sets?: SetDto[];
}

export class userProgramDto {
  @IsDefined()
  @IsString()
  @IsNotEmpty()
  programName: string;

  @IsDefined()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ExerciseDto)
  exercises?: ExerciseDto[];
}
