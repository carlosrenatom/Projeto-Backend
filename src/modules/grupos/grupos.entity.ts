import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm"
import { ProdutosEntity } from "../produtos/produtos.entity"

@Entity("grupo")
export class GruposEntity {
    @PrimaryGeneratedColumn( {type: "int", name: "GRU_COD"})
    codigo!: number;

    @Column({type: "string",name: "GRU_DES"})
    nome!: string;

    @OneToMany(() => ProdutosEntity, (produto: ProdutosEntity) => produto.grupo)
    produtos!: ProdutosEntity[];
}