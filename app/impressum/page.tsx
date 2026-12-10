import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { site } from "../lib/content";

export const metadata: Metadata = { title: "Impressum" };

// PLATZHALTER: Pflichtangaben nach § 5 DDG vollständig eintragen
export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {site.company}
        <br />
        [Straße Hausnummer]
        <br />
        [PLZ] {site.city}
      </p>
      <h2>Vertreten durch</h2>
      <p>[Geschäftsführer:in]</p>
      <h2>Registereintrag</h2>
      <p>
        Registergericht: [Amtsgericht]
        <br />
        Registernummer: [HRB …]
      </p>
      <h2>Kontakt</h2>
      <p>E-Mail: {site.email}</p>
      <h2>Umsatzsteuer-ID</h2>
      <p>[USt-IdNr.]</p>
    </LegalPage>
  );
}
