import { Module ,forwardRef} from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './Entities/Users.entity';
import { IncidentsModule } from '../incidents/incidents.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
  imports: [TypeOrmModule.forFeature([Users]), forwardRef(() => IncidentsModule)],
})
export class UsersModule {}
