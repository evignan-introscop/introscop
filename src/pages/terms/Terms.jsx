import React from "react";
import { Link, useLocation } from "react-router-dom";
import s from "./Terms.module.scss";

// Proiect pentru verificare internă. Confirmați practicile reale înainte de publicare.
// Păstrați adresa /terms pentru condiții. În Footer.js, linkul de confidențialitate
// trebuie să trimită la /terms?pagina=confidentialitate.
const PRIVACY_URL = "/terms?pagina=confidentialitate";

export default function Terms() {
  const { search } = useLocation();
  const privacy = new URLSearchParams(search).get("pagina") === "confidentialitate";
  const title = privacy ? "Politica de confidențialitate" : "Termeni și condiții de utilizare";
  const heading = React.useRef(null);

  React.useEffect(() => {
    const originalTitle = document.title;
    document.title = title + " | INTROSCOP";
    window.scrollTo(0, 0);
    if (heading.current) {
      heading.current.focus({ preventScroll: true });
    }
    return () => {
      document.title = originalTitle;
    };
  }, [title]);

  return (
    <div className={s.terms} lang="ro" data-aos="fade-up" style={{ overflowWrap: "anywhere" }}>
      <div className={s.container}>
        <div className={s.inner}>
          <h1 ref={heading} className={s.title} tabIndex={-1}>
            {title}
          </h1>
          {privacy ? <PrivacyPolicy /> : <SiteTerms />}
        </div>
      </div>
    </div>
  );
}

function PrivacyPolicy() {
  return (
    <>
      <p className={s.text}>
        <strong>„INTROSCOP” S.A.</strong> este operatorul datelor cu caracter personal prelucrate când vizitați introscop.md sau ne contactați. Ne puteți scrie la <a className={s.linking} href="mailto:privacy@introscop.md">privacy@introscop.md</a> sau prin poștă, pe str. Meșterul Manole 20, mun. Chișinău, Republica Moldova. Ne puteți suna la <a className={s.linking} href="tel:+37360202320">+373 60 20 23 20</a>.
      </p>
      <p className={s.text}>
        Puteți vizita site-ul fără să ne comunicați numele sau datele de contact. Dacă doriți un răspuns, avem nevoie de detaliile solicitării și de o modalitate de a vă contacta.
      </p>

      <h2 className={s.subTitle}>Ce date folosim și de ce</h2>
      <p className={s.text}>
        <strong>Vizitarea site-ului.</strong> Serverul înregistrează adresa IP, data și ora accesării, precum și pagina sau fișierul solicitat. Poate înregistra și tipul browserului și pagina de proveniență. Avem un interes legitim să asigurăm funcționarea și securitatea site-ului și să îi îmbunătățim conținutul.
      </p>
      <p className={s.text}>
        Folosim statisticile generale exclusiv pentru evaluarea și îmbunătățirea site-ului. Nu folosim datele de trafic pentru profilare individuală sau publicitate personalizată.
      </p>
      <p className={s.text}>
        <strong>Oferte de închiriere.</strong> Dacă solicitați o ofertă în nume propriu, folosim numele, datele de contact și cerințele privind spațiul pentru a pregăti oferta. Acesta este un demers pe care îl facem la cererea dumneavoastră înainte de încheierea contractului.
      </p>
      <p className={s.text}>
        <strong>Alte întrebări.</strong> Dacă cereți informații generale sau reprezentați o organizație, folosim mesajul, datele de contact și, după caz, numele organizației. Interesul nostru legitim este să răspundem și să gestionăm corespondența.
      </p>
      <p className={s.text}>
        <strong>Cererile privind datele personale.</strong> Legea nr. 195/2024 privind protecția datelor cu caracter personal ne obligă să examinăm cererea. Folosim doar datele necesare pentru a vă identifica, a găsi informațiile vizate și a vă răspunde.
      </p>

      <h2 className={s.subTitle}>Cât timp păstrăm datele</h2>
      <p className={s.text}>
        <strong>Jurnalele de acces și de securitate.</strong> Furnizorul de găzduire le păstrează în Republica Moldova și le șterge automat după <strong>180 de zile</strong> de la generare.
      </p>
      <p className={s.text}>
        <strong>Întrebările generale.</strong> Păstrăm mesajele pentru clarificări <strong>cel mult 6 luni</strong> de la ultimul nostru răspuns.
      </p>
      <p className={s.text}>
        <strong>Solicitările de ofertă. </strong>Păstrăm datele pe durata negocierilor și a valabilității ofertei. Dacă încheiem un contract, datele necesare executării acestuia intră în dosarul contractual.
      </p>
      <p className={s.text}>
        <strong>Exercitarea drepturilor. </strong>Păstrăm informațiile necesare până la soluționarea cererii și, în caz de contestație, până la soluționarea definitivă a acesteia.
      </p>
      <p className={s.text}>
        Datele pentru care legea impune o perioadă mai lungă de păstrare sunt păstrate pe durata obligatorie aplicabilă. Datele șterse din sistemele curente pot rămâne temporar în copiile de rezervă, până la înlocuirea acestora.
      </p>

      <h2 className={s.subTitle}>Cine are acces la date și cum le protejăm</h2>
      <p className={s.text}>
        Personalul autorizat și furnizorii de găzduire, asistență tehnică și comunicații au acces doar la datele necesare activității lor. Transmitem date autorităților când legea ne obligă.
      </p>
      <p className={s.text}>
        Conexiunea la site este criptată prin HTTPS. Furnizorul de găzduire restricționează accesul la servere și păstrează copii de rezervă pentru restaurarea datelor.
      </p>

      <h2 className={s.subTitle}>Cookie-uri și linkuri externe</h2>
      <p className={s.text}>
        Statisticile generale se bazează pe jurnalele serverului și nu necesită cookie-uri. În setările browserului puteți verifica, bloca sau șterge cookie-urile.
      </p>
      <p className={s.text}>
        Când urmați un link către o hartă, o rețea socială sau o aplicație de mesagerie, furnizorul poate primi adresa IP și date despre dispozitiv. Mesajelor trimise prin acel serviciu li se aplică politica de confidențialitate a furnizorului.
      </p>

      <h2 className={s.subTitle}>Dreptul la opoziție</h2>
      <p className={s.text}>
        <strong>Vă puteți opune oricând</strong>, din motive legate de situația dumneavoastră, prelucrării datelor pe baza interesului nostru legitim, inclusiv în scopuri statistice. Pentru marketing direct vă puteți opune fără justificare. Ne puteți scrie la <a className={s.linking} href="mailto:privacy@introscop.md">privacy@introscop.md</a>.
      </p>

      <h2 className={s.subTitle}>Celelalte drepturi</h2>
      <p className={s.text}>
        În condițiile legii, puteți cere acces la date și o copie a acestora, corectarea sau ștergerea datelor, restricționarea prelucrării ori portabilitatea datelor.
      </p>
      <p className={s.text}>
        Aveți dreptul, în condițiile legii, să nu fiți supus unei decizii bazate exclusiv pe prelucrare automată, inclusiv pe crearea de profiluri, dacă decizia produce efecte juridice sau vă afectează în mod similar într-o măsură semnificativă.
      </p>
      <p className={s.text}>
        Când prelucrarea se bazează pe consimțământ, îl puteți retrage oricând, inclusiv prin e-mail. Retragerea nu afectează legalitatea prelucrării anterioare.
      </p>

      <h2 className={s.subTitle}>Cum ne trimiteți o cerere</h2>
      <p className={s.text}>
        Scrieți-ne la <a className={s.linking} href="mailto:privacy@introscop.md">privacy@introscop.md</a> sau prin poștă la sediul societății. Spuneți-ne ce solicitați și cum vă putem răspunde. Dacă avem îndoieli întemeiate privind identitatea dumneavoastră, vă putem cere doar informațiile suplimentare necesare pentru a o confirma.
      </p>
      <p className={s.text}>
        În mod obișnuit, răspunsul este gratuit. Vă comunicăm măsurile luate fără întârzieri nejustificate, în <strong>cel mult o lună</strong> de la primire. Dacă nu dăm curs cererii, vă explicăm în același termen motivele și căile de contestare.
      </p>
      <p className={s.text}>
        În funcție de complexitatea și numărul cererilor, putem prelungi termenul cu <strong>cel mult două luni</strong>. Vă anunțăm în prima lună de la primirea cererii și vă explicăm motivele.
      </p>

      <h2 className={s.subTitle}>Dreptul de a depune o plângere</h2>
      <p className={s.text}>
        Dacă apreciați că v-am încălcat drepturile, puteți depune o plângere la Centrul Național pentru Protecția Datelor cu Caracter Personal. Vă puteți adresa și instanței de judecată.
      </p>

      <p className={s.text}>
        <Link className={s.linking} to="/terms">Termeni și condiții de utilizare</Link>
      </p>
    </>
  );
}

function SiteTerms() {
  return (
    <>
      <p className={s.text}>
        Societatea pe Acțiuni „INTROSCOP” administrează site-ul introscop.md. Aici găsiți informații despre spațiile industriale oferite spre închiriere, datele fiscale și bancare ale societății și documentele pe care aceasta le publică.
      </p>
      <p className={s.text}>
        <strong>Sediul societății.</strong> Str. Meșterul Manole 20, sectorul Ciocana, mun. Chișinău, Republica Moldova.
      </p>
      <p className={s.text}>
        <span style={{ whiteSpace: "nowrap" }}><strong>IDNO</strong> 1003600008563</span>{"      "}<span style={{ whiteSpace: "nowrap" }}><strong>Cod TVA</strong> 0400003</span>
      </p>

      <h2 className={s.subTitle}>Cum solicitați o ofertă de închiriere</h2>
      <p className={s.text}>
        Pentru a afla ce spații sunt disponibile, ce suprafețe și dotări au sau pentru a solicita o ofertă, sunați la <a className={s.linking} href="tel:+37360202320">+373 60 20 23 20</a>.
      </p>
      <p className={s.text}>
        Solicitarea unei oferte nu implică rezervarea spațiului. Prețul și celelalte condiții ale închirierii se stabilesc prin contract.
      </p>

      <h2 className={s.subTitle}>Utilizarea materialelor de pe site</h2>
      <p className={s.text}>
        Drepturile asupra textelor, fotografiilor, siglelor și celorlalte materiale de pe site aparțin societății „INTROSCOP” S.A. sau altor titulari de drepturi.
      </p>
      <p className={s.text}>
        Puteți folosi materialele în limitele permise de lege sau de licența aplicabilă. Pentru reproducere, republicare, distribuire sau utilizare comercială în afara acestor limite, obțineți în prealabil acordul titularului drepturilor.
      </p>
      <p className={s.text}>
        Pentru a solicita acordul societății, ne puteți suna la numărul de mai sus. Indicați materialul pe care doriți să îl folosiți și în ce scop.
      </p>

      <h2 className={s.subTitle}>Linkuri către introscop.md</h2>
      <p className={s.text}>
        Puteți publica linkuri către paginile publice ale site-ului fără aprobare prealabilă. Indicați corect destinația linkului și evitați formulările care ar sugera în mod fals că „INTROSCOP” S.A. vă recomandă, vă sponsorizează sau este partenerul dumneavoastră.
      </p>
      <p className={s.text}>
        Publicarea unui link nu vă acordă, prin ea însăși, dreptul de a folosi sigla societății sau de a copia conținutul paginii.
      </p>

      <h2 className={s.subTitle}>Servicii externe</h2>
      <p className={s.text}>
        Unele linkuri deschid hărți, rețele sociale sau aplicații de mesagerie. Când accesați un astfel de serviciu, se aplică și condițiile furnizorului respectiv.
      </p>

      <h2 className={s.subTitle}>Informații pentru consumatori</h2>
      <p className={s.text}>
        Puteți contacta Inspectoratul de Stat pentru Supravegherea Produselor Nealimentare și Protecția Consumatorilor la <a className={s.linking} href="tel:+37322515151">+373 22 51 51 51</a> sau prin intermediul site-ului <a className={s.linking} href="https://consumator.gov.md/ro/contacte" referrerPolicy="no-referrer">consumator.gov.md</a>.
      </p>
      <p className={s.text}>
        Pentru detalii despre folosirea datelor personale, consultați <Link className={s.linking} to={PRIVACY_URL}>Politica de confidențialitate</Link>.
      </p>
    </>
  );
}
