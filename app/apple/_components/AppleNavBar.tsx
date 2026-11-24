"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU_ITEMS = [
    { nombre: "Inicio", ruta: "/apple" },
    { nombre: "Historia", ruta: "/apple/history" },
    { nombre: "Productos", ruta: "/apple/products" },
    { nombre: "Innovación", ruta: "/apple/innovation" },
    { nombre: "Creador del sitio", ruta: "/apple/creator" },
];

export default function AppleNavBar() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 w-full bg-[#1d1d1f]/95 backdrop-blur-md text-gray-300 border-b border-zinc-800">
            <nav className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                <Link
                    href="/apple"
                    className="flex items-center gap-2 text-white font-semibold tracking-tight hover:opacity-80 transition"
                >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                        <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.06-7.89-9.19-16.95-12.39-27.17-3.2-10.22-4.8-20.06-4.8-29.53 0-11.12 2.78-20.53 8.33-28.23 5.55-7.7 12.63-11.66 21.24-11.88 4.69 0 9.95 1.37 15.79 4.1 5.83 2.74 9.58 4.15 11.25 4.24 1.34 0 5.45-1.63 12.33-4.88 6.88-3.25 12.68-4.63 17.41-4.14 13.19 1.06 23.11 6.26 29.76 15.6-11.85 7.19-17.68 17.16-17.48 29.92.19 9.96 3.91 18.23 11.15 24.81 4.91 4.52 10.67 7.36 17.28 8.53-1.39 4.35-3.04 8.59-4.96 12.73zM119.22 31.91c0 7.77-2.84 15.02-8.52 21.74-6.85 8.01-15.13 12.63-24.11 11.9-.15-.95-.23-1.96-.23-3.04 0-7.46 3.24-15.44 9.01-21.97 2.88-3.31 6.55-6.06 11.01-8.26 4.46-2.19 8.68-3.41 12.66-3.65.12 1.13.18 2.22.18 3.28z" />
                    </svg>
                    <span className="text-sm">Apple Inc.</span>
                </Link>

                <ul className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
                    {MENU_ITEMS.map((item) => {
                        const activo = pathname === item.ruta;
                        return (
                            <li key={item.ruta}>
                                <Link
                                    href={item.ruta}
                                    className={`transition-colors ${
                                        activo
                                            ? "text-white font-semibold"
                                            : "text-gray-300 hover:text-white"
                                    }`}
                                >
                                    {item.nombre}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}