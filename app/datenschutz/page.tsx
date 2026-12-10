import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";

export const metadata: Metadata = { title: "Datenschutz" };

// PLATZHALTER: Datenschutzerklärung (z. B. per Generator oder Anwalt) einfügen
export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutz">
      <p>Die Datenschutzerklärung folgt in Kürze.</p>
    </LegalPage>
  );
}
