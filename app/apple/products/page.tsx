import type { Metadata } from "next";
import PageBanner from "@/app/apple/_components/PageBanner";
import ProductosCarousel from "@/app/apple/_components/ProductosCarousel";

export const metadata: Metadata = {
    title: "Productos",
};

const BANNER_PRODUCTOS = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="1200" height="400">
    <defs>
      <linearGradient id="gp" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#1e1b4b"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="400" fill="url(#gp)"/>
    <rect x="220" y="90" width="260" height="170" rx="16" fill="none" stroke="#38bdf8" stroke-opacity="0.3" stroke-width="4"/>
    <rect x="540" y="110" width="130" height="170" rx="16" fill="none" stroke="#818cf8" stroke-opacity="0.3" stroke-width="4"/>
    <rect x="740" y="130" width="85" height="150" rx="14" fill="none" stroke="#a78bfa" stroke-opacity="0.3" stroke-width="4"/>
  </svg>`
)}`;

export default function ProductosPage() {
    return (
        <div>
            {/* Banner con imagen */}
            <PageBanner
                titulo="Productos Principales"
                subtitulo="Subtema 2"
                imagenSrc={BANNER_PRODUCTOS}
            />

            {/* Sección 1: Texto y vínculos oficiales (Fondo blanco) */}
            <section className="w-full bg-white py-14 px-6">
                <div className="max-w-5xl mx-auto space-y-4 text-gray-700 leading-relaxed">
                    <p>
                        El catálogo de Apple se distingue por ofrecer una gama enfocada de
                        dispositivos de hardware que trabajan en conjunto mediante servicios en la
                        nube como <strong>iCloud</strong>, <strong>App Store</strong> y{" "}
                        <strong>Apple Music</strong>.
                    </p>
                    <p className="text-sm text-gray-600 pt-2">
                        Consulta las especificaciones técnicas actualizadas directamente en las
                        páginas oficiales de{" "}
                        <a
                            href="https://www.apple.com/mx/mac/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            Apple Mac
                        </a>
                        ,{" "}
                        <a
                            href="https://www.apple.com/mx/iphone/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            Apple iPhone
                        </a>{" "}
                        y{" "}
                        <a
                            href="https://www.apple.com/mx/ipad/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0071e3] font-medium underline hover:text-[#005bb5]"
                        >
                            Apple iPad
                        </a>
                        .
                    </p>
                </div>
            </section>

            {/* Sección 2: Multimedia con color de sección oscuro (Énfasis visual) */}
            <section className="w-full bg-[#1d1d1f] py-14 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 flex flex-col justify-between">
                        <h2 className="text-sm font-semibold text-gray-200 mb-3">
                            Esquema visual del catálogo de dispositivos
                        </h2>
                        <img
                            src={`data:image/svg+xml;utf8,${encodeURIComponent(
                                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" width="420" height="240">
                  <rect width="420" height="240" rx="14" fill="#ffffff"/>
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
                </div>
            </section>
        </div>
    );
}