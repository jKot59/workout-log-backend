import { Body, Controller, Logger, Post, Res, Req } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  private logger = new Logger('Auth controller');

  constructor(private authService: AuthService) {}

  @Post('/signup')
  signUp(@Body() authCredentialsDto: AuthCredentialsDto) {
    return this.authService.signUp(authCredentialsDto);
  }

  @Post('/signin')
  signIn(
    @Body() authCredentialsDto: AuthCredentialsDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    this.logger.verbose(`User ${authCredentialsDto.username} has connected`);
    return this.authService.signIn(authCredentialsDto, res);
  }

  @Post('/refresh')
  refreshToken(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const refreshToken: string = req.cookies?.refreshToken;
    return this.authService.refreshToken(refreshToken, res);
  }
}
