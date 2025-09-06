import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './product.model';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}

  async createProduct(dto: CreateProductDto) {
    const expProduct = await this.productRepository.findOne({
      where: {
        title: dto.title,
      },
    });
    if (expProduct) {
      throw new BadRequestException('Продукт с таким именем уже есть');
    }
    const product = this.productRepository.create({
      ...dto,
      category: { id: dto.category },
      rating: { id: dto.rating },
    });
    return this.productRepository.save(product);
  }

  async findOneProduct(id: number) {
    const existProduct = await this.productRepository.findOne({
      where: {
        id: id,
      },
      relations: ['rating', 'category'],
    });
    if (!existProduct) {
      throw new BadRequestException(`Продукта с ${id} id нет`);
    }
    return existProduct;
  }

  async findAllProducts() {
    return await this.productRepository.find({
      relations: ['rating'],
    });
  }

  async findProductByCategory(categoryId: number) {
    const productByCategory = await this.productRepository.find({
      where: {
        category: { id: categoryId },
      },
      relations: ['category', 'rating'],
    });
    if (productByCategory.length === 0) {
      throw new BadRequestException(`В данной категории нет товаров`);
    }
    return productByCategory;
  }
}
