import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './dto/jwt-payload-interface.dto';
import { Response } from 'express';

@Injectable()
export class AuthService {
  private logger = new Logger('Auth service', { timestamp: true });

  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
    private JwtService: JwtService,
  ) {}

  async signUp(authCredentialsDto: AuthCredentialsDto) {
    const { username, password } = authCredentialsDto;

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.repository.create({
      username,
      password: hashedPassword,
    });

    try {
      await this.repository.insert(user);
      //TODO make signIn after successful signUp
      return { status: 'success' };
    } catch (e: unknown) {
      const error = e as { code: string };

      if (error && error.code === '23505') {
        throw new ConflictException('Username already exists');
      }

      this.logger.verbose(e);
      throw new InternalServerErrorException();
    }
  }

  async signIn(authCredentialsDto: AuthCredentialsDto, res: any) {
    const { username, password } = authCredentialsDto;

    const user = await this.repository.findOne({ where: { username } });

    if (user && (await bcrypt.compare(password, user.password))) {
      const payload: JwtPayload = {
        username,
        tokenVersion: user.tokenVersion,
      };

      const accessToken = this.JwtService.sign(payload, {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: '15m',
      });

      const refreshToken = this.JwtService.sign(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '7d',
      });

      const salt = await bcrypt.genSalt();
      const refreshTokenHash = await bcrypt.hash(refreshToken, salt);

      await this.repository.update(user.id, {
        refreshTokenHash,
        refreshTokenExpiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/api/auth/refresh',
      });

      return { accessToken };
    } else {
      throw new UnauthorizedException('Please check your login credentials');
    }
  }

  async refreshToken(refreshToken: string, res: any) {
    if (!refreshToken)
      throw new UnauthorizedException('Refrash token is expired');

    try {
      const payload = this.JwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });

      const user = await this.repository.findOne({
        where: { username: payload.username },
      });

      if (!user || !user.refreshTokenHash || !user.refreshTokenExpiresAt)
        throw new UnauthorizedException('Invalid refresh token');

      if (new Date() > new Date(user.refreshTokenExpiresAt))
        throw new UnauthorizedException('Refresh token expired');

      const isMatch = await bcrypt.compare(refreshToken, user.refreshTokenHash);

      if (!isMatch) throw new UnauthorizedException('Invalid refresh token');

      const newAccessToken = this.JwtService.sign(
        {
          username: user.username,
          tokenVersion: user.tokenVersion,
        },
        {
          secret: process.env.JWT_ACCESS_SECRET,
          expiresIn: '15m',
        },
      );

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', //HTTPS
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: '/api/auth/refresh',
      });

      return { accessToken: newAccessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async signOut(accessToken: string | null, res: Response) {
    this.logger.verbose('accessToken', accessToken);
    if (!accessToken)
      throw new UnauthorizedException('Access token is required');

    try {
      const payload = this.JwtService.verify(accessToken, {
        secret: process.env.JWT_ACCESS_SECRET,
      });

      const user = await this.repository.findOne({
        where: { username: payload.username },
      });

      if (!user) throw new UnauthorizedException('User not found');

      if (payload.tokenVersion !== user.tokenVersion) {
        throw new UnauthorizedException('Token already revoked');
      }

      await this.repository.update(
        { username: user.username },
        {
          refreshTokenHash: null,
          refreshTokenExpiresAt: null,
          tokenVersion: user.tokenVersion + 1,
        },
      );

      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/api/auth/refresh',
      });

      return { status: 'success', message: 'Signed out successfully' };
    } catch (error) {
      this.logger.error('Signout error: ', error);
      throw new UnauthorizedException('Invalid or expired access token');
    }
  }
}
