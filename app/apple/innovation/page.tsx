import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Innovación",
};

export default function InnovacionPage() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-14">
            <header className="mb-10 border-b border-gray-200 pb-6">
                <p className="text-xs uppercase tracking-widest text-[#0071e3] font-semibold mb-2">
                    Subtema 3
                </p>
                <h1 className="text-4xl font-bold tracking-tight text-[#1d1d1f]">
                    Innovación y Tecnología
                </h1>
            </header>

            <section className="space-y-4 text-gray-700 leading-relaxed mb-12">
                <p>
                    Uno de los pilares estratégicos de Apple es el diseño propio de sus
                    procesadores bajo la arquitectura <strong>Apple Silicon</strong> (series A y M).
                    Al integrar CPU, GPU, Neural Engine y memoria unificada en un solo chip, la
                    compañía logró mejorar drásticamente el rendimiento energético.
                </p>
                <p>
                    Asimismo, su enfoque en la privacidad del usuario, la accesibilidad nativa y la
                    sostenibilidad ambiental (con metas de neutralidad de carbono en su cadena de
                    suministro) definen su hoja de ruta tecnológica actual.
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                <div className="bg-[#f5f5f7] p-5 rounded-2xl border border-gray-200">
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

                <div className="bg-white p-6 rounded-2xl border border-gray-300 shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#0071e3] uppercase mb-2">
                            <span>Documento de referencia</span>
                        </div>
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
            </section>
        </div>
    );
}