import type { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import type { FormSchemaType } from "../../schemas/formSchema";
import { MenuDesplegable } from "../ui/MenuDesplegable";
import { OpcionesUnicas } from "../ui/OpcionesUnicas";

type SeccionPreferenciasProps = {
  register: UseFormRegister<FormSchemaType>;
  errors: FieldErrors<FormSchemaType>;
  watch: UseFormWatch<FormSchemaType>;
};

export const SeccionPreferencias = ({
  register,
  errors,
  watch,
}: SeccionPreferenciasProps) => {
  const disponeCarnet = watch("disponeCarnet");

  return (
    <div className="space-y-6 p-6 bg-slate-800 rounded-xl">
      <h2 className="text-xl font-semibold text-white">Preferencias</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MenuDesplegable
          label="País de residencia"
          name="pais"
          options={[
            { value: "españa", label: "España" },
            { value: "mexico", label: "México" },
            { value: "argentina", label: "Argentina" },
            { value: "otro", label: "Otro país" },
          ]}
          register={register}
          error={errors.pais}
        />
        
        <div>
          <OpcionesUnicas
            label="Género"
            name="genero"
            options={[
              { value: "hombre", label: "Hombre" },
              { value: "mujer", label: "Mujer" },
              { value: "otro", label: "Otro" },
            ]}
            register={register}
            error={errors.genero}
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Idiomas que hablas
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {["Español", "Inglés", "Francés", "Alemán", "Otros"].map((idioma) => (
            <div key={idioma} className="flex items-center">
              <input
                id={`idioma-${idioma}`}
                type="checkbox"
                value={idioma.toLowerCase()}
                {...register("idiomas")}
                className="h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 rounded focus:ring-cyan-500 focus:ring-offset-slate-800"
              />
              <label
                htmlFor={`idioma-${idioma}`}
                className="ml-2 text-sm text-slate-300"
              >
                {idioma}
              </label>
            </div>
          ))}
        </div>
        {errors.idiomas && (
          <p className="text-red-400 text-sm mt-1">{errors.idiomas.message}</p>
        )}
      </div>
      
      <div className="pt-2">
        <OpcionesUnicas
          label="¿Tienes carnet de conducir?"
          name="disponeCarnet"
          options={[
            { value: "si", label: "Sí" },
            { value: "no", label: "No" },
          ]}
          register={register}
          error={errors.disponeCarnet}
        />
        
        {disponeCarnet === "si" && (
          <div className="mt-4 pl-6">
            <input
              id="numeroCarnet"
              type="text"
              placeholder="Número de carnet"
              {...register("numeroCarnet")}
              className="w-full md:w-1/2 bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
            />
            {errors.numeroCarnet && (
              <p className="text-red-400 text-sm mt-1">
                {errors.numeroCarnet.message}
              </p>
            )}
          </div>
        )}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Hobbies (selecciona al menos uno)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {["Música", "Lectura", "Deportes", "Programación", "Cine"].map((hobby) => (
            <div key={hobby} className="flex items-center">
              <input
                id={`hobby-${hobby}`}
                type="checkbox"
                value={hobby}
                {...register("hobbies")}
                className="h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 rounded focus:ring-cyan-500 focus:ring-offset-slate-800"
              />
              <label
                htmlFor={`hobby-${hobby}`}
                className="ml-2 text-sm text-slate-300"
              >
                {hobby}
              </label>
            </div>
          ))}
        </div>
        {errors.hobbies && (
          <p className="text-red-400 text-sm mt-1">{errors.hobbies.message}</p>
        )}
      </div>
      
      <div className="pt-2">
        <div className="flex items-center">
          <input
            id="quiereSuscripcion"
            type="checkbox"
            {...register("quiereSuscripcion")}
            className="h-4 w-4 text-cyan-600 bg-slate-600 border-slate-500 rounded focus:ring-cyan-500 focus:ring-offset-slate-800"
          />
          <label
            htmlFor="quiereSuscripcion"
            className="ml-2 block text-sm text-slate-300"
          >
            Deseo suscribirme al boletín de noticias
          </label>
        </div>
      </div>
    </div>
  );
};
