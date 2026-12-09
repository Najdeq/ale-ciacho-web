// Dane konfiguratora tortu. Tu zmieniasz smaki, kolory, dodatki i ceny –
// reszta strony dostosuje się sama.
//
// UWAGA: ceny poniżej to PROPOZYCJA wyliczona z cennika na stronie
// (od 150 zł / od 280 zł / od 500 zł). Do potwierdzenia przez Magdę.

export const OKAZJE = [
  { id: 'urodziny', label: 'Urodziny', emoji: '🎈', formValue: 'Urodziny', topper: 'Sto lat!' },
  { id: 'dziecko', label: 'Dla dziecka', emoji: '🧸', formValue: 'Urodziny', topper: 'Hurra!' },
  { id: 'wesele', label: 'Ślub / Wesele', emoji: '💍', formValue: 'Ślub / Wesele', topper: 'Mr & Mrs' },
  { id: 'komunia', label: 'Komunia', emoji: '🕊️', formValue: 'Pierwsza Komunia', topper: 'I Komunia' },
  { id: 'chrzciny', label: 'Chrzciny', emoji: '👶', formValue: 'Chrzciny', topper: 'Chrzest' },
  { id: 'inne', label: 'Inna okazja', emoji: '✨', formValue: 'Inne', topper: '' },
]

// Ile porcji mieści dany wariant pięter (min–max).
export const PIETRA = [
  { n: 1, label: '1 piętro', min: 6, max: 20 },
  { n: 2, label: '2 piętra', min: 15, max: 45 },
  { n: 3, label: '3 piętra', min: 35, max: 80 },
  { n: 4, label: '4 piętra', min: 60, max: 120 },
]
export const PORCJE_MIN = 6
export const PORCJE_MAX = 120

// Tort ma zawsze DWA smaki na piętro (np. krem Kinder Bueno + krem pistacjowy).
// Przy kilku piętrach każde piętro może mieć własną parę.
// cream = kolor kremu w przekroju, dots = kropki owoców/kawałków w kremie,
// cocoa = smak czekoladowy (biszkopt w przekroju robi się kakaowy), extra = dopłata zł/porcję.
export const SMAKI_NA_PIETRO = 2
export const SMAKI = [
  { id: 'ferrero', label: 'Ferrero Rocher', cream: '#c9a26b', dots: '#7a4a2a', cocoa: true, extra: 0 },
  { id: 'kinder', label: 'Kinder Bueno', cream: '#e9cfa6', dots: '#7a4a2a', extra: 0 },
  { id: 'pistacja', label: 'Pistacja', cream: '#b5cc87', extra: 1 },
  { id: 'nutella', label: 'Nutella', cream: '#8a5a3c', cocoa: true, extra: 0 },
  { id: 'czekolada', label: 'Czekolada', cream: '#6b4430', cocoa: true, extra: 0 },
  { id: 'wanilia', label: 'Wanilia', cream: '#fff2d6', extra: 0 },
  { id: 'malina', label: 'Malina', cream: '#f3b6c3', dots: '#d6455d', extra: 0 },
  { id: 'truskawka', label: 'Truskawka', cream: '#f8c9cf', dots: '#e85a6f', extra: 0 },
  { id: 'wisnia', label: 'Wiśnia', cream: '#e6a3ad', dots: '#8e1f35', extra: 0 },
  { id: 'karmel', label: 'Słony karmel', cream: '#d29a55', extra: 0 },
  { id: 'biala', label: 'Biała czekolada', cream: '#fbf3e2', extra: 0 },
  { id: 'marakuja', label: 'Marakuja', cream: '#f7d77a', dots: '#e0a21c', extra: 1 },
]
export const SPONGE_JASNY = '#f3dfb4'
export const SPONGE_KAKAO = '#6b4430'

export const KOLORY = [
  { id: 'bialy', label: 'Kremowa biel', hex: '#fbf4ea', shade: '#eadfcd' },
  { id: 'roz', label: 'Pudrowy róż', hex: '#f8cbd6', shade: '#ecaabb' },
  { id: 'lawenda', label: 'Lawenda', hex: '#e3d0ef', shade: '#ccb2df' },
  { id: 'mieta', label: 'Mięta', hex: '#cdebe5', shade: '#a9d6cd' },
  { id: 'blekit', label: 'Błękit', hex: '#cfe3f6', shade: '#a9c8e8' },
  { id: 'czekolada', label: 'Czekolada', hex: '#8a5a44', shade: '#6d4433' },
]

export const DODATKI = [
  { id: 'kwiaty', label: 'Kwiaty', emoji: '🌸', price: 40 },
  { id: 'drip', label: 'Polewa drip', emoji: '🍫', price: 30 },
  { id: 'zloto', label: 'Złote akcenty', emoji: '✨', price: 40 },
  { id: 'owoce', label: 'Świeże owoce', emoji: '🍓', price: 35 },
  { id: 'napis', label: 'Topper z napisem', emoji: '🏷️', price: 30 },
  { id: 'figurka', label: 'Figurka cukrowa', emoji: '🦄', price: 80 },
]

// Wycena orientacyjna:
// porcje × cena za porcję (+ dopłata za smak premium, np. pistacja) + dopłata za piętra + dodatki,
// nie mniej niż PRICE_MIN. Pokazujemy przedział od–do (do = +PRICE_SPREAD).
export const PRICE_PER_PORTION = 9
export const PRICE_PER_TIER = { 1: 0, 2: 60, 3: 150, 4: 260 }
export const PRICE_MIN = 150
export const PRICE_SPREAD = 0.2

// smaki: lista id wszystkich wybranych smaków (ze wszystkich pięter);
// dopłata za smak premium liczona raz, wg najdroższego wybranego smaku.
export function wycena({ porcje, pietra, smaki, dodatki }) {
  const extra = Math.max(0, ...SMAKI.filter(s => smaki.includes(s.id)).map(s => s.extra))
  const perPortion = PRICE_PER_PORTION + extra
  const extras = DODATKI.filter(d => dodatki.includes(d.id)).reduce((sum, d) => sum + d.price, 0)
  const base = Math.max(PRICE_MIN, porcje * perPortion + (PRICE_PER_TIER[pietra] || 0)) + extras
  const round = v => Math.round(v / 10) * 10
  return { od: round(base), do: round(base * (1 + PRICE_SPREAD)) }
}

// Najmniejsza liczba pięter, która zmieści podaną liczbę porcji.
export function pietraDla(porcje) {
  return (PIETRA.find(p => porcje <= p.max) || PIETRA[PIETRA.length - 1]).n
}
