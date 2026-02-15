import { PrimaryColumn,Column,Entity } from "typeorm";
@Entity('connecProb')
export class ConnecProb {
    @PrimaryColumn()
    id: string;
    @Column()
    email: string;
    @Column()
    description: string;
    @Column()
    statut: string;
    @Column()
    createdAt: Date;
}