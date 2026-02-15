import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';  
@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}
    authenticateUser(user:any){
        return this.usersService.login(user);
    } 
    changeUserPassword(passData:any){
        return this.usersService.changePassword(passData);
    }  
}
