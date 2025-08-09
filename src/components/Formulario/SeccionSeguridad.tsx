import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";
import { InputField } from "../ui/InputField";

type SeccionSeguridadProps = {
  register: UseFormRegister<FormSchemaType>;
  errors: FieldErrors<FormSchemaType>;
};

export const SeccionSeguridad = ({ register, errors }: SeccionSeguridadProps) => (
  <div className="space-y-6 p-6 bg-slate-800 rounded-xl">
    <h2 className="text-xl font-semibold text-white">Seguridad</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <InputField
        label="Contraseña"
        name="password"
        type="password"
        register={register}
        error={errors.password}
        placeholder="Mínimo 8 caracteres"
      />
      
      <InputField
        label="Confirmar contraseña"
        name="confirmarPassword"
        type="password"
        register={register}
        error={errors.confirmarPassword}
        placeholder="Vuelve a escribir tu contraseña"
      />
    </div>
    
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
        rows={3}
        className="w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
        placeholder="¿Algo más que quieras compartir con nosotros?"
      />
    </div>
    
    <div className="pt-2">
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id="aceptaTerminos"
            type="checkbox"
            {...register("aceptaTerminos")}
            className="h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 rounded focus:ring-cyan-500 focus:ring-offset-slate-800"
          />
        </div>
        <div className="ml-3 text-sm">
          <label htmlFor="aceptaTerminos" className="font-medium text-slate-300">
            Acepto los términos y condiciones y la política de privacidad
          </label>
          {errors.aceptaTerminos && (
            <p className="text-red-400 text-sm mt-1">
              {errors.aceptaTerminos.message}
            </p>
          )}
        </div>
      </div>
    </div>
  </div>
);
