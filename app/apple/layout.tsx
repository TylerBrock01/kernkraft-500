import type { Metadata } from "next";
import type { ReactNode } from "react";

import AppleNavBar from "@/app/apple/_components/AppleNavBar";
import AppleFooter from "@/app/apple/_components/AppleFooter";

export const metadata: Metadata = {
    title: {
        default: "Apple Inc.",
        template: "%s | Apple Inc.",
    },
    description: "Sitio informativo sobre Apple Inc. con fines académicos.",
};

export default function AppleLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-dvh flex-col bg-white text-[#1d1d1f] antialiased">
            <AppleNavBar />

            <main className="grow">{children}</main>

            <AppleFooter />
        </div>
    );
}