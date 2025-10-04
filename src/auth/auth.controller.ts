import { Body, Controller, Post } from '@nestjs/common';
import { UserDto } from './dto/createuser.dto';
import { signupSchema } from './dto/signUp.schema';
@Controller('auth')
export class AuthController {
    @Post('signup')
    signup(@Body() user:UserDto){
        try{
            signupSchema.parse(user)
            console.log(user)
        }
        catch(e){
            console.log(e)
        }
    }
}
