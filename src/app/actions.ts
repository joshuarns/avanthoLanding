"use server";

import { z } from "zod";

const contactSchema = z.object({
  nombre: z.string().trim().min(1, "Por favor, rellena este campo."),
  email: z.email("La dirección de correo electrónico que has introducido no es válida."),
  telefono: z
    .string()
    .trim()
    .regex(/^[\d\s()+-]{8,20}$/, "El número de teléfono no es válido."),
  mensaje: z.string().trim().max(2000).optional(),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof contactSchema>, string>>;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    nombre: formData.get("nombre"),
    email: formData.get("email"),
    telefono: formData.get("telefono"),
    mensaje: formData.get("mensaje") ?? undefined,
  });

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[key] ??= issue.message;
    }
    return {
      status: "error",
      message: "Uno o más campos tienen un error. Por favor, revísalos e inténtalo de nuevo.",
      errors,
    };
  }

  // TODO: conectar con el CRM / servicio de correo (p. ej. Resend, HubSpot, webhook).
  console.info("[contacto] nuevo lead", parsed.data);

  return { status: "success", message: "Gracias por tu mensaje. Ha sido enviado." };
}
