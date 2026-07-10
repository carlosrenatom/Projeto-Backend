import {z} from "zod"; 
 
const BasegrupoSchema = z.object({ 
  nome: z
  .string()
  .max(75, { message: "O nome do grupo deve ter no máximo 75 caracteres" })
  .min(1, { message: "O nome do grupo deve ter no mínimo 1 caracteres" })  
});