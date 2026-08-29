import LegalPageLayout from '../components/LegalPageLayout';

export default function DatenschutzPage() {
  return (
    <LegalPageLayout title="Datenschutzerklärung">
      <div className="bg-yellow-50 p-6 rounded-xl border-l-4 border-[#D4AF37] my-6">
          <p className="mb-0"><strong>Wichtiger Hinweis:</strong> Diese Datenschutzerklärung informiert Sie über die Verarbeitung Ihrer personenbezogenen Daten durch GRÜNWALD GOLDHAUS.</p>
      </div>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">1. Verantwortlicher</h2>
      <div className="bg-gray-50 p-6 rounded-xl my-6">
          <p className="mb-4"><strong>GRÜNWALD GOLDHAUS</strong><br />
          Inhaber: Yahya Abdulrazaq Ajeel</p>
          
          <p className="mb-4">
              <strong>Telefon:</strong> +49 159 01676009<br />
              <strong>E-Mail:</strong> service@mucgold.de<br />
              <strong>Website:</strong> https://grunwaldgoldankauf.de
          </p>
          
          <p className="mb-0">
              Marktplatz 11<br />
              82031 Grünwald<br />
              Deutschland
          </p>
      </div>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">2. Erhebung und Verarbeitung personenbezogener Daten</h2>
      
      <h3 className="text-xl font-bold text-[#123025] mt-6 mb-3">2.1 Kontaktformular</h3>
      <p className="mb-4">Wenn Sie unser Kontaktformular nutzen, erheben wir folgende Daten:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Name (freiwillig)</li>
          <li>E-Mail-Adresse (freiwillig)</li>
          <li>Nachricht (freiwillig)</li>
      </ul>
      <p className="mb-2"><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)</p>
      <p className="mb-2"><strong>Zweck:</strong> Bearbeitung Ihrer Anfrage und Kontaktaufnahme</p>
      <p className="mb-4"><strong>Speicherdauer:</strong> Die Daten werden gelöscht, sobald die Bearbeitung Ihrer Anfrage abgeschlossen ist.</p>
      
      <h3 className="text-xl font-bold text-[#123025] mt-6 mb-3">2.2 WhatsApp-Kontakt</h3>
      <p className="mb-4">Bei der Nutzung unseres WhatsApp-Services werden folgende Daten verarbeitet:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Telefonnummer</li>
          <li>Nachrichteninhalt</li>
          <li>Zeitstempel der Nachrichten</li>
      </ul>
      <p className="mb-2"><strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)</p>
      <p className="mb-4"><strong>Zweck:</strong> Kommunikation und Beratung</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">3. Cookies und Tracking</h2>
      <p className="mb-4">Unsere Website verwendet keine Tracking-Cookies oder Analyse-Tools. Es werden lediglich technisch notwendige Cookies verwendet, die für die Funktionalität der Website erforderlich sind.</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">4. Datenweitergabe</h2>
      <p className="mb-4">Ihre personenbezogenen Daten werden grundsätzlich nicht an Dritte weitergegeben. Ausnahmen bestehen nur, wenn:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Sie ausdrücklich eingewilligt haben</li>
          <li>die Weitergabe zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist</li>
          <li>die Weitergabe zur Erfüllung einer rechtlichen Verpflichtung erforderlich ist</li>
      </ul>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">5. Ihre Rechte</h2>
      <p className="mb-4">Sie haben folgende Rechte bezüglich Ihrer personenbezogenen Daten:</p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
          <li><strong>Auskunftsrecht</strong> (Art. 15 DSGVO)</li>
          <li><strong>Recht auf Berichtigung</strong> (Art. 16 DSGVO)</li>
          <li><strong>Recht auf Löschung</strong> (Art. 17 DSGVO)</li>
          <li><strong>Recht auf Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO)</li>
          <li><strong>Recht auf Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
          <li><strong>Widerspruchsrecht</strong> (Art. 21 DSGVO)</li>
      </ul>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">6. Beschwerderecht</h2>
      <p className="mb-4">Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer personenbezogenen Daten durch uns zu beschweren.</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">7. Datensicherheit</h2>
      <p className="mb-4">Wir verwenden geeignete technische und organisatorische Sicherheitsmaßnahmen, um Ihre Daten gegen zufällige oder vorsätzliche Manipulationen, teilweisen oder vollständigen Verlust, Zerstörung oder gegen den unbefugten Zugriff Dritter zu schützen.</p>
      
      <h2 className="text-2xl font-bold text-[#123025] mt-8 mb-4">8. Änderungen dieser Datenschutzerklärung</h2>
      <p className="mb-4">Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu aktualisieren. Die aktuelle Version finden Sie stets auf dieser Seite.</p>
      
      <p className="mt-8 text-sm text-gray-500"><strong>Stand:</strong> Januar 2025</p>
    </LegalPageLayout>
  );
}