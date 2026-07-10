import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm"
import { GruposEntity } from "../grupos/grupos.entity"

@Entity()
export class ProdutosEntity {
    @PrimaryGeneratedColumn({name: "PRO_COD"})
    codigo!: number;

    @Column({name: "PRO_DES"})
    nome!: string;

    @ManyToOne(() => GruposEntity, (grupo: GruposEntity) => grupo.produtos)
    @JoinColumn({ name: "PRO_GRU" })
    grupo!: GruposEntity;
}