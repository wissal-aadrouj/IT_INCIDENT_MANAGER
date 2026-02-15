import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ConnecProb } from './Entities/ConnecProb.entity';
import { customAlphabet } from 'nanoid';
import { MailerService } from '@nestjs-modules/mailer';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
@Injectable()
export class SupportService {
    constructor(
        @InjectRepository(ConnecProb)
        private connecProbRepository: Repository<ConnecProb>,
        private usersService: UsersService,
        private mailerService: MailerService

    ) {}
    async sendProblemConnec(problemData:any){
        const nanoid = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 10);
        const generatedId = nanoid();
        const newProblem = this.connecProbRepository.create({
            id: generatedId,
            email:problemData.email,
            description:problemData.description,
            statut: "en cours",
            createdAt: new Date()
        });
        await this.connecProbRepository.save(newProblem);
    }

    async getAllConnectionAlerts(){
        return await this.connecProbRepository.find();
    }
    async resolveConnectionAlert(alertdata:any){
        const alert=await this.connecProbRepository.update({id:alertdata.idalert}, {statut:"résolu"});
        this.mailerService.sendMail({
            to: alertdata.email,
            subject: 'Alerte de connexion résolue',
            text: `Bonjour ${alertdata.email},\n\nVotre alerte de connexion a été résolue.\n\nCordialement,\nL'équipe IT Manager`,
        });
    }

    async sendTemporaryPassword(problemData){
        const user=await this.usersService.findUserByEmail(problemData.email);
        if(!user){
            return {
                success:false,
                message:"utilisateur non trouvé, veuillez vérifier l'email saisi"
            }
        }
        const nanoid = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 8);
        const tempPassword = nanoid();
        await this.mailerService.sendMail({
            to: user.email,
            subject: 'Mot de passe temporaire',
            text: `Bonjour ${user.prenom},\n\nVotre mot de passe temporaire est: ${tempPassword}\n\nVeuillez vous connecter et changer votre mot de passe dès que possible.\n\nCordialement,\nL'équipe IT Manager`,
        });
        const hash=await bcrypt.genSalt(10);
        const hashedTempPass=await bcrypt.hash(tempPassword,hash);
        await this.usersService.updateUserPassword(user.id,hashedTempPass);
        await this.usersService.updatemustChangePassword(user.id);
        return {
            success:true,
            message:"mot de passe temporaire envoyé par email"
        };
    }
    }