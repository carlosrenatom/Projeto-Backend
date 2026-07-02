import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm"
import { Grupos } from "./Grupos";

@Entity()
export class Produtos {
    @PrimaryGeneratedColumn({name: "PRO_COD"})
    codigo: number;

    @Column({name: "PRO_DES"})
    nome: string;

    @ManyToOne(() => Grupos, grupo => grupo.produtos)
    @JoinColumn({ name: "PRO_GRU" })
    grupo: Grupos;
}