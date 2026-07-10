import {z} from "zod"; 
 
const BaseprodutoSchema = z.object({ 
  descricao: z
  .string()
  .max(150, { message: "A descrição deve ter no máximo 150 caracteres" })
  .min(1, { message: "A descrição deve ter no mínimo 1 caracteres" })  
});