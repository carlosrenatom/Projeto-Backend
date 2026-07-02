import { AppDataSource } from "./data-source"
import { Produtos } from "./entities/Produto"
import { Grupos } from "./entities/Grupos"

AppDataSource.initialize().then(async () => {

    console.log("Inserindo um novo grupo no banco de dados...")
    const grupo = new Grupos()
    grupo.nome = "FRUTAS"
    await AppDataSource.manager.save(grupo)
    console.log("Salvo um novo grupo com id: " + grupo.codigo)

    console.log("Inserindo um novo produto no banco de dados...")
    const produto = new Produtos()
    produto.nome = "AMEIXA SECA"
    produto.grupo = grupo
    await AppDataSource.manager.save(produto)
    console.log("Salvo um novo produto com id: " + produto.codigo)

    console.log("Carregando produtos do banco de dados...")
    const produtos = await AppDataSource.manager.find(Produtos, {
        relations: {
        grupo: true,
        },
    })
    console.log("Produtos carregados: ", produtos)
    

}).catch(error => console.log(error))
