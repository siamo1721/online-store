import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { RatingService } from './rating.service';
import { CreateRatingDto } from './dto/create-rating.dto';

@Controller('rating')
export class RatingController {
  constructor(private readonly ratingService: RatingService) {}

  @UsePipes(new ValidationPipe())
  @Post('/create')
  createRating(@Body() dto: CreateRatingDto) {
    return this.ratingService.createRating(dto);
  }

  @Get('/:id')
  findRating(@Param('id') id: number) {
    return this.ratingService.findRating(id);
  }
}
