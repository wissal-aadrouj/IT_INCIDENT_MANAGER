import { Module } from '@nestjs/common';
import { SupportController } from './support.controller';
import { SupportService } from './support.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConnecProb } from './Entities/ConnecProb.entity';
import { UsersModule } from '../users/users.module';
@Module({

  controllers: [SupportController],
  providers: [SupportService],
  imports: [TypeOrmModule.forFeature([ConnecProb]), UsersModule],
})
export class SupportModule {}
