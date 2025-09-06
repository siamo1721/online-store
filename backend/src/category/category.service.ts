import { BadRequestException, Injectable } from '@nestjs/common';
import { Category } from './category.model';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async createCategory(dto: CreateCategoryDto) {
    const existName = await this.categoryRepository.findOne({
      where: {
        name: dto.name,
      },
    });
    if (existName) {
      throw new BadRequestException('Данная категория уже существует');
    }
    return this.categoryRepository.save(dto);
  }

  async findCategory(id: number) {
    const existCategory = await this.categoryRepository.findOne({
      where: { id },
    });
    if (!existCategory) {
      throw new BadRequestException(`Нет категории с ${id} id`);
    }
    return existCategory;
  }

  async findAllCategories() {
    return this.categoryRepository.find();
  }
}
