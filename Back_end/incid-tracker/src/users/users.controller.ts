import { Controller,Post,Get,Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('add')
    createUser(@Body() userData:any) {
        return this.usersService.createUser(userData);
    }
    @Get('all')
    getAllUsers() {
        return this.usersService.getAllUsers();
    }
    

}
