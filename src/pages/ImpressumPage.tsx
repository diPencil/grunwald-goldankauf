import LegalPageLayout from '../components/LegalPageLayout';

export default function ImpressumPage() {
  return (
    <LegalPageLayout title="Impressum">
      <div className="bg-gray-50 p-6 rounded-xl my-6">
          <h2 className="text-2xl font-bold text-[#123025] mb-4">Anbieter</h2>
          <p className="mb-4"><strong>GRÜNWALD GOLDHAUS</strong><br />
          Inhaber: Yahya Abdulrazaq Ajeel</p>
          
          <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Kontakt</h2>
          <p className="mb-4">
              <strong>Telefon:</strong> +49 159 01676009<br />
              <strong>E-Mail:</strong> service@mucgold.de<br />
              <strong>Website:</strong> https://grunwaldgoldankauf.de
          </p>
          
          <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Anschrift</h2>
          <p className="mb-4">
              Marktplatz 11<br />
              82031 Grünwald<br />
              Deutschland
          </p>

          <h2 className="text-xl font-bold text-[#123025] mt-6 mb-3">Weitere Betriebsstätte / Standort Fürstenfeldbruck:</h2>
          <p className="mb-4">
              Hauptstraße 2A<br />
              82256 Fürstenfeldbruck<br />
              Deutschland
          </p>

          <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Weitere Websites / Weitere Onlineauftritte</h2>
          <ul className="list-disc pl-5 mb-4 space-y-2">
            <li>
              <strong>GRÜNWALD GOLDANKAUF – München & Grünwald</strong><br />
              <a href="https://munchen-goldankauf.de/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://munchen-goldankauf.de/</a>
            </li>
            <li>
              <strong>GOLDHAUS Ankauf & Verkauf – Fürstenfeldbruck</strong><br />
              <a href="https://goldhaus-muenchen.de/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://goldhaus-muenchen.de/</a>
            </li>
          </ul>
      </div>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Verantwortlich für den Inhalt</h2>
      <p className="mb-4">Yahya Abdulrazaq Ajeel</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Haftungsausschluss</h2>
      <h3 className="text-xl font-bold text-[#123025] mt-6 mb-3">Haftung für Inhalte</h3>
      <p className="mb-4">Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.</p>
      
      <h3 className="text-xl font-bold text-[#123025] mt-6 mb-3">Haftung für Links</h3>
      <p className="mb-4">Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Urheberrecht</h2>
      <p className="mb-4">Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">Datenschutz</h2>
      <p className="mb-4">Die Nutzung unserer Webseite ist in der Regel ohne Angabe personenbezogener Daten möglich. Soweit auf unseren Seiten personenbezogene Daten (beispielsweise Name, Anschrift oder E-Mail-Adressen) erhoben werden, erfolgt dies, soweit möglich, stets auf freiwilliger Basis.</p>
      
      <p className="mt-8 text-sm text-gray-500"><strong>Stand:</strong> Januar 2025</p>
    </LegalPageLayout>
  );
}