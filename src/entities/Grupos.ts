import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm"
import { Produtos } from "./Produto";

@Entity("grupo")
export class Grupos {
    @PrimaryGeneratedColumn( {name: "GRU_COD"})
    codigo: number;

    @Column({name: "GRU_DES"})
    nome: string;

    @OneToMany(() => Produtos, produto => produto.grupo)
    produtos: Produtos[];
}