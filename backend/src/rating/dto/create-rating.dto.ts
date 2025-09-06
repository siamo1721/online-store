import { IsNumber, Max, Min } from 'class-validator';

export class CreateRatingDto {
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(5)
  readonly rate: number;
  @IsNumber()
  readonly count: number;
}
