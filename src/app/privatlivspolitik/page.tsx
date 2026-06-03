import MagneticButton from "../../components/MagneticButton";

export default function PrivacyPolicy() {
  return (
    <div className="page-container" style={{ paddingTop: '100px' }}>
      <nav className="navbar" style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}>
        <div className="nav-container">
          <a href="/" className="logo-link">
            <img src="https://files.builder.nu/27/34/2734d421-6cfa-45e7-808b-efde96a95ad8.png" alt="Larsen El Logo" className="nav-logo" />
          </a>
          <div className="nav-links">
            <MagneticButton href="/" className="nav-link">FORSIDE</MagneticButton>
          </div>
        </div>
      </nav>

      <main className="section-padding-massive bg-alabaster">
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', backgroundColor: '#fff', padding: '4rem', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
          <h1 className="section-title-massive" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Privatlivs- og Cookiepolitik</h1>
          
          <div style={{ lineHeight: '1.8', color: 'var(--text-main)', fontSize: '1.1rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', fontWeight: 600 }}>1. Generelt</h2>
            <p>
              Når du klikker ind på larsen-el.dk, indsamles en række oplysninger om dig, din computer og din adfærd på hjemmesiden. I denne persondatapolitik kan du læse detaljeret om de informationer vi indsamler, hvordan vi behandler dem, hvad vi bruger dem til, hvem der har adgang til oplysningerne, og hvem du kan kontakte, hvis du har spørgsmål eller indsigelser vedrørende de indsamlede oplysninger.
            </p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', fontWeight: 600 }}>2. Cookies</h2>
            <p>
              Hjemmesiden anvender "cookies", der er en tekstfil, som gemmes på din computer, mobil el. tilsvarende med det formål at genkende den, huske indstillinger, udføre statistik og målrette annoncer. Cookies kan ikke indeholde skadelig kode som f.eks. virus.
            </p>
            <p>
              Du kan til enhver tid slette eller blokere for cookies. Vi benytter nødvendige cookies for at få hjemmesiden til at fungere (f.eks. til at huske dit cookie-samtykke).
            </p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', fontWeight: 600 }}>3. Personoplysninger</h2>
            <p>
              <strong>Hvad indsamler vi?</strong><br/>
              Når du benytter vores kontaktformular, indsamler vi de oplysninger, du selv afgiver: Navn, telefonnummer, e-mailadresse samt en beskrivelse af din opgave (evt. medsendt billede).
            </p>
            <p>
              <strong>Formål</strong><br/>
              Formålet med indsamlingen er udelukkende at kunne besvare din henvendelse, udarbejde et tilbud og udføre det aftalte el-arbejde.
            </p>
            <p>
              <strong>Sikkerhed</strong><br/>
              Vi har truffet tekniske og organisatoriske foranstaltninger mod, at dine oplysninger hændeligt eller ulovligt bliver slettet, offentliggjort, fortabt, forringet eller kommer til uvedkommendes kendskab, misbruges eller i øvrigt behandles i strid med lovgivningen.
            </p>
            <p>
              <strong>Periode for opbevaring</strong><br/>
              Oplysningerne opbevares i det tidsrum, der er tilladt i henhold til lovgivningen (herunder bogføringsloven), og vi sletter dem, når de ikke længere er nødvendige for kundeforholdet.
            </p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', fontWeight: 600 }}>4. Indsigt og klager</h2>
            <p>
              Du har ret til at få oplyst, hvilke personoplysninger vi behandler om dig i et almindeligt format (dataportabilitet). Du kan desuden til enhver tid gøre indsigelse mod, at oplysninger anvendes. Du kan også tilbagekalde dit samtykke til, at der bliver behandlet oplysninger om dig. Hvis de oplysninger, der behandles om dig, er forkerte, har du ret til at de bliver rettet eller slettet.
            </p>
            <p>
              Henvendelse herom kan ske til vores e-mail nedenfor. Hvis du vil klage over vores behandling af dine personoplysninger, har du også mulighed for at tage kontakt til Datatilsynet.
            </p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2rem', marginBottom: '1rem', fontWeight: 600 }}>5. Udgiver</h2>
            <p>
              Hjemmesiden ejes og publiceres af:<br/><br/>
              <strong>Larsen El ApS</strong><br/>
              Egernæs 10<br/>
              4390 Vipperød<br/>
              CVR: 38255827<br/>
              Telefon: 22 15 73 59<br/>
              Email: elektriker@larsen-el.dk
            </p>
          </div>
        </div>
      </main>

      <footer style={{ backgroundColor: 'var(--bg-alabaster)', padding: '4rem 0 2rem 0', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1rem', color: 'var(--text-main)', margin: 0 }}>© 2026 Larsen El ApS. Alle rettigheder forbeholdes.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
