import type { Metadata } from "next";
import React, { ReactNode } from "react";
import "./globals.css";

import { Vazirmatn } from "next/font/google";

const vazirmatn = Vazirmatn({
    subsets: ["latin", "arabic"],
    weight: ["300", "400", "500", "700"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Panel Admin",
    description: "",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <html lang="fa" dir="rtl" className={vazirmatn.className}>
        <body>
        {children}
        </body>
        </html>
    );
}
