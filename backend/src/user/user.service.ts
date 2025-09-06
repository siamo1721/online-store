import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { hash } from 'argon2';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
  ) {}

  async createUser(dto: CreateUserDto) {
    const hashPassword = await hash(dto.password);
    const user = this.userRepository.create({
      ...dto,
      password: hashPassword,
      isValidEmail: false,
    });
    return this.userRepository.save(user);
  }

  async getUser(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
    });
    if (!user) {
      throw new NotFoundException();
    }
    const { password, ...userWithOutPass } = user;
    return userWithOutPass;
  }

  async findByEmail(email: string) {
    return await this.userRepository.findOne({
      where: {
        email,
      },
    });
  }
}
