import type { Metadata } from "next";
import PageBanner from "@/app/apple/_components/PageBanner";

export const metadata: Metadata = {
    title: "Inicio",
};

const BANNER_INICIO = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="1200" height="400">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#09090b"/>
        <stop offset="50%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0071e3"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="400" fill="url(#g1)"/>
    <circle cx="600" cy="200" r="150" fill="none" stroke="#ffffff" stroke-opacity="0.15" stroke-width="24"/>
    <circle cx="600" cy="200" r="105" fill="none" stroke="#38bdf8" stroke-opacity="0.2" stroke-width="6"/>
  </svg>`
)}`;

export default function AppleInicioPage() {
    return (
        <div>
            {/* Banner con imagen */}
            <PageBanner
                titulo="Apple Inc."
                subtitulo="Proyecto Académico"
                imagenSrc={BANNER_INICIO}
            />

            {/* Sección 1: Fondo blanco (Estilo claro) */}
            <section className="w-full bg-white py-16 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    <div className="w-full rounded-2xl overflow-hidden shadow-md border border-gray-200 bg-[#f5f5f7] flex items-center justify-center p-10">
                        <img
                            src={`data:image/svg+xml;utf8,${encodeURIComponent(
                                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280">
                  <rect width="400" height="280" rx="20" fill="#1d1d1f"/>
                  <g transform="translate(155, 70) scale(0.53)" fill="#ffffff">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.06-7.89-9.19-16.95-12.39-27.17-3.2-10.22-4.8-20.06-4.8-29.53 0-11.12 2.78-20.53 8.33-28.23 5.55-7.7 12.63-11.66 21.24-11.88 4.69 0 9.95 1.37 15.79 4.1 5.83 2.74 9.58 4.15 11.25 4.24 1.34 0 5.45-1.63 12.33-4.88 6.88-3.25 12.68-4.63 17.41-4.14 13.19 1.06 23.11 6.26 29.76 15.6-11.85 7.19-17.68 17.16-17.48 29.92.19 9.96 3.91 18.23 11.15 24.81 4.91 4.52 10.67 7.36 17.28 8.53-1.39 4.35-3.04 8.59-4.96 12.73zM119.22 31.91c0 7.77-2.84 15.02-8.52 21.74-6.85 8.01-15.13 12.63-24.11 11.9-.15-.95-.23-1.96-.23-3.04 0-7.46 3.24-15.44 9.01-21.97 2.88-3.31 6.55-6.06 11.01-8.26 4.46-2.19 8.68-3.41 12.66-3.65.12 1.13.18 2.22.18 3.28z"/>
                  </g>
                  <text x="200" y="215" fill="#a1a1aa" font-family="Arial, sans-serif" font-size="14" text-anchor="middle" letter-spacing="2">
                    CUPERTINO, CALIFORNIA
                  </text>
                </svg>`
                            )}`}
                            alt="Logotipo de Apple Inc."
                            className="w-full h-auto rounded-xl"
                        />
                    </div>

                    <div className="text-left">
                        <h2 className="text-3xl font-semibold text-[#1d1d1f] mb-4 text-left">
                            Antecedentes
                        </h2>
                        <p className="text-base text-gray-700 leading-relaxed mb-4 text-left">
                            <strong>Apple Inc.</strong> es una empresa tecnológica multinacional
                            estadounidense con sede en Cupertino, California. Fue fundada el 1 de
                            abril de 1976 por Steve Jobs, Steve Wozniak y Ronald Wayne con el
                            objetivo de diseñar y comercializar computadoras personales accesibles.
                        </p>
                        <p className="text-base text-gray-700 leading-relaxed text-left">
                            A lo largo de las décadas, la compañía revolucionó la industria de la
                            electrónica de consumo y el software con productos emblemáticos como
                            Macintosh, iPod, iPhone, iPad y Apple Watch.
                        </p>
                    </div>
                </div>
            </section>

            {/* Sección 2: Color personalizado (Gris Apple #f5f5f7) + Vínculos oficiales */}
            <section className="w-full bg-[#f5f5f7] border-t border-gray-200 py-12 px-6">
                <div className="max-w-5xl mx-auto text-center">
                    <h3 className="text-xl font-semibold text-[#1d1d1f] mb-2">
                        Explora los canales oficiales
                    </h3>
                    <p className="text-sm text-gray-600 max-w-2xl mx-auto mb-6">
                        Para conocer las novedades corporativas, lanzamientos actuales y la
                        estructura directiva de la compañía, consulta el{" "}
                        <a
                            href="https://www.apple.com/mx/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            portal oficial de Apple México
                        </a>{" "}
                        o revisa su sección de{" "}
                        <a
                            href="https://www.apple.com/leadership/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            liderazgo ejecutivo
                        </a>
                        .
                    </p>
                </div>
            </section>
        </div>
    );
}