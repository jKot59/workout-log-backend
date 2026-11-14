import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserProgramsService } from './user-programs.service';
import { userProgramDto } from './dto/userProgramDto';
import type { AuthenticatedRequest } from '../auth/jwt.strategy';

@Controller('user-programs')
@UseGuards(AuthGuard('jwt'))
export class UserProgramsController {
  constructor(private userProgramsService: UserProgramsService) {}

  @Get()
  getAllPrograms(@Req() request: AuthenticatedRequest) {
    return this.userProgramsService.getAllPrograms(request.user);
  }

  @Get('exercises')
  getAllExercises(@Req() request: AuthenticatedRequest) {
    return this.userProgramsService.getAllExercises(request.user);
  }

  @Post()
  createUserProgram(
    @Body() userProgramDto: userProgramDto,
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.createUserProgram(
      userProgramDto,
      request.user,
    );
  }

  @Post('add-exercise')
  addProgramExercise(
    @Body() dto: { programId: number; exerciseId: number },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.addProgramExercise(dto, request.user);
  }

  @Post('add-exercise-record')
  addExerciseRecord(
    @Body() dto: { programExerciseId: number },
    @Req() request: AuthenticatedRequest,
  ) {
    console.log(dto.programExerciseId);
    return this.userProgramsService.addExerciseRecord(dto, request.user);
  }

  @Post('change-exercise')
  changeProgramExercise(
    @Body() dto: { exerciseSetId: number; reps: string },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.changeProgramExercise(dto, request.user);
  }

  @Post('add-set')
  addNewSet(
    @Body() dto: { recordId: number },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.addNewSet(dto, request.user);
  }

  @Delete('delete-exercise')
  deleterProgramExercise(
    @Body() dto: { programExerciseId: number },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.deleteProgramExercise(dto, request.user);
  }

  @Delete('delete-program')
  deleteProgram(
    @Body() dto: { programId: number },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.deleteUserProgram(dto, request.user);
  }

  @Delete('delete-record')
  deleteRecord(
    @Body() dto: { recordId: number },
    @Req() request: AuthenticatedRequest,
  ) {
    return this.userProgramsService.deleteExerciseRecord(dto, request.user);
  }
}
