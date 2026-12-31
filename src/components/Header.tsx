"use client";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { t } = useLanguage();

    return (
        <header className="site-header">
            <div className="site-header_bar">
                <button 
                type="button"
                className="btn-ghost"
                onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={ t.header.openMenuAria }
                    aria-expanded={menuOpen}
                >
                   ☰ { t.header.menu }
                </button>

                <Link href="/" className="site-logo">
                    SHM-UGH
                </Link>

                <Link href="/login" className="btn-accent"> 
                    { t.header.signIn } 
                </Link>
            </div>

            {menuOpen && (
                <nav className="site-drawer" aria-label="Main navigation">
                    <ul>
                        <li>
                            <Link href="/" onClick={() => setMenuOpen(false)}> { t.header.nav.home} </Link>
                        </li>
                        <li>
                            <Link href="/about" onClick={() => setMenuOpen(false)}> { t.header.nav.about} </Link>   
                        </li>
                        <li>
                            <Link href="/gallery" onClick={() => setMenuOpen(false)}> { t.header.nav.gallery} </Link>
                        </li>
                        <li>
                            <Link href="/price-list" onClick={() => setMenuOpen(false)}> { t.header.nav.priceList} </Link>
                        </li>
                        <li>
                            <Link href="/#contact" onClick={() => setMenuOpen(false)}> { t.header.nav.contact} </Link>
                        </li>
                    </ul>
                    </nav>
            )}
        </header>
    );
}