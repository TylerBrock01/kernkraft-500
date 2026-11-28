import type { Metadata } from "next";
import PageBanner from "@/app/apple/_components/PageBanner";

export const metadata: Metadata = {
    title: "Innovación",
};

const BANNER_INNOVACION = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="1200" height="400">
    <rect width="1200" height="400" fill="#09090b"/>
    <g stroke="#0071e3" stroke-opacity="0.35" stroke-width="2" fill="none">
      <path d="M100 100 H 450 V 200 H 750 V 120 H 1100"/>
      <path d="M150 300 H 500 V 220 H 820 V 310 H 1080"/>
      <rect x="520" y="130" width="160" height="140" rx="18" stroke-width="4"/>
    </g>
  </svg>`
)}`;

export default function InnovacionPage() {
    return (
        <div>
            {/* Banner con imagen */}
            <PageBanner
                titulo="Innovación y Tecnología"
                subtitulo="Subtema 3"
                imagenSrc={BANNER_INNOVACION}
            />

            {/* Sección 1: Texto y vínculos oficiales (Fondo blanco) */}
            <section className="w-full bg-white py-14 px-6">
                <div className="max-w-5xl mx-auto space-y-4 text-gray-700 leading-relaxed">
                    <p>
                        Uno de los pilares estratégicos de Apple es el diseño propio de sus
                        procesadores bajo la arquitectura <strong>Apple Silicon</strong> (series A y
                        M). Al integrar CPU, GPU, Neural Engine y memoria unificada en un solo chip,
                        la compañía logró mejorar drásticamente el rendimiento energético.
                    </p>
                    <p className="text-sm text-gray-600 pt-2">
                        Conoce más sobre sus estándares de ingeniería, protección de datos y
                        sostenibilidad en las páginas oficiales de{" "}
                        <a
                            href="https://www.apple.com/mx/privacy/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            Privacidad en Apple
                        </a>{" "}
                        y{" "}
                        <a
                            href="https://www.apple.com/mx/environment/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            Apple y el Medio Ambiente
                        </a>
                        .
                    </p>
                </div>
            </section>

            {/* Sección 2: Multimedia con color de sección personalizado (bg-slate-100) */}
            <section className="w-full bg-slate-100 border-t border-slate-200 py-14 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <h2 className="text-sm font-semibold text-gray-800 mb-3">
                            Arquitectura de Chip Apple Silicon
                        </h2>
                        <img
                            src={`data:image/svg+xml;utf8,${encodeURIComponent(
                                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240">
                  <rect width="420" height="240" rx="14" fill="#18181b"/>
                  <rect x="120" y="35" width="180" height="170" rx="16" fill="#27272a" stroke="#0071e3" stroke-width="3"/>
                  <text x="210" y="80" fill="#ffffff" font-family="Arial" font-size="16" font-weight="bold" text-anchor="middle">APPLE SILICON</text>
                  <rect x="140" y="98" width="65" height="35" rx="6" fill="#0071e3"/>
                  <text x="172" y="120" fill="#ffffff" font-family="Arial" font-size="11" font-weight="bold" text-anchor="middle">CPU</text>
                  <rect x="215" y="98" width="65" height="35" rx="6" fill="#0284c7"/>
                  <text x="247" y="120" fill="#ffffff" font-family="Arial" font-size="11" font-weight="bold" text-anchor="middle">GPU</text>
                  <rect x="140" y="143" width="140" height="35" rx="6" fill="#3f3f46"/>
                  <text x="210" y="165" fill="#e4e4e7" font-family="Arial" font-size="11" text-anchor="middle">Neural Engine + Memoria</text>
                </svg>`
                            )}`}
                            alt="Diagrama de procesador Apple Silicon"
                            className="w-full rounded-xl"
                        />
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                        <div>
              <span className="text-xs font-semibold text-[#0071e3] uppercase block mb-2">
                Documento de referencia
              </span>
                            <h3 className="text-lg font-bold text-[#1d1d1f] mb-3">
                                Ficha Técnica: Pilares de Diseño
                            </h3>
                            <ul className="text-sm text-gray-700 space-y-2.5 list-disc pl-5">
                                <li>
                                    <strong>Integración Hardware-Software:</strong> Sistemas operativos
                                    optimizados exclusivamente para componentes propios.
                                </li>
                                <li>
                                    <strong>Seguridad en el dispositivo:</strong> Procesamiento local de
                                    datos biométricos mediante <em>Secure Enclave</em>.
                                </li>
                                <li>
                                    <strong>Materiales reciclados:</strong> Uso de aluminio, tierras raras
                                    y cobalto 100% reciclados en componentes clave.
                                </li>
                            </ul>
                        </div>
                        <p className="text-xs text-gray-400 mt-4 pt-3 border-t border-gray-100">
                            Fuente: Resumen documental de arquitectura tecnológica (2026).
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}