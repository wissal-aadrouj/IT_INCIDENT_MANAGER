import { forwardRef, Module } from '@nestjs/common';
import { IncidentsController } from './incidents.controller';
import { IncidentsService } from './incidents.service';
import {TypeOrmModule} from "@nestjs/typeorm";
import { Incidents } from './Entities/Incidents.entity';
import { UsersModule } from '../users/users.module';
@Module({
  imports: [TypeOrmModule.forFeature([Incidents]), forwardRef(() => UsersModule)],
  exports: [IncidentsService],
  controllers: [IncidentsController],
  providers: [IncidentsService]
})
export class IncidentsModule {}
