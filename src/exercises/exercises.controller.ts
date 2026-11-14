import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ExercisesService } from './exercises.service';
import type { AuthenticatedRequest } from 'src/auth/jwt.strategy';
import { exerciseDto } from './dto/exerciseDto';
import { AuthGuard } from '@nestjs/passport';

@Controller('exercises')
@UseGuards(AuthGuard('jwt'))
export class ExercisesController {
  constructor(private exercisesService: ExercisesService) {}

  @Get()
  getAll(@Req() request: AuthenticatedRequest) {
    return this.exercisesService.getAll(request.user);
  }

  @Post()
  addUserExercise(
    @Body() exerciseDto: exerciseDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.exercisesService.addUserExercise(exerciseDto, request.user);
  }
}
