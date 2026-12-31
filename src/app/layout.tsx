import type { ReactNode } from 'react';
import "./global.css";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import { LanguageProvider } from "@/src/components/LanguageProvider";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>
                <LanguageProvider>
                <Header />
                {children}
                <Footer />
                </LanguageProvider>
            </body>
        </html>
    );
}