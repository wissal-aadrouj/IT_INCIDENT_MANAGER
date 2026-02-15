import {PrimaryColumn, Column, Entity,OneToMany} from 'typeorm';
import { Incidents } from 'src/incidents/Entities/Incidents.entity';
@Entity('users')
export class Users {
    @PrimaryColumn()
    id:string;
    @Column()
    nom:string;
    @Column()
    prenom:string;
    @Column()
    password:string;
    @Column()
    role:string;
    @Column({unique:true})
    email:string;
    @Column({ 
        type: 'varchar', 
        nullable: true, // Permet de ne pas avoir de valeur pour les clients/admins
        default: null 
    })
    statusTechnicien: string; // 'libre' ou 'occupé'
    @Column({default:true})
    mustChangePassword:boolean;

    @OneToMany(() => Incidents, (incident) => incident.creator)
    incidentsCrees: Incidents[];

    @OneToMany(() => Incidents, (incident) => incident.technicien)
    incidentsTraites: Incidents[];
}
