import { PrimaryColumn,Column,Entity,ManyToOne,JoinColumn } from "typeorm";
import { Users } from "src/users/Entities/Users.entity";
@Entity('incidents')
export class Incidents {
    @PrimaryColumn()
    id: string;
    @Column({ type: 'varchar', length: 25 })
    titre: string;
    @Column()
    categorie: string;
    @Column({ type: 'text' })
    description: string;
    @Column()
    priorite: string;
    @Column()
    createdBy: string;
    @Column()
    createdAt: Date;
    @Column({ nullable: true })
    assignedTo: string | null;
    @Column()
    status: string;
    // Relation avec le créateur (Client)
    @ManyToOne(() => Users, (user) => user.incidentsCrees)
    @JoinColumn({ name: 'createdBy' }) // On lie la relation à la colonne existante
    creator: Users;

    // Relation avec le technicien (si assigné)
    @ManyToOne(() => Users, (user) => user.incidentsTraites)
    @JoinColumn({ name: 'assignedTo' }) // On lie la relation à la colonne existante
    technicien: Users;

}