"use client";

import { useState } from "react";

const DIAPOSITIVAS = [
    {
        titulo: "1. Línea Mac (MacBook y iMac)",
        descripcion:
            "Computadoras personales diseñadas para productividad, diseño gráfico y desarrollo profesional con sistema operativo macOS.",
    },
    {
        titulo: "2. iPhone",
        descripcion:
            "El teléfono inteligente insignia de Apple, reconocido por su integración entre hardware, cámaras avanzadas y el sistema iOS.",
    },
    {
        titulo: "3. iPad",
        descripcion:
            "Tableta versátil que combina portabilidad con potencia para educación, ilustración digital y entretenimiento.",
    },
    {
        titulo: "4. Wearables (Apple Watch y AirPods)",
        descripcion:
            "Dispositivos enfocados en salud, actividad física y audio inalámbrico sincronizados en tiempo real.",
    },
];

export default function ProductosCarousel() {
    const [indice, setIndice] = useState(0);

    const anterior = () =>
        setIndice((prev) => (prev === 0 ? DIAPOSITIVAS.length - 1 : prev - 1));
    const siguiente = () =>
        setIndice((prev) => (prev === DIAPOSITIVAS.length - 1 ? 0 : prev + 1));

    return (
        <div className="bg-[#1d1d1f] text-white p-6 rounded-2xl flex flex-col justify-between shadow-md">
            <div>
                <div className="flex justify-between items-center text-xs text-gray-400 mb-4">
                    <span>Presentación interactiva</span>
                    <span>
            Diapositiva {indice + 1} de {DIAPOSITIVAS.length}
          </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                    {DIAPOSITIVAS[indice].titulo}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                    {DIAPOSITIVAS[indice].descripcion}
                </p>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-700">
                <button
                    onClick={anterior}
                    className="px-3 py-1.5 text-xs bg-zinc-800 hover:bg-zinc-700 rounded-lg transition cursor-pointer"
                >
                    ← Anterior
                </button>
                <button
                    onClick={siguiente}
                    className="px-3 py-1.5 text-xs bg-[#0071e3] hover:bg-[#0077ed] rounded-lg transition cursor-pointer"
                >
                    Siguiente →
                </button>
            </div>
        </div>
    );
}