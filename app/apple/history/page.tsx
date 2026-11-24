import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Historia",
};

export default function HistoriaPage() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-14">
            <header className="mb-10 border-b border-gray-200 pb-6">
                <p className="text-xs uppercase tracking-widest text-[#0071e3] font-semibold mb-2">
                    Subtema 1
                </p>
                <h1 className="text-4xl font-bold tracking-tight text-[#1d1d1f]">
                    Historia y Evolución
                </h1>
            </header>

            <section className="space-y-4 text-gray-700 leading-relaxed mb-12">
                <p>
                    La historia de Apple comenzó en 1976 en un garaje de Los Altos, California,
                    con la creación de la computadora <strong>Apple I</strong> ensamblada a mano
                    por Steve Wozniak. Un año más tarde, el lanzamiento del <strong>Apple II</strong>{" "}
                    marcó el inicio del éxito comercial de la computación personal.
                </p>
                <p>
                    En 1984, la empresa presentó el <strong>Macintosh</strong>, popularizando la
                    interfaz gráfica de usuario y el uso del ratón. Tras una etapa difícil en la
                    década de 1990 y el regreso de Steve Jobs en 1997, Apple protagonizó una de las
                    recuperaciones empresariales más notables de la historia gracias al iMac, el
                    iPod (2001) y el revolucionario iPhone (2007).
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="bg-[#f5f5f7] p-5 rounded-2xl border border-gray-200">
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

                <div className="bg-[#f5f5f7] p-5 rounded-2xl border border-gray-200">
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
            </section>
        </div>
    );
}