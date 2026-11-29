// /app/hmcs/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CartProvider } from "@/components/themes/deactivated/hmcs/_context/CartContext";
import CartDrawer from "@/components/themes/deactivated/hmcs/_components/CartDrawer";
import HmcsNavBar from "@/components/themes/deactivated/hmcs/_components/hmcsNavBar";
import HmcsFooter from "@/components/themes/deactivated/hmcs/_components/footerHmcs";

export const metadata: Metadata = {
    title: {
        default: "Las Hamacas",
        template: "%s | Las Hamacas",
    },
    description: "Restaurante",
};

export default function HmcsLayout({ children }: { children: ReactNode }) {
    return (
        <CartProvider>
            <div className="flex min-h-dvh flex-col bg-white">
                <HmcsNavBar />

                <main className="grow">{children}</main>

                <CartDrawer />
                <HmcsFooter/>
            </div>
        </CartProvider>
    );
}