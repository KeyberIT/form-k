import type { FieldError, UseFormRegister } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";

type InputFieldProps = {
  label: string;
  name: keyof FormSchemaType;
  type?: string;
  placeholder?: string;
  register: UseFormRegister<FormSchemaType>;
  error?: FieldError;
  className?: string;
};

export const InputField = ({
  label,
  name,
  type = "text",
  placeholder = "",
  register,
  error,
  className = "",
}: InputFieldProps) => (
  <div className={className}>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-slate-300 mb-1"
    >
      {label}
    </label>
    <input
      id={name}
      type={type}
      {...register(name)}
      placeholder={placeholder}
      className={`w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all ${
        error ? "border-red-500" : ""
      }`}
    />
    {error && <p className="text-red-400 text-sm mt-1">{error.message}</p>}
  </div>
);
