import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  email: z.string().min(1, "El correo electrónico es requerido").email("Correo electrónico inválido"),
  phone: z.string().optional(),
  message: z.string().optional(),
  honeypot: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
