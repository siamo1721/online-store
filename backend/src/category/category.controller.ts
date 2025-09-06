import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post('/create')
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.categoryService.createCategory(dto);
  }

  @Get('/:id')
  findCategory(@Param('id') id: number) {
    return this.categoryService.findCategory(id);
  }

  @Get()
  findAllCategories() {
    return this.categoryService.findAllCategories();
  }
}
