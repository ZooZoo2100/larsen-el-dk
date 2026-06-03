"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <Link href="/" aria-label="Home">
            <Image
              src="https://files.builder.nu/27/34/2734d421-6cfa-45e7-808b-efde96a95ad8.png"
              alt="Larsen El ApS Logo"
              width={180}
              height={50}
              className="nav-logo"
              priority
            />
          </Link>
          <div className="nav-links">
            <a href="#about">Om Os</a>
            <a href="#services">Ydelser</a>
            <a href="#contact">Kontakt</a>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="bg-sparks-container">
            <div className="spark"></div>
            <div className="spark"></div>
            <div className="spark"></div>
          </div>
          <div className="container">
            <div className="hero-grid">
              <div className="hero-content">
                <h1 className="hero-title">Alt elarbejde udføres</h1>
                <p className="hero-subtitle">
                  STORT som småt. Din lokale elektriker i Holbæk og omegn siden 1979.
                </p>
                <div className="hero-cta">
                  <a href="#contact" className="btn-primary">
                    Få et uforpligtende tilbud
                  </a>
                </div>
              </div>
              <div className="hero-image-container">
                <Image 
                  src="https://files.builder.nu/surftown6039/image/ec5a24a6-4a4b-4c64-a4b4-bd10bc81e4fa.jpeg" 
                  alt="Elektriker arbejde udføres"
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-padding" style={{ background: 'var(--bg-pure)' }}>
          <div className="container">
            <div className="contact-grid" style={{ alignItems: 'center' }}>
              <div className="about-text">
                <h2 className="section-title">Om Larsen El ApS</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.8' }}>
                  Larsen El ApS udspringer fra firmaet El-installatør Vagn Larsen, som har udført el-arbejde i Vipperød og omegn siden 1979.
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                  Firmaet hviler på et fundament af lokalt kendskab og professionelt udført el-arbejde med fokus på høj kvalitet. Uanset om det drejer sig om nybyggeri, renovering eller akut service, står vi klar med solid erfaring og fremtidssikrede løsninger.
                </p>
              </div>
              <div className="about-image" style={{ position: 'relative', height: '400px', borderRadius: '4px', overflow: 'hidden' }}>
                <Image 
                  src="https://files.builder.nu/37/08/37089787-d530-4bcf-96c1-d51453c8f228.jpg" 
                  alt="Larsen El Arbejde"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services section-padding" style={{ background: 'var(--bg-alabaster)' }}>
          <div className="container">
            <div className="text-center">
              <h2 className="section-title">Vores Ydelser</h2>
              <p className="section-subtitle">
                Vi udfører alle former for el-installationsopgaver for både private og erhverv.
              </p>
            </div>

            <div className="services-grid">
              <article className="elegant-card">
                <svg className="service-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
                <h3>Nybyggeri</h3>
                <p>Komplette og fremtidssikrede el-installationer til dit nye hjem eller domicil, med fokus på kvalitet og holdbarhed.</p>
              </article>

              <article className="elegant-card">
                <svg className="service-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <h3>Renovering</h3>
                <p>Opgradering og lovliggørelse af ældre installationer. Vi sikrer en moderne, effektiv og energirigtig løsning.</p>
              </article>

              <article className="elegant-card">
                <svg className="service-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                <h3>Vedligehold & Service</h3>
                <p>Hurtig udrykning og professionel fejlsøgning, når du har brug for det. Driftsikkerhed sat i første række.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section-padding" style={{ background: 'var(--bg-oatmeal)' }}>
          <div className="container">
            <div className="contact-grid">
              <div className="contact-info">
                <h2 className="section-title">Kontakt Os</h2>
                <p style={{ marginBottom: '3rem', maxWidth: '400px' }}>
                  Vi er klar til at hjælpe med din næste opgave. Udfyld formularen, eller kontakt os direkte.
                </p>
                <p>
                  <svg className="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  Hovednummer: 22 15 73 50
                </p>
                <p>
                  <svg className="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  elektriker@larsen-el.dk
                </p>
                <p>
                  <svg className="contact-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  Egernæs 10, 4390 Vipperød
                </p>
                <p style={{ marginTop: "2rem", fontSize: "0.9rem" }}>
                  CVR: 38255827
                </p>
              </div>

              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label htmlFor="name" className="sr-only" style={{ display: "none" }}>Navn</label>
                  <input type="text" id="name" placeholder="Dit Navn" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="sr-only" style={{ display: "none" }}>Email</label>
                  <input type="email" id="email" placeholder="Din Email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="sr-only" style={{ display: "none" }}>Besked</label>
                  <textarea id="message" placeholder="Hvordan kan vi hjælpe dig?" required></textarea>
                </div>
                <button type="submit" className="btn-primary form-btn">Send Besked</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Larsen El ApS. Alle rettigheder forbeholdes.</p>
        </div>
      </footer>
    </>
  );
}
