import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncidentsModule } from './incidents/incidents.module';
import { Users } from './users/Entities/Users.entity';
import { Incidents } from './incidents/Entities/Incidents.entity';
import { SupportModule } from './support/support.module';
import { ConnecProb } from './support/Entities/ConnecProb.entity';
import { MailerModule } from '@nestjs-modules/mailer';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'incid-tracker',
      entities: [Users, Incidents, ConnecProb],
      synchronize: true,
    }),
    MailerModule.forRoot({
    transport: {
    host: 'smtp.gmail.com', // Serveur de mail POUR GMAIL
    port: 587,
    auth: {
      user: 'wissaladrouj@gmail.com',
      pass: 'eyon johz hpzt dzbn',
    },
  },
  defaults: {
    from: '"Support IT Manager" <wissaladrouj@gmail.com>',
  },
  }),
    AuthModule, UsersModule, IncidentsModule, SupportModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
