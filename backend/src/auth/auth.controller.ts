import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { RequestWithUser } from '../types/types';
import { RegistrationDto } from './dto/registration.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  @UsePipes(new ValidationPipe())
  async registerUser(
    @Body() dto: RegistrationDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { accessToken, refreshToken } =
      await this.authService.registerUser(dto);
    response.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });
    return accessToken;
  }

  @UsePipes(new ValidationPipe())
  @Post('/login')
  @UseGuards(LocalAuthGuard)
  loginUser(@Req() req: RequestWithUser) {
    return this.authService.loginUser(req.user);
  }

  @Get('/me/auth')
  @UseGuards(JwtAuthGuard)
  getUser(@Req() req: RequestWithUser) {
    return req.user;
  }

  // @Get('refresh')
  // async refresh() {
  //   return ;
  // }
}
