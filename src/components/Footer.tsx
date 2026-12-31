"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
    const { t, toggleLocale } = useLanguage();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="site-footer">
            <div className="site-footer_grid">
                <div>
                <p className="status-badge"> { t.footer.statusOpen} </p>
                <h2> SHM-UGH </h2>
                </div>
            </div>

            <div>
                <ul className="footer-list">
                    <li>
                        <a href="#"> Behance </a>
                    </li>
                    <li>
                        <a href="#"> ArtStation </a>
                    </li>
                    <li>
                        <a href="#"> Patreon </a>
                    </li>
                    <li>
                        <a href="#"> DeviantArt </a>
                    </li>
                    <li>
                        <a href="#"> Telegram </a>
                    </li>
                    <li>
                        <a href="#"> YouTube </a>
                    </li>
                    <li>
                        <a href="#"> Instagram </a>
                    </li>
                </ul>
            </div>

            <nav aria-label="Footer navigation">
                <ul className="footer-list">
                    <li><Link href="/about">{ t.header.nav.about }</Link></li>
                    <li><Link href="/gallery">{ t.header.nav.gallery }</Link></li>
                    <li><Link href="/price-list">{ t.header.nav.priceList }</Link></li>
                    <li><Link href="/price-list#terms">{ t.footer.terms }</Link></li>
                    <li><Link href="/#contact">{ t.header.nav.contact }</Link></li>
                </ul>
            </nav>

            <div className="footer-actions">
            <button
                type="button" 
                className="btn-accent"
                onClick={toggleLocale} 
                aria-label={ t.footer.switchLangAria }
                >
                { t.footer.switchLangLabel }
            </button>
            </div>

            <div className="footer-copyright">
                <p> { t.footer.copyright } </p>
                <p> | </p>
                <p> { t.footer.copyright}</p>
                <button 
                type="button" 
                className="btn-ghost"
                onClick={scrollToTop} 
                aria-label={ t.footer.backToTopAria }>
                    ↑
                </button>
                </div>
            </footer>
    );
}