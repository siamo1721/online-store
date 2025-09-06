import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { verify } from 'argon2';
import { TokenService } from '../token/token.service';
import { IUser } from '../types/types';
import { RegistrationDto } from './dto/registration.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly tokenService: TokenService,
  ) {}

  async registerUser(dto: RegistrationDto) {
    const ExistEmail = await this.userService.findByEmail(dto.email);
    if (ExistEmail) {
      throw new UnauthorizedException(
        'Пользователь с таким email уже зарегистрирован',
      );
    }
    const user = await this.userService.createUser(dto);
    const accessToken = this.tokenService.generateAccessToken(user);
    const refreshToken = await this.tokenService.generateRefreshToken(user);
    return {
      accessToken,
      refreshToken,
    };
  }

  loginUser(user: IUser) {
    return this.tokenService.generateAccessToken(user);
  }

  // async refreshTokens(refreshToken: string) {
  //
  // }

  async validateUser(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Пользователь не найден');
    }
    const isPasswordValid = await verify(user.password, password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный пароль');
    }
    return user;
  }
}
