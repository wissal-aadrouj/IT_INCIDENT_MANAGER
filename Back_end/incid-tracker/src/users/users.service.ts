import { Injectable} from '@nestjs/common';
import { OnModuleInit } from '@nestjs/common';
import { Users } from '../users/Entities/Users.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import {nanoid} from 'nanoid'; 
import { customAlphabet } from 'nanoid'; 
import * as bcrypt from 'bcrypt';
import { MailerService } from '@nestjs-modules/mailer';
import { IncidentsService } from 'src/incidents/incidents.service'; 
import { forwardRef, Inject } from '@nestjs/common';
@Injectable()
export class UsersService implements OnModuleInit {
    constructor(
        @InjectRepository(Users)
        private usersRepository: Repository<Users>,
        private mailerService: MailerService,
        @Inject(forwardRef(() => IncidentsService))
        private incidentsService: IncidentsService
    ) {}
    //OnModuleInit methode s'execute automatiquement au démarrage de l'application
    async onModuleInit(){
        const count=await this.usersRepository.count();
         if(count===0){
            await this.createTestUsers();
         }

    }

    async createTestUsers(){
    const nanoid = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 8);
    const password = nanoid(10);
    

    const generatedId = `#${nanoid()}`; 
    
    const hash = await bcrypt.genSalt(10);
    const hachedAdminPass = await bcrypt.hash(password, hash);

    console.log("id généré:", generatedId); 
    console.log("Mot de passe admin généré:", password);

    const admin = this.usersRepository.create({
        id: generatedId, 
        nom: 'AADROUJ',
        prenom: 'Wissal',
        email: 'admin@entreprise.com',
        password: hachedAdminPass,
        role: 'admin',
        mustChangePassword: false,
        statusTechnicien:"____"
    });

    await this.usersRepository.save(admin);
}



    async login(user: any) {
        console.log("User dans users service:",user);

        const FoundUser=await this.usersRepository.findOne({where:{ id:user.id}});
        if(!FoundUser){
            console.log("Utilisateur non trouvé");
            return {
                success:false,
                message:"identifiant ou mot de passe incorrect"
                
            }
        }
        const isEqual= await bcrypt.compare(user.password,FoundUser.password);
        console.log("isEqual:",isEqual);
        if(isEqual){
            return{
            success:true,
            message:"connexion effectuée avec succés",
            user:FoundUser
        }
        }
        return {
                success:false,
                message:"identifiant ou mot de passe incorrect"
                
            }
    }

    async changePassword(passData:any){
        const user=await this.usersRepository.findOne({where:{id:passData.id}});
        if(!user){
            return {
                success:false,
                message:"utilisateur non trouvé"
            }
        }
        const isEqual= await bcrypt.compare(passData.oldPassword,user.password);
        if(!isEqual){
            return {
                success:false,
                message:"ancien mot de passe incorrect"
            }
        }
        const hash=await bcrypt.genSalt(10);
        const hashedNewPass=await bcrypt.hash(passData.newPassword,hash);
        
        // 4. Utilisation de UPDATE (Instruction directe)
    // Syntaxe : update(critère_de_recherche, { champs_à_modifier })
     await this.usersRepository.update(passData.id, { 
        password: hashedNewPass,
        mustChangePassword: false 
    });
        return {
            success:true,
            message:"mot de passe mis à jour avec succès"
        };


    }

    async createUser(userData:any){


        const emailExists = await this.usersRepository.findOne({ where: { email: userData.email } });
        if (emailExists) {
            return{
            success:false,
            message:"Cet email est déjà utilisé par un autre compte.",
            }
         }


         const nanoid = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', 8);
            let generatedId = ''; // Initialisation
            let exists = true;
        
            // Boucle de vérification d'unicité
            while (exists) {
                generatedId = `#${nanoid()}`;
                const found = await this.usersRepository.findOne({ where: { id: generatedId } });
                if (!found) exists = false;
            }
            const password=nanoid(10);
            console.log("ID généré:",generatedId);
            console.log("Mot de passe généré:",password);
            const hash=await bcrypt.genSalt(10);
            const hashedPass=await bcrypt.hash(password,hash);
            const newUser=this.usersRepository.create({
                id:generatedId,
                nom:userData.nom,
                prenom:userData.prenom,
                email:userData.email,
                password:hashedPass,
                role:userData.role,
                statusTechnicien:userData.statusTechnicien || '____',
                mustChangePassword:true
            });
            await this.usersRepository.save(newUser);
            await this.mailerService.sendMail({
                to: userData.email,
                subject: 'Création de votre compte IT Manager',
                text: `Bonjour ${userData.prenom},\n\nVotre compte a été créé avec succès.\n\nIdentifiant: ${generatedId}\nMot de passe temporaire: ${password}\n\nVeuillez vous connecter et changer votre mot de passe dès que possible.\n\nCordialement,\nL'équipe IT Manager`,
            });
     return {
        success:true,
        message:"Utilisateurs crée avec succés ",
      }
    }
    
    async getAllUsers(){
        return await this.usersRepository.find();
    }

    async findUserByEmail(email:string){
        return await this.usersRepository.findOne({where:{email:email}});
    }

    async updatemustChangePassword(id:string){
        await this.usersRepository.update(id, { mustChangePassword: true });
    }

    async updateUserPassword(id:string,hashedPassword:string){
        await this.usersRepository.update(id, { password: hashedPassword });
    }
    async findTechnicianByStatus(status:string){
        const tech=await this.usersRepository.findOne({where:{role:'technicien', statusTechnicien:status}});
        if(!tech){
            return {
                success:false,
                message:"Aucun technicien disponible pour le moment"
            }
        }
        return {
            success:true,
            message:"Technicien trouvé",
            user:tech
        };
    }

    async updateTechnicianStatus(id:string){
      const check= await this.incidentsService.checkTechnicianAvailability(id);
        await this.usersRepository.update(id, { statusTechnicien: check ? 'libre' : 'occupé' });
    }
}