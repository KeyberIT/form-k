import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";
import { InputField } from "../ui/InputField";
import { CargarArchivo } from "../ui/CargarArchivo";

type SeccionPersonalProps = {
  register: UseFormRegister<FormSchemaType>;
  errors: FieldErrors<FormSchemaType>;
};

export const SeccionPersonal = ({ register, errors }: SeccionPersonalProps) => (
  <div className="space-y-6 p-6 bg-slate-800 rounded-xl">
    <h2 className="text-xl font-semibold text-white">Información Personal</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <InputField
        label="Nombre completo"
        name="nombreCompleto"
        register={register}
        error={errors.nombreCompleto}
        placeholder="Ej: Juan Pérez"
      />
      
      <InputField
        label="Correo electrónico"
        name="email"
        type="email"
        register={register}
        error={errors.email}
        placeholder="ejemplo@correo.com"
      />
      
      <InputField
        label="Fecha de nacimiento"
        name="fechaNacimiento"
        type="date"
        register={register}
        error={errors.fechaNacimiento}
      />
      
      <InputField
        label="Color favorito"
        name="colorFavorito"
        type="color"
        register={register}
        error={errors.colorFavorito}
        className="h-12"
      />
    </div>
    
    <div className="mt-4">
      <CargarArchivo
        label="Foto de perfil"
        name="fotoPerfil"
        register={register}
        error={errors.fotoPerfil}
        accept="image/*"
      />
      <p className="mt-1 text-xs text-slate-400">
        Formatos aceptados: JPG, PNG, WEBP (máx. 5MB)
      </p>
    </div>
    
    <div>
      <label
        htmlFor="biografia"
        className="block text-sm font-medium text-slate-300 mb-1"
      >
        Biografía
      </label>
      <textarea
        id="biografia"
        {...register("biografia")}
        rows={4}
        className="w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
        placeholder="Cuéntanos un poco sobre ti..."
      />
      {errors.biografia && (
        <p className="text-red-400 text-sm mt-1">
          {errors.biografia.message}
        </p>
      )}
    </div>
  </div>
);
