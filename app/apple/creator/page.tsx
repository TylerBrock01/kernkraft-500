import type { Metadata } from "next";
import PageBanner from "@/app/apple/_components/PageBanner";

export const metadata: Metadata = {
    title: "Creador del sitio",
};

const BANNER_CREADOR = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="1200" height="400">
    <defs>
      <linearGradient id="gc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#111827"/>
        <stop offset="100%" stop-color="#1d4ed8"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="400" fill="url(#gc)"/>
    <polygon points="0,400 350,120 700,400" fill="#ffffff" fill-opacity="0.06"/>
    <polygon points="500,400 850,90 1200,400" fill="#ffffff" fill-opacity="0.08"/>
  </svg>`
)}`;

export default function CreadorDelSitioPage() {
    return (
        <div>
            {/* Banner con imagen */}
            <PageBanner
                titulo="Creador del sitio"
                subtitulo="Autoría y Créditos"
                imagenSrc={BANNER_CREADOR}
            />

            {/* Sección principal con color de contraste */}
            <section className="w-full bg-white py-16 px-6">
                <div className="max-w-4xl mx-auto bg-[#f5f5f7] rounded-3xl p-8 sm:p-10 border border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    <div className="flex flex-col items-center">
                        <img
                            src={`data:image/svg+xml;utf8,${encodeURIComponent(
                                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
                  <rect width="240" height="240" rx="120" fill="#1d1d1f"/>
                  <circle cx="120" cy="92" r="40" fill="#a1a1aa"/>
                  <path d="M50 205 C50 155, 190 155, 190 205" fill="#0071e3"/>
                </svg>`
                            )}`}
                            alt="Fotografía del autor del sitio"
                            className="w-44 h-44 rounded-full object-cover shadow-md border-4 border-white"
                        />
                        <span className="text-xs text-gray-500 mt-3">Autor del proyecto</span>
                    </div>

                    <div className="md:col-span-2 text-left space-y-4">
                        <div>
                            <p className="text-xs uppercase tracking-wider text-[#0071e3] font-semibold">
                                Nombre completo
                            </p>
                            <h2 className="text-2xl font-bold text-[#1d1d1f]">
                                [Escribe aquí tu nombre completo]
                            </h2>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-wider text-[#0071e3] font-semibold mb-1">
                                Reseña académica
                            </p>
                            <p className="text-base text-gray-700 leading-relaxed">
                                Estudiante de [Tu carrera, grado o grupo] en [Nombre de tu escuela o
                                institución]. Este sitio web fue desarrollado como práctica académica
                                para estructurar contenidos informativos, recursos multimedia y diseño
                                web responsivo sobre Apple Inc.
                            </p>
                            <p className="text-sm text-gray-600 mt-3">
                                Recursos oficiales utilizados como referencia:{" "}
                                <a
                                    href="https://www.apple.com/mx/education/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                                >
                                    Apple en la Educación
                                </a>{" "}
                                y la{" "}
                                <a
                                    href="https://nextjs.org/docs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                                >
                                    documentación oficial de Next.js
                                </a>
                                .
                            </p>
                        </div>

                        <div className="pt-2">
                            <img
                                src={`data:image/svg+xml;utf8,${encodeURIComponent(
                                    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 90" width="460" height="90">
                    <rect width="460" height="90" rx="12" fill="#ffffff" stroke="#e4e4e7"/>
                    <text x="230" y="40" fill="#1d1d1f" font-family="Arial" font-size="14" font-weight="bold" text-anchor="middle">
                      Proyecto Académico • Desarrollo Web
                    </text>
                    <text x="230" y="62" fill="#71717a" font-family="Arial" font-size="12" text-anchor="middle">
                      UDTICTAC 2026 — Práctica de arquitectura y diseño de sitios
                    </text>
                  </svg>`
                                )}`}
                                alt="Banner académico del autor"
                                className="w-full rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}