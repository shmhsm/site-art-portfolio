"use client";

import Link from "next/link";
import { useLanguage } from "@/src/components/LanguageProvider";

export default function HomePage() {
    const { t } = useLanguage();

    return (
        <main className="home-main">
            <section className="hero-block">
                <h1> { t.home.heroTitle } </h1>
                <p> { t.home.heroSubtitle } </p>
            </section>

            <section className="resume-strip">
                <a href="#" className="pill-link">{ t.home.resumes.it }</a>
                <a href="#" className="pill-link">{ t.home.resumes.art }</a>
                <a href="#" className="pill-link">{ t.home.resumes.crochet }</a>
            </section>

            <section className="panel about-preview">
                <h4 className="eyebrow"> { t.home.role } </h4>
                <h3>{ t.home.name }</h3>

                <div className="about-preview__blur-note" />
                    <Link href="/about" 
                          className="btn-accent"> 
                          { t.home.seeMore }
                    </Link>
            </section>

            <section className="panel">
                <h2>
                    <Link href="/gallery">{ t.home.galleryTitle }</Link>
                </h2>
                <div className="cards-grid">
                    <article className="card">{t.home.categories.illustrations}</article>
                    <article className="card">{t.home.categories.characters}</article>
                    <article className="card">{t.home.categories.backgrounds}</article>
                    <article className="card">{t.home.categories.chibi}</article>
                    <article className="card">{t.home.categories.personalProjects}</article>
                </div>
            </section>

            <section className="panel">
                <h2> { t.home.priceTitle } </h2>
                <ul className="format-list">
                    <li> { t.home.formats.shoulder } </li>
                    <li> { t.home.formats.half } </li>
                    <li> { t.home.formats.knee } </li>
                    <li> { t.home.formats.full } </li>
                </ul>
                <Link href="/price-list"
                      className="btn-accent"> 
                      { t.home.seeMore } 
                </Link>
            </section>

            <section id="contact" >
                <h2> { t.home.contactTitle } </h2>
                <form className="contact-form">
                    <input type="text" placeholder={ t.home.form.namePlaceholder } required />
                    <input type="email" placeholder={ t.home.form.emailPlaceholder } required />
                    <select defaultValue="">
                        <option value="" disabled> { t.home.form.serviceDefault } </option>
                        <option value="full-line"> { t.home.form.services.fullLine } </option>
                        <option value="flat-color"> { t.home.form.services.flatColor } </option>
                        <option value="full-render"> { t.home.form.services.fullRender } </option>
                        <option value="background"> { t.home.form.services.background } </option>
                        <option value="other"> { t.home.form.services.other } </option>
                    </select>
                    <textarea placeholder={ t.home.form.descriptionPlaceholder } />
                    <button type="submit" 
                            className="btn-accent"> 
                            { t.home.form.submit } 
                    </button>
                </form>
            </section>
        </main>
    );
}