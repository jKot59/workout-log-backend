import {
  Body,
  Controller,
  HttpCode,
  Logger,
  Post,
  Res,
  Req,
  Get,
} from '@nestjs/common';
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
  @HttpCode(200)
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

  @Get('/signout')
  @HttpCode(200)
  signOut(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const authHeader = req.headers.authorization;
    const accessToken = authHeader?.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : null;

    return this.authService.signOut(accessToken, res);
  }
}
