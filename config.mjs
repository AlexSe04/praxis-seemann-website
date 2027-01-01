// Zentrale Stammdaten der Praxis-Website.
// NAP (Name, Adresse, Telefon) wird überall aus diesen Werten erzeugt,
// damit die Schreibweise auf jeder Seite exakt gleich bleibt.

// Hauptdomain ohne www (www.praxis-seemann.at leitet per Cloudflare-Redirect-Rule 301 hierher weiter).
export const SITE_URL = (process.env.SITE_URL || 'https://praxis-seemann.at').replace(/\/$/, '');

// Online-Terminbuchung über eTermin.
// Mit JavaScript öffnet „Termin buchen“ die Buchungsseite in einem Fenster über der Website
// (iframe wird erst beim Klick erzeugt), ohne JavaScript in einem neuen Tab.
export const BOOKING_URL = process.env.BOOKING_URL || 'https://www.eTermin.net/psyche1010';

// Steuert den eTermin-Abschnitt der Datenschutzerklärung. ETERMIN_ENABLED=0 blendet ihn aus
// (z. B. wenn BOOKING_URL auf einen anderen Anbieter zeigt).
export const ETERMIN_ENABLED = process.env.ETERMIN_ENABLED !== '0';

export const person = {
  name: 'Mag.a Alexandra Seemann, BA pth.',
  shortName: 'Alexandra Seemann',
  givenName: 'Alexandra',
  familyName: 'Seemann',
  prefix: 'Mag.a',
  suffix: 'BA pth.',
  job: 'Psychotherapeutin',
  method: 'Systemische Therapie',
  hours: 'Über 2.000 Therapiestunden'
};

export const contact = {
  street: 'Gussenbauergasse 1/21',
  zip: '1090',
  city: 'Wien',
  district: 'Alsergrund',
  country: 'AT',
  phone: '+43 670 203 6558',
  phoneHref: 'tel:+436702036558',
  email: 'psyche1010@outlook.at',
  emailHref: 'mailto:psyche1010@outlook.at',
  routeUrl: 'https://www.google.com/maps/dir/?api=1&destination=Gussenbauergasse+1%2C+1090+Wien&travelmode=transit',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Gussenbauergasse%201%2C%201090%20Wien&z=16&hl=de&output=embed',
  transit: [
    ['U-Bahn', 'U4 · Friedensbrücke'],
    ['Straßenbahn', '5, 33, D · Franz-Josefs-Bahnhof'],
    ['S-Bahn & Regionalzug', 'S40, R40, R42 · Franz-Josefs-Bahnhof']
  ]
};

// Profile auf anderen Plattformen (auch als „sameAs“ in den strukturierten Daten).
// LinkedIn: Hier muss die öffentliche Profil-URL stehen (https://www.linkedin.com/in/…).
// Leer gelassen, wird der jeweilige Link nicht angezeigt.
export const profiles = {
  google: 'https://maps.app.goo.gl/RZCw5cMaDNqVEAzh9',
  linkedin: process.env.LINKEDIN_URL || 'https://www.linkedin.com/in/alexandra-seemann'
};

export const intakt = {
  name: 'intakt – Therapiezentrum für Menschen mit Essstörungen',
  url: 'https://www.intakt.at'
};

export const prices = {
  einzel: 140,
  paar: 180,
  online: 115,
  minutes: 50
};

// Kostenzuschüsse der gesetzlichen Krankenversicherungen pro Sitzung,
// mit Link auf die offizielle Informationsseite zur Psychotherapie.
export const zuschuesse = [
  ['ÖGK', '33,70', 'https://www.sozialversicherung.gv.at/cdscontent/?contentid=10007.870222&portal=oegkportal'],
  ['SVS', '50,00', 'https://www.svs.at/cdscontent/?contentid=10007.816748&portal=svsportal'],
  ['BVAEB', '50,20', 'https://www.bvaeb.at/cdscontent/?contentid=10007.840357&portal=bvaebbportal'],
  ['KFA Wien', '39,00', 'https://www.kfawien.at/web/leistungen/krankheit/aerztliche-versorgung']
];
