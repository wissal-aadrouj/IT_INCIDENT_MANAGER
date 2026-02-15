import { Controller,Post,Body } from '@nestjs/common';
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}
    @Post('login')
    login(@Body() user){
        return this.authService.authenticateUser(user);
    }
    @Post('changePassword')
    changePassword(@Body() passData){
        return this.authService.changeUserPassword(passData);
    }

}
