import { z } from "zod";

// Constantes para la validación de archivos
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const formSchema = z
  .object({
    nombreCompleto: z
      .string()
      .min(3, { message: "El nombre debe tener al menos 3 caracteres." }),
    email: z
      .string()
      .email({ message: "Por favor, introduce un correo electrónico válido." }),
    fechaNacimiento: z
      .string()
      .refine((date) => new Date(date).toString() !== "Invalid Date", {
        message: "Por favor, introduce una fecha de nacimiento válida.",
      }),
    genero: z.enum(["hombre", "mujer", "otro"], {
      errorMap: () => ({ message: "Debes seleccionar un género." }),
    }),
    pais: z.enum(["españa", "mexico", "argentina", "otro"], {
      errorMap: () => ({ message: "Debes seleccionar un país." }),
    }),
    idiomas: z.array(z.string()).nonempty({
      message: "Debes seleccionar al menos un idioma.",
    }),
    fotoPerfil: z
      .any()
      .refine(
        (files) => files?.length === 1,
        "La foto de perfil es obligatoria."
      )
      .refine(
        (files) => files?.[0]?.size <= MAX_FILE_SIZE,
        `El tamaño máximo del archivo es 5MB.`
      )
      .refine(
        (files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
        "Solo se aceptan formatos .jpg, .jpeg, .png y .webp."
      ),
    biografia: z
      .string()
      .max(300, "La biografía no puede exceder los 300 caracteres.")
      .optional(),
    aceptaTerminos: z.literal(true, {
      errorMap: () => ({
        message: "Debes aceptar los términos y condiciones para continuar.",
      }),
    }),
    disponeCarnet: z.enum(["si", "no"]),
    numeroCarnet: z.string().optional(),
    hobbies: z.array(z.string()).nonempty({
      message: "Debes seleccionar al menos un hobby.",
    }),
    colorFavorito: z.string(),
    quiereSuscripcion: z.boolean().optional(),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres."),
    confirmarPassword: z.string(),
    comentariosAdicionales: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmarPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmarPassword"],
  })
  .refine(
    (data) => {
      if (data.disponeCarnet === "si") {
        return data.numeroCarnet && data.numeroCarnet.length > 0;
      }
      return true;
    },
    {
      message: "El número de carnet es obligatorio si tienes carnet.",
      path: ["numeroCarnet"],
    }
  );

export type FormSchemaType = z.infer<typeof formSchema>;
