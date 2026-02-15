import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { Incidents } from './Entities/Incidents.entity';
import { customAlphabet } from 'nanoid';
import { UsersService } from '../users/users.service';
import { forwardRef, Inject } from '@nestjs/common';
@Injectable()
export class IncidentsService {
  constructor(
    @InjectRepository(Incidents)
    private readonly incidentsRepository: Repository<Incidents>,
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService
  ) {}

  async createIncident(Incidata: any) {
    const nanoid = customAlphabet('0123456789', 6);
    let generatedId = ''; // Initialisation pour corriger l'erreur TS
    let exists = true;

    // Boucle de vérification d'unicité
    while (exists) {
        generatedId = `#${nanoid()}`;
        // On attend (await) la réponse de la base de données
        const found = await this.incidentsRepository.findOne({ where: { id: generatedId } });
        if (!found) exists = false;
    }

    const newIncident = this.incidentsRepository.create({
        id: generatedId,
        titre: Incidata.titre,
        categorie: Incidata.categorie,
        description: Incidata.description,
        priorite: Incidata.priorite,
        createdBy: Incidata.createdBy,
        createdAt: new Date(), // Utilise l'objet Date
        assignedTo: null,
        status: "en cours",
    });

    return await this.incidentsRepository.save(newIncident);
}

   async filterIncidentsbyId(idUser:string){
        return await this.incidentsRepository.find({where:{createdBy:idUser}});
   }

   async filterIncidentsbyAssignedto(IDassignedTo:string){
        return await this.incidentsRepository.find({where:[{assignedTo:IDassignedTo},{status:"en cours"}]});
   }
    async getAllIncidents(){
        return await this.incidentsRepository.find();
    }

    async assignIncident(incidentId:string, technicianId:string){
        const incident=await this.incidentsRepository.findOne({where:{id:incidentId}});
        if(!incident){
            return {
                success:false,
                message:"Incident non trouvé"
            }
        }
        if(incident.assignedTo!==null){
            return {
                success:false,
                message:"Incident déjà assigné"
            }
        }

        await this.incidentsRepository.update({id:incidentId}, {status:"assigné", assignedTo:technicianId});
        await this.usersService.updateTechnicianStatus(technicianId);
        return {
            success:true,
            message:"Incident assigné avec succès"
        };
    }

    async checkTechnicianAvailability(technicianId:string){
        const assignedIncidents=await this.incidentsRepository.find({where:{assignedTo:technicianId, status:"assigné"}});
        return assignedIncidents.length === 0; // Retourne true si le technicien est disponible, sinon false
    }

    async resolveIncident(incidentId:string){
        console.log("ID de l'incident à résoudre:", incidentId); // Log pour vérifier la réception de l'ID
        const incident=await this.incidentsRepository.findOne({where:{id:incidentId}});
        if(!incident){
            return {
                success:false,
                message:"Incident non trouvé"
            }
        }
        await this.incidentsRepository.update({id:incidentId}, {status:"résolu"});
        if (incident.assignedTo) {
              await this.usersService.updateTechnicianStatus(incident.assignedTo);
             }
        return {
            success:true,
            message:"Incident résolu avec succès"
        };
    }}