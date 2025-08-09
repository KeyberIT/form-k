import type { FieldError, UseFormRegister } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";

type CargarArchivoProps = {
  label: string;
  name: keyof FormSchemaType;
  accept?: string;
  register: UseFormRegister<FormSchemaType>;
  error?: FieldError;
  className?: string;
};

export const CargarArchivo = ({
  label,
  name,
  accept = "image/*",
  register,
  error,
  className = "",
}: CargarArchivoProps) => (
  <div className={className}>
    <label
      className="block text-sm font-medium text-slate-300 mb-1"
      htmlFor={name}
    >
      {label}
    </label>
    <div className="mt-1 flex items-center">
      <label
        htmlFor={name}
        className="cursor-pointer bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white hover:bg-slate-600 transition-colors"
      >
        Seleccionar archivo
        <input
          id={name}
          type="file"
          accept={accept}
          className="hidden"
          {...register(name)}
        />
      </label>
      <span className="ml-3 text-sm text-slate-400">
        {error ? "Error: " + error.message : "Selecciona una imagen"}
      </span>
    </div>
    {error && <p className="text-red-400 text-sm mt-1">{error.message}</p>}
  </div>
);
