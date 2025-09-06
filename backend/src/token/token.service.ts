import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { hash } from 'argon2';
import { InjectRepository } from '@nestjs/typeorm';
import { randomBytes } from 'crypto';
import { Repository } from 'typeorm';
import { User } from '../user/user.model';
import { RefreshToken } from './refresh.token.model';
import { IUser } from '../types/types';

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
  ) {}

  generateAccessToken(user: IUser) {
    const payload: { id: number; email: string } = {
      id: user.id,
      email: user.email,
    };
    const accessToken = this.jwtService.sign(payload);
    return { accessToken: accessToken };
  }

  async generateRefreshToken(user: User) {
    const refreshToken = randomBytes(64).toString('hex');
    const hashToken = await hash(refreshToken);
    await this.refreshTokenRepository.save({
      hash_refresh_token: hashToken,
      expires_in: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
      user: user,
    });
    return refreshToken;
  }

  deleteRefreshToken(user: User) {
    return this.refreshTokenRepository.delete({ user: { id: user.id } });
  }
}
