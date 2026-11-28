interface PageBannerProps {
    titulo: string;
    subtitulo?: string;
    imagenSrc: string;
}

export default function PageBanner({
                                       titulo,
                                       subtitulo,
                                       imagenSrc,
                                   }: PageBannerProps) {
    return (
        <section className="relative w-full h-64 sm:h-80 flex items-center justify-center text-center overflow-hidden bg-[#1d1d1f]">
            {/* Imagen de fondo del banner */}
            <img
                src={imagenSrc}
                alt={`Banner de ${titulo}`}
                className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            {/* Capa de contraste */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />

            {/* Contenido centrado del encabezado */}
            <div className="relative z-10 max-w-4xl mx-auto px-6">
                {subtitulo && (
                    <p className="text-xs sm:text-sm uppercase tracking-widest text-blue-400 font-semibold mb-2">
                        {subtitulo}
                    </p>
                )}
                <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
                    {titulo}
                </h1>
            </div>
        </section>
    );
}