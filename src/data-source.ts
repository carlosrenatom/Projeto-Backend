import "reflect-metadata"
import { DataSource } from "typeorm"
import { ProdutosEntity } from "./modules/produtos/produtos.entity"
import { GruposEntity } from "./modules/grupos/grupos.entity"

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "password",
    database: "typeorm",
    synchronize: false,
    logging: false,
    entities: [ProdutosEntity, GruposEntity],
    migrations: [],
    subscribers: [],
})
