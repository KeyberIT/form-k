import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { FormSchemaType } from "../../schemas/formSchema";
import { formSchema } from "../../schemas/formSchema";
import { SeccionPersonal } from "./SeccionPersonal";
import { SeccionPreferencias } from "./SeccionPreferencias";
import { SeccionSeguridad } from "./SeccionSeguridad";

export const FormularioCompleto = () => {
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
      disponeCarnet: "no",
    },
  });

  const onSubmit = async (data: FormSchemaType) => {
    // Simula una llamada a una API
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Muestra los datos en la consola
    console.log("Datos del formulario enviados:", data);
    
    // Muestra una alerta de éxito
    alert("¡Formulario enviado con éxito!");
    
    // Resetea el formulario
    reset();
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl shadow-cyan-500/20">
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Formulario de Evaluación React
        </h1>
        <p className="text-slate-400 mt-2">
          Completa todos los campos requeridos.
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <SeccionPersonal register={register} errors={errors} />
        
        <SeccionPreferencias 
          register={register} 
          errors={errors} 
          watch={watch} 
        />
        
        <SeccionSeguridad register={register} errors={errors} />
        
        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={() => reset()}
            className="mr-4 px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 border border-slate-600 rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-800 transition-colors"
            disabled={isSubmitting}
          >
            Limpiar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-6 py-2 text-sm font-medium text-white bg-cyan-600 border border-transparent rounded-md hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-800 transition-colors ${
              isSubmitting ? "opacity-75 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Enviando..." : "Enviar formulario"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormularioCompleto;
