import React from "react";
import { FormularioCompleto } from "./components/Formulario/FormularioCompleto";

// --- Componente Principal de la Aplicación ---
// Este componente es el punto de entrada principal de la aplicación.
// Se encarga de renderizar el formulario dentro de un contenedor con estilos.

export default function App() {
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
      
      {/* Componente de formulario modular */}
      <FormularioCompleto />
    </div>
  );
}