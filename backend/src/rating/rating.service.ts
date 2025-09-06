import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Rating } from './rating.model';
import { Repository } from 'typeorm';
import { CreateRatingDto } from './dto/create-rating.dto';

@Injectable()
export class RatingService {
  constructor(
    @InjectRepository(Rating) private ratingRepository: Repository<Rating>,
  ) {}

  createRating(dto: CreateRatingDto) {
    return this.ratingRepository.save(dto);
  }

  async findRating(id: number) {
    const existRate = await this.ratingRepository.findOne({
      where: { id },
    });
    if (!existRate) {
      throw new BadRequestException(`Нет рейтинга с таким ${id} id`);
    }
    return existRate;
  }
}
