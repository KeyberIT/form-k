import React from "react";
import { useForm } from "react-hook-form"; // 'SubmitHandler' eliminado para mayor compatibilidad
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// --- Esquema de Validación con Zod ---
// Define las reglas de validación para cada campo del formulario.

// Constantes para la validación de archivos
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const formSchema = z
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
  // Refinamiento para la confirmación de contraseña
  .refine((data) => data.password === data.confirmarPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmarPassword"], // Asigna el error al campo de confirmación
  })
  // Refinamiento para la validación condicional del número de carnet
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

// --- Inferencia del tipo del formulario a partir del esquema ---
type FormSchemaType = z.infer<typeof formSchema>;

// --- Opciones para los campos de selección ---
const paises = ["España", "México", "Argentina", "Otro"];
const idiomas = ["Español", "Inglés", "Francés", "Alemán", "Otros"];
const hobbies = ["Música", "Lectura", "Deportes", "Programación", "Cine"];

// --- Componente Principal del Formulario ---
export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      colorFavorito: "#000000",
      idiomas: [],
      hobbies: [],
      disponeCarnet: "no", // Valor por defecto para el radio button
    },
  });

  // Observa el valor del campo 'disponeCarnet' para renderizado condicional
  const disponeCarnetValue = watch("disponeCarnet");

  // --- Manejador del envío del formulario ---
  // Se define el tipo de 'data' directamente aquí.
  const onSubmit = async (data: FormSchemaType) => {
    // Simula una llamada a una API
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Muestra los datos en la consola
    console.log("Datos del formulario enviados:", data);

    // Muestra una alerta de éxito (en una app real, usarías un toast o similar)
    alert("¡Formulario enviado con éxito!");

    // Resetea el formulario a sus valores iniciales
    reset();
  };

  // --- Clases de Tailwind reutilizables ---
  const inputClasses =
    "w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all";
  const checkboxRadioClasses =
    "h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 rounded focus:ring-cyan-500 focus:ring-offset-slate-800";
  const errorClasses = "text-red-400 text-sm mt-1";

  // --- Estructura JSX del componente ---
  return (
    <div className="bg-slate-900 min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      {/* Estilos para la animación. Se inyectan directamente en el DOM. */}
      <style>
        {`
          .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
      <div className="w-full max-w-3xl bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl shadow-cyan-500/20">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Formulario de Evaluación React
          </h1>
          <p className="text-slate-400 mt-2">
            Completa todos los campos requeridos.
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Campo: Nombre Completo */}
          <div>
            <label
              htmlFor="nombreCompleto"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Nombre completo
            </label>
            <input
              id="nombreCompleto"
              type="text"
              {...register("nombreCompleto")}
              className={inputClasses}
            />
            {errors.nombreCompleto && (
              <p className={errorClasses}>{errors.nombreCompleto.message}</p>
            )}
          </div>

          {/* Campo: Correo Electrónico */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className={inputClasses}
            />
            {errors.email && (
              <p className={errorClasses}>{errors.email.message}</p>
            )}
          </div>

          {/* Campo: Fecha de Nacimiento */}
          <div>
            <label
              htmlFor="fechaNacimiento"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Fecha de nacimiento
            </label>
            <input
              id="fechaNacimiento"
              type="date"
              {...register("fechaNacimiento")}
              className={inputClasses}
            />
            {errors.fechaNacimiento && (
              <p className={errorClasses}>{errors.fechaNacimiento.message}</p>
            )}
          </div>

          {/* Campo: Género */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Género
            </label>
            <div className="flex items-center space-x-4">
              {["hombre", "mujer", "otro"].map((g) => (
                <div key={g} className="flex items-center">
                  <input
                    id={`genero-${g}`}
                    type="radio"
                    value={g}
                    {...register("genero")}
                    className={checkboxRadioClasses}
                  />
                  <label
                    htmlFor={`genero-${g}`}
                    className="ml-2 text-sm text-slate-200 capitalize"
                  >
                    {g}
                  </label>
                </div>
              ))}
            </div>
            {errors.genero && (
              <p className={errorClasses}>{errors.genero.message}</p>
            )}
          </div>

          {/* Campo: País de Residencia */}
          <div>
            <label
              htmlFor="pais"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              País de residencia
            </label>
            <select id="pais" {...register("pais")} className={inputClasses}>
              <option value="">Selecciona un país...</option>
              {paises.map((p) => (
                <option key={p} value={p.toLowerCase()}>
                  {p}
                </option>
              ))}
            </select>
            {errors.pais && (
              <p className={errorClasses}>{errors.pais.message}</p>
            )}
          </div>

          {/* Campo: Idiomas que hablas */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Idiomas que hablas
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {idiomas.map((lang) => (
                <div key={lang} className="flex items-center">
                  <input
                    id={`idioma-${lang}`}
                    type="checkbox"
                    value={lang.toLowerCase()}
                    {...register("idiomas")}
                    className={checkboxRadioClasses}
                  />
                  <label
                    htmlFor={`idioma-${lang}`}
                    className="ml-2 text-sm text-slate-200"
                  >
                    {lang}
                  </label>
                </div>
              ))}
            </div>
            {errors.idiomas && (
              <p className={errorClasses}>{errors.idiomas.message}</p>
            )}
          </div>

          {/* Campo: Foto de Perfil */}
          <div>
            <label
              htmlFor="fotoPerfil"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Foto de perfil
            </label>
            <input
              id="fotoPerfil"
              type="file"
              {...register("fotoPerfil")}
              accept="image/*"
              className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-cyan-600 file:text-white hover:file:bg-cyan-700 file:cursor-pointer transition-colors"
            />
            {errors.fotoPerfil && (
              <p className={errorClasses}>
                {errors.fotoPerfil.message as string}
              </p>
            )}
          </div>

          {/* Campo: Biografía Corta */}
          <div>
            <label
              htmlFor="biografia"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Biografía corta (opcional)
            </label>
            <textarea
              id="biografia"
              {...register("biografia")}
              rows={4}
              className={inputClasses}
              placeholder="Máximo 300 caracteres..."
            ></textarea>
            {errors.biografia && (
              <p className={errorClasses}>{errors.biografia.message}</p>
            )}
          </div>

          {/* Campo: Dispones de carnet de conducir? */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              ¿Dispones de carnet de conducir?
            </label>
            <div className="flex items-center space-x-4">
              {["si", "no"].map((val) => (
                <div key={val} className="flex items-center">
                  <input
                    id={`carnet-${val}`}
                    type="radio"
                    value={val}
                    {...register("disponeCarnet")}
                    className={checkboxRadioClasses}
                  />
                  <label
                    htmlFor={`carnet-${val}`}
                    className="ml-2 text-sm text-slate-200 capitalize"
                  >
                    {val}
                  </label>
                </div>
              ))}
            </div>
            {errors.disponeCarnet && (
              <p className={errorClasses}>{errors.disponeCarnet.message}</p>
            )}
          </div>

          {/* Campo Condicional: Número de Carnet */}
          {disponeCarnetValue === "si" && (
            <div className="animate-fade-in">
              <label
                htmlFor="numeroCarnet"
                className="block text-sm font-medium text-slate-300 mb-1"
              >
                Número de carnet
              </label>
              <input
                id="numeroCarnet"
                type="text"
                {...register("numeroCarnet")}
                className={inputClasses}
              />
              {errors.numeroCarnet && (
                <p className={errorClasses}>{errors.numeroCarnet.message}</p>
              )}
            </div>
          )}

          {/* Campo: Hobbies */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Hobbies
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {hobbies.map((hobby) => (
                <div key={hobby} className="flex items-center">
                  <input
                    id={`hobby-${hobby}`}
                    type="checkbox"
                    value={hobby.toLowerCase()}
                    {...register("hobbies")}
                    className={checkboxRadioClasses}
                  />
                  <label
                    htmlFor={`hobby-${hobby}`}
                    className="ml-2 text-sm text-slate-200"
                  >
                    {hobby}
                  </label>
                </div>
              ))}
            </div>
            {errors.hobbies && (
              <p className={errorClasses}>{errors.hobbies.message}</p>
            )}
          </div>

          {/* Campo: Color Favorito */}
          <div>
            <label
              htmlFor="colorFavorito"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Color favorito
            </label>
            <input
              id="colorFavorito"
              type="color"
              {...register("colorFavorito")}
              className="h-10 w-full p-1 bg-slate-700 border border-slate-600 rounded-md cursor-pointer"
            />
            {errors.colorFavorito && (
              <p className={errorClasses}>{errors.colorFavorito.message}</p>
            )}
          </div>

          {/* Campo: Contraseña */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              className={inputClasses}
            />
            {errors.password && (
              <p className={errorClasses}>{errors.password.message}</p>
            )}
          </div>

          {/* Campo: Confirmación de Contraseña */}
          <div>
            <label
              htmlFor="confirmarPassword"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Confirmación de contraseña
            </label>
            <input
              id="confirmarPassword"
              type="password"
              {...register("confirmarPassword")}
              className={inputClasses}
            />
            {errors.confirmarPassword && (
              <p className={errorClasses}>{errors.confirmarPassword.message}</p>
            )}
          </div>

          {/* Campo: Comentarios Adicionales */}
          <div>
            <label
              htmlFor="comentariosAdicionales"
              className="block text-sm font-medium text-slate-300 mb-1"
            >
              Comentarios adicionales (opcional)
            </label>
            <textarea
              id="comentariosAdicionales"
              {...register("comentariosAdicionales")}
              rows={4}
              className={inputClasses}
              placeholder="Añade cualquier otro comentario aquí..."
            ></textarea>
          </div>

          {/* Checkbox: Suscripción al boletín */}
          <div className="flex items-center">
            <input
              id="quiereSuscripcion"
              type="checkbox"
              {...register("quiereSuscripcion")}
              className={checkboxRadioClasses}
            />
            <label
              htmlFor="quiereSuscripcion"
              className="ml-2 text-sm text-slate-300"
            >
              ¿Quieres suscribirte al boletín?
            </label>
          </div>

          {/* Checkbox: Términos y Condiciones */}
          <div className="flex items-start">
            <input
              id="aceptaTerminos"
              type="checkbox"
              {...register("aceptaTerminos")}
              className={`${checkboxRadioClasses} mt-1`}
            />
            <label
              htmlFor="aceptaTerminos"
              className="ml-2 text-sm text-slate-300"
            >
              Acepto los{" "}
              <a
                href="#"
                className="font-medium text-cyan-400 hover:text-cyan-300"
              >
                términos y condiciones
              </a>
              .
            </label>
          </div>
          {errors.aceptaTerminos && (
            <p className={`${errorClasses} -mt-4`}>
              {errors.aceptaTerminos.message}
            </p>
          )}

          {/* Botón de Envío */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-800 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors duration-300"
            >
              {isSubmitting ? "Enviando..." : "Enviar Evaluación"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
