import type { Metadata } from "next";
import ProductosCarousel from "@/app/apple/_components/ProductosCarousel";

export const metadata: Metadata = {
    title: "Productos",
};

export default function ProductosPage() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-14">
            <header className="mb-10 border-b border-gray-200 pb-6">
                <p className="text-xs uppercase tracking-widest text-[#0071e3] font-semibold mb-2">
                    Subtema 2
                </p>
                <h1 className="text-4xl font-bold tracking-tight text-[#1d1d1f]">
                    Productos Principales
                </h1>
            </header>

            <section className="space-y-4 text-gray-700 leading-relaxed mb-12">
                <p>
                    El catálogo de Apple se distingue por ofrecer una gama enfocada de dispositivos
                    de hardware que trabajan en conjunto mediante servicios en la nube como{" "}
                    <strong>iCloud</strong>, <strong>App Store</strong> y <strong>Apple Music</strong>.
                </p>
                <p>
                    Cada línea de producto está pensada para cubrir necesidades específicas de
                    comunicación, creatividad, movilidad y monitoreo de la salud personal.
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                <div className="bg-[#f5f5f7] p-5 rounded-2xl border border-gray-200 flex flex-col justify-between">
                    <h2 className="text-sm font-semibold text-gray-800 mb-3">
                        Esquema visual del catálogo de dispositivos
                    </h2>
                    <img
                        src={`data:image/svg+xml;utf8,${encodeURIComponent(
                            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240">
                <rect width="420" height="240" rx="14" fill="#ffffff" stroke="#e4e4e7"/>
                <rect x="45" y="55" width="140" height="95" rx="8" fill="#1d1d1f"/>
                <rect x="53" y="63" width="124" height="78" rx="4" fill="#0071e3"/>
                <rect x="30" y="150" width="170" height="8" rx="4" fill="#71717a"/>
                <text x="115" y="185" fill="#1d1d1f" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">Mac</text>

                <rect x="225" y="65" width="75" height="95" rx="8" fill="#1d1d1f"/>
                <rect x="231" y="71" width="63" height="83" rx="4" fill="#38bdf8"/>
                <text x="262" y="185" fill="#1d1d1f" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">iPad</text>

                <rect x="325" y="85" width="45" height="75" rx="8" fill="#1d1d1f"/>
                <rect x="329" y="90" width="37" height="65" rx="4" fill="#818cf8"/>
                <text x="347" y="185" fill="#1d1d1f" font-family="Arial" font-size="12" font-weight="bold" text-anchor="middle">iPhone</text>
              </svg>`
                        )}`}
                        alt="Dispositivos Mac, iPad y iPhone"
                        className="w-full rounded-xl"
                    />
                </div>

                <ProductosCarousel />
            </section>
        </div>
    );
}