import type { FieldError, UseFormRegister } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";

type RadioGroupFieldProps = {
  label: string;
  name: keyof FormSchemaType;
  options: { value: string; label: string }[];
  register: UseFormRegister<FormSchemaType>;
  error?: FieldError;
  className?: string;
};

export const RadioGroupField = ({
  label,
  name,
  options,
  register,
  error,
  className = "",
}: RadioGroupFieldProps) => (
  <div className={className}>
    <span className="block text-sm font-medium text-slate-300 mb-2">
      {label}
    </span>
    <div className="space-y-2">
      {options.map((option) => (
        <div key={option.value} className="flex items-center">
          <input
            id={`${name}-${option.value}`}
            type="radio"
            value={option.value}
            {...register(name)}
            className="h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 focus:ring-cyan-500 focus:ring-offset-slate-800"
          />
          <label
            htmlFor={`${name}-${option.value}`}
            className="ml-2 block text-sm text-slate-300"
          >
            {option.label}
          </label>
        </div>
      ))}
    </div>
    {error && <p className="text-red-400 text-sm mt-1">{error.message}</p>}
  </div>
);
