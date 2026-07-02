import "reflect-metadata"
import { DataSource } from "typeorm"
import { Produtos } from "./entities/Produto"
import { Grupos } from "./entities/Grupos"

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "127.0.0.1",
    port: 3307,
    username: "carlos",
    password: "carlos",
    database: "backend",
    synchronize: true,
    logging: false,
    entities: [Produtos, Grupos],
    migrations: [],
    subscribers: [],
})
