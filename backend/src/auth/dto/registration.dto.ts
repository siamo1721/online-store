import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  Validate,
} from 'class-validator';
import { IsPasswordsMatchingConstraint } from '../../libs/decorators/is-password-matching.decorator';

export class RegistrationDto {
  @IsNotEmpty({ message: 'Это обязательное поле' })
  @IsString({ message: 'Это поле должно быть строкой' })
  readonly firstname: string;
  @IsNotEmpty({ message: 'Это обязательное поле' })
  @IsString({ message: 'Это поле должно быть строкой' })
  readonly lastname: string;
  @IsNotEmpty({ message: 'Это обязательное поле' })
  @IsEmail({}, { message: 'Некорректный формат email' })
  readonly email: string;
  @MinLength(8, { message: 'Минимальная длина пароля 8 символов' })
  @IsNotEmpty({ message: 'Это обязательное поле' })
  @IsString({ message: 'Это поле должно быть строкой' })
  readonly password: string;
  @IsNotEmpty({ message: 'Это обязательное поле' })
  @IsString({ message: 'Это поле должно быть строкой' })
  @Validate(IsPasswordsMatchingConstraint, {
    message: 'Пароли не совпадают',
  })
  readonly password_confirmation: string;
  isValidEmail: boolean;
}
