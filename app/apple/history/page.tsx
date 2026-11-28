import type { Metadata } from "next";
import PageBanner from "@/app/apple/_components/PageBanner";

export const metadata: Metadata = {
    title: "Historia",
};

const BANNER_HISTORIA = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="1200" height="400">
    <rect width="1200" height="400" fill="#18181b"/>
    <path d="M0 280 Q 300 120, 600 240 T 1200 160 L 1200 400 L 0 400 Z" fill="#27272a"/>
    <path d="M0 320 Q 400 180, 800 290 T 1200 210 L 1200 400 L 0 400 Z" fill="#0071e3" fill-opacity="0.35"/>
  </svg>`
)}`;

export default function HistoriaPage() {
    return (
        <div>
            {/* Banner con imagen */}
            <PageBanner
                titulo="Historia y Evolución"
                subtitulo="Subtema 1"
                imagenSrc={BANNER_HISTORIA}
            />

            {/* Sección 1: Contenido principal (Fondo blanco) */}
            <section className="w-full bg-white py-14 px-6">
                <div className="max-w-5xl mx-auto space-y-4 text-gray-700 leading-relaxed">
                    <p>
                        La historia de Apple comenzó en 1976 en un garaje de Los Altos, California,
                        con la creación de la computadora <strong>Apple I</strong> ensamblada a mano
                        por Steve Wozniak. Un año más tarde, el lanzamiento del <strong>Apple II</strong>{" "}
                        marcó el inicio del éxito comercial de la computación personal.
                    </p>
                    <p>
                        En 1984, la empresa presentó el <strong>Macintosh</strong>, popularizando la
                        interfaz gráfica de usuario y el uso del ratón. Tras el regreso de Steve Jobs
                        en 1997, Apple protagonizó una de las recuperaciones empresariales más
                        notables gracias al iMac, el iPod (2001) y el iPhone (2007).
                    </p>
                    <p className="pt-2 text-sm text-gray-600">
                        Puedes ampliar esta información revisando el archivo histórico de comunicados
                        de prensa en{" "}
                        <a
                            href="https://www.apple.com/newsroom/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            Apple Newsroom oficial
                        </a>
                        .
                    </p>
                </div>
            </section>

            {/* Sección 2: Multimedia (Color de sección personalizado: Gris claro #f5f5f7) */}
            <section className="w-full bg-[#f5f5f7] border-t border-gray-200 py-14 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                        <h2 className="text-sm font-semibold text-gray-800 mb-3">
                            Línea del tiempo de hitos clave
                        </h2>
                        <img
                            src={`data:image/svg+xml;utf8,${encodeURIComponent(
                                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240">
                  <rect width="420" height="240" rx="14" fill="#1d1d1f"/>
                  <line x1="40" y1="120" x2="380" y2="120" stroke="#0071e3" stroke-width="4"/>
                  <circle cx="65" cy="120" r="8" fill="#ffffff"/>
                  <text x="65" y="95" fill="#ffffff" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">1976</text>
                  <text x="65" y="148" fill="#a1a1aa" font-family="Arial" font-size="10" text-anchor="middle">Apple I</text>

                  <circle cx="155" cy="120" r="8" fill="#ffffff"/>
                  <text x="155" y="95" fill="#ffffff" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">1984</text>
                  <text x="155" y="148" fill="#a1a1aa" font-family="Arial" font-size="10" text-anchor="middle">Macintosh</text>

                  <circle cx="255" cy="120" r="8" fill="#ffffff"/>
                  <text x="255" y="95" fill="#ffffff" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">2007</text>
                  <text x="255" y="148" fill="#a1a1aa" font-family="Arial" font-size="10" text-anchor="middle">iPhone</text>

                  <circle cx="350" cy="120" r="8" fill="#ffffff"/>
                  <text x="350" y="95" fill="#ffffff" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">2020+</text>
                  <text x="350" y="148" fill="#a1a1aa" font-family="Arial" font-size="10" text-anchor="middle">Apple Silicon</text>
                </svg>`
                            )}`}
                            alt="Línea del tiempo histórica de Apple"
                            className="w-full rounded-xl"
                        />
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                        <h2 className="text-sm font-semibold text-gray-800 mb-3">
                            Video: Presentación histórica del primer iPhone (2007)
                        </h2>
                        <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
                            <iframe
                                className="w-full h-full"
                                src="https://www.youtube-nocookie.com/embed/MnrJzXM7a6o"
                                title="Presentación del primer iPhone"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}