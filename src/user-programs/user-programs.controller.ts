import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserProgramsService } from './user-programs.service';
import { userProgramDto } from './dto/userProgramDto';
import type { AuthenticatedRequest } from '../auth/jwt.strategy';

@Controller('user-programs')
@UseGuards(AuthGuard('jwt'))
export class UserProgramsController {
  constructor(private userProgramsService: UserProgramsService) {}

  @Get()
  getAll(@Req() request: AuthenticatedRequest) {
    return this.userProgramsService.getAll(request.user);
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
}
