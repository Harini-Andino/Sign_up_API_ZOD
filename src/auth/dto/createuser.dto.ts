import { IsString, IsEmail, IsStrongPassword, MaxDate, MinLength, Matches } from 'class-validator';
import { IsDateString, IsNotEmpty} from 'class-validator';
import { Type } from 'class-transformer';

export class UserDto{
  @IsNotEmpty({ message: 'name is required' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'username is required' })
  @IsString()
  username: string;

  @IsNotEmpty({ message: 'email is required' })
  @IsEmail()
  email: string;

  @IsNotEmpty({ message: 'password is required' })
  @IsStrongPassword()
  @MinLength(8)
  password: string;

  @IsNotEmpty({ message: 'cnfpassword is required' })
  @MinLength(8)
  confirmpassword: string;

  @Type(() => Date)
  @IsNotEmpty({ message: 'Date of joining is required' })
  @IsDateString({}, { message: 'Date of joining must be a valid ISO date string (YYYY-MM-DD)' })
  @MaxDate(new Date(), { message: 'Date of joining cannot be greater than today' })
  dateOfJoining: Date;

}