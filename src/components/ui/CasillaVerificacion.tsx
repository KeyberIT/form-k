import type { FieldError, UseFormRegister } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";

type CasillaVerificacionProps = {
  label: string;
  name: keyof FormSchemaType;
  register: UseFormRegister<FormSchemaType>;
  error?: FieldError;
  className?: string;
};

export const CasillaVerificacion = ({
  label,
  name,
  register,
  error,
  className = "",
}: CasillaVerificacionProps) => (
  <div className={`flex items-start ${className}`}>
    <div className="flex items-center h-5">
      <input
        id={name}
        type="checkbox"
        {...register(name)}
        className="h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 rounded focus:ring-cyan-500 focus:ring-offset-slate-800"
      />
    </div>
    <div className="ml-3 text-sm">
      <label htmlFor={name} className="font-medium text-slate-300">
        {label}
      </label>
      {error && <p className="text-red-400 text-sm mt-1">{error.message}</p>}
    </div>
  </div>
);
