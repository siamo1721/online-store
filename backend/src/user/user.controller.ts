import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('find/:id')
  async findOneUser(@Param('id') id: number) {
    return await this.userService.getUser(id);
  }
}
