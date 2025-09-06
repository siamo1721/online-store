import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { RegistrationDto } from '../../auth/dto/registration.dto';

@ValidatorConstraint({ name: 'IsPasswordsMatching', async: false })
export class IsPasswordsMatchingConstraint
  implements ValidatorConstraintInterface
{
  public validate(passwordRepeat: string, args: ValidationArguments) {
    const obj = args.object as RegistrationDto;
    return obj.password === passwordRepeat;
  }

  public defaultMessage() {
    return 'Пароли не совпадают';
  }
}
