'use client';

import Image from "next/image";
import ParticleNetwork from "../components/ParticleNetwork";
import MagneticButton from "../components/MagneticButton";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  return (
    <div ref={containerRef} className="page-container">
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="logo-link">
            <img src="https://files.builder.nu/27/34/2734d421-6cfa-45e7-808b-efde96a95ad8.png" alt="Larsen El Logo" className="nav-logo" />
          </a>
          <div className="nav-links">
            <MagneticButton href="#about" className="nav-link">OM OS</MagneticButton>
            <MagneticButton href="#services" className="nav-link">YDELSER</MagneticButton>
            <MagneticButton href="#contact" className="nav-link">KONTAKT</MagneticButton>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero-massive">
          <ParticleNetwork />
          
          <motion.div style={{ y: heroY }} className="hero-massive-content">
            <div className="container">
              <motion.div 
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="hero-grid-massive"
              >
                <div className="hero-text-massive">
                  <h1 className="hero-title-massive">
                    <span className="block overflow-hidden">
                      <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3 }} style={{ display: 'block' }}>VI HÆVER</motion.span>
                    </span>
                    <span className="block overflow-hidden text-accent italic">
                      <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.4 }} style={{ display: 'block' }}>STANDARDEN FOR</motion.span>
                    </span>
                    <span className="block overflow-hidden">
                      <motion.span initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.5 }} style={{ display: 'block' }}>EL-ARBEJDE.</motion.span>
                    </span>
                  </h1>
                  <motion.p 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ duration: 1, delay: 1.2 }}
                    className="hero-subtitle-massive"
                  >
                    Din lokale elektriker i Holbæk og omegn siden 1979. Kompromisløs kvalitet, stort som småt.
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1.5, type: 'spring' }}
                  >
                    <MagneticButton href="#contact" className="btn-primary-massive">
                      FÅ ET TILBUD
                    </MagneticButton>
                  </motion.div>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                  className="hero-image-massive"
                >
                  <Image 
                    src="https://files.builder.nu/surftown6039/image/ec5a24a6-4a4b-4c64-a4b4-bd10bc81e4fa.jpeg" 
                    alt="Elektriker arbejde"
                    fill
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                  <div className="glass-overlay">
                    <span>EST. 1979</span>
                    <span>HOLBÆK</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="section-padding-massive bg-alabaster">
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="about-grid-massive"
            >
              <div className="about-text-massive">
                <h2 className="section-title-massive">Arv <br/> <span className="text-accent">&</span> Fremtid</h2>
                <p className="lead-text">
                  Vi startede i Vipperød i 1979, og i dag er vi Holbæks foretrukne el-installatør.
                </p>
                <p>
                  Hos Larsen El ApS har vi i over fire årtier leveret kompromisløs kvalitet og sikkerhed til vores kunder. Vores erfaring er vores styrke, men vi ser altid fremad. Vi kombinerer traditionelt håndværk med den nyeste teknologi inden for el-installationer, energioptimering og intelligente løsninger.
                </p>
                <div style={{ marginTop: '3rem' }}>
                  <MagneticButton href="#contact" className="btn-secondary-massive">KONTAKT OS</MagneticButton>
                </div>
              </div>
              <div className="about-image-container-massive">
                <Image 
                  src="https://files.builder.nu/37/08/37089787-d530-4bcf-96c1-d51453c8f228.jpg" 
                  alt="Larsen El Historie"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section id="services" className="section-padding-massive">
          <div className="container">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
            >
              <h2 className="section-title-massive text-center" style={{ marginBottom: '5rem' }}>Ekspertiseområder</h2>
              
              <div className="services-grid-massive">
                {[
                  { title: "Klassiske El-installationer", desc: "Private og erhverv. Sikkerhed og kvalitet i højsædet." },
                  { title: "Dataløsninger", desc: "Fremtidssikrede netværk og intelligente boliginstallationer." },
                  { title: "Tele- & Antenneanlæg", desc: "Krystalklar forbindelse og moderne kommunikation." },
                  { title: "Eftersyn & Vedligehold", desc: "Regelmæssige tjek der forebygger skader og optimerer driften." }
                ].map((service, i) => (
                  <motion.article 
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                    className="service-card-glass"
                  >
                    <div className="service-number">0{i + 1}</div>
                    <h3 className="service-title-massive">{service.title}</h3>
                    <p className="service-desc-massive">{service.desc}</p>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="section-padding-massive bg-oatmeal">
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="contact-card-massive"
            >
              <h2 className="contact-title-massive">Lad os <br/> tale sammen.</h2>
              <p className="contact-subtitle-massive">Ring til os, eller kig forbi. Vi er altid klar til at rådgive dig om dit næste projekt.</p>
              
              <div className="contact-details-grid" style={{ marginBottom: '3rem' }}>
                <div>
                  <h4 className="contact-label">Telefon</h4>
                  <p className="contact-value">22 15 73 59</p>
                </div>
                <div>
                  <h4 className="contact-label">Email</h4>
                  <a href="mailto:elektriker@larsen-el.dk" className="contact-value">elektriker@larsen-el.dk</a>
                </div>
              </div>

              <form className="contact-form" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }} onSubmit={(e) => { e.preventDefault(); alert("Tak for din besked. Vi vender tilbage hurtigst muligt!"); }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  <input type="text" placeholder="Navn" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: 'rgba(255,255,255,0.8)', outline: 'none', fontSize: '1rem', color: 'var(--text-main)' }} />
                  <input type="tel" placeholder="Telefonnummer" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: 'rgba(255,255,255,0.8)', outline: 'none', fontSize: '1rem', color: 'var(--text-main)' }} />
                </div>
                <input type="email" placeholder="Email" required style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: 'rgba(255,255,255,0.8)', outline: 'none', fontSize: '1rem', color: 'var(--text-main)' }} />
                <textarea placeholder="Beskriv din opgave..." required rows={4} style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', backgroundColor: 'rgba(255,255,255,0.8)', outline: 'none', fontSize: '1rem', color: 'var(--text-main)', resize: 'vertical' }}></textarea>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="file-upload" style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 600 }}>Vedhæft billede af opgaven (valgfrit)</label>
                  <input id="file-upload" type="file" accept="image/*" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '2px dashed rgba(0,0,0,0.15)', backgroundColor: 'rgba(255,255,255,0.5)', outline: 'none', fontSize: '0.9rem', color: 'var(--text-main)', cursor: 'pointer', transition: 'border-color 0.2s' }} onFocus={(e) => e.target.style.borderColor = 'var(--text-main)'} onBlur={(e) => e.target.style.borderColor = 'rgba(0,0,0,0.15)'} />
                </div>

                <button type="submit" style={{ backgroundColor: 'var(--text-main)', color: '#fff', padding: '1rem 2rem', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', alignSelf: 'flex-start', transition: 'opacity 0.2s' }} onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'} onMouseOut={(e) => e.currentTarget.style.opacity = '1'}>
                  Send besked
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <footer style={{ backgroundColor: 'var(--bg-alabaster)', padding: '4rem 0 2rem 0', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
          
          {/* Logo */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
            <img src="https://files.builder.nu/27/34/2734d421-6cfa-45e7-808b-efde96a95ad8.png" alt="Larsen El Logo" style={{ height: '80px', width: 'auto', objectFit: 'contain' }} />
          </div>

          {/* Badges Section */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {/* TEKNIQ Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: 'var(--text-main)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <path d="M9 12l2 2 4-4"></path>
                </svg>
              </div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>Medlem af TEKNIQ</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Din garanti for tryghed og kvalitet</p>
              </div>
            </div>

            {/* Trustpilot Badge */}
            <a href="https://dk.trustpilot.com/review/larsen-el.dk" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>Anmeldt på Trustpilot</p>
                <img src="https://cdn.trustpilot.net/brand-assets/4.1.0/stars/stars-5.svg" alt="Trustpilot 5 stars" style={{ height: '24px', marginTop: '4px' }} />
              </div>
            </a>
          </div>

          {/* Copyright */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p style={{ fontSize: '1rem', color: 'var(--text-main)', margin: 0 }}>© 2026 Larsen El ApS. Alle rettigheder forbeholdes.</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
              <a href="/privatlivspolitik" style={{ color: 'var(--text-main)', textDecoration: 'underline' }}>Privatlivs- og Cookiepolitik</a>
            </p>
          </div>

          {/* Divider */}
          <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.1)', marginBottom: '2rem' }} />

          {/* Company Info Row */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>
            <span>Larsen El ApS</span>
            <span style={{ color: 'rgba(0,0,0,0.2)' }}>|</span>
            <span>Egernæs 10, 4390 Vipperød</span>
            <span style={{ color: 'rgba(0,0,0,0.2)' }}>|</span>
            <span>CVR: 38255827</span>
            <span style={{ color: 'rgba(0,0,0,0.2)' }}>|</span>
            <span>Tlf: 22 15 73 59</span>
            <span style={{ color: 'rgba(0,0,0,0.2)' }}>|</span>
            <span>Email: elektriker@larsen-el.dk</span>
          </div>

        </div>
      </footer>
    </div>
  );
}
