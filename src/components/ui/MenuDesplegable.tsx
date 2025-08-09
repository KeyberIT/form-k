import type { FieldError, UseFormRegister } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";

type MenuDesplegableProps = {
  label: string;
  name: keyof FormSchemaType;
  options: { value: string; label: string }[];
  register: UseFormRegister<FormSchemaType>;
  error?: FieldError;
  className?: string;
};

export const MenuDesplegable = ({
  label,
  name,
  options,
  register,
  error,
  className = "",
}: MenuDesplegableProps) => (
  <div className={className}>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-slate-300 mb-1"
    >
      {label}
    </label>
    <select
      id={name}
      {...register(name)}
      className={`w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all ${
        error ? "border-red-500" : ""
      }`}
    >
      <option value="">Selecciona una opción</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {error && <p className="text-red-400 text-sm mt-1">{error.message}</p>}
  </div>
);
