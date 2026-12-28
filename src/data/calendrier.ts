export interface Rendezvous { debut: string; fin: string; nom: string; lieu: string; type: string }
/** Dates relevées dans les documents de la FFN et de World Aquatics (décembre 2026). */
export const calendrier: Rendezvous[] = [
  { debut: '2027-03-19', fin: '2027-03-21', nom: 'Giant Open, avec la 3 Nations Cup le 21 mars', lieu: 'Saint-Denis', type: 'France' },
  { debut: '2027-04-27', fin: '2027-05-02', nom: 'Championnats de France U18', lieu: 'Lieu à confirmer', type: 'France' },
  { debut: '2027-05-29', fin: '2027-06-03', nom: 'Championnats de France Élite (bassin de 50 m)', lieu: 'Dunkerque', type: 'France' },
  { debut: '2027-06-16', fin: '2027-06-18', nom: "Championnats d'Europe U23", lieu: 'Istanbul, Turquie', type: 'International' },
  { debut: '2027-06-18', fin: '2027-06-20', nom: 'Coupe de la COMEN', lieu: 'Athènes, Grèce', type: 'International' },
  { debut: '2027-06-29', fin: '2027-07-04', nom: "Championnats d'Europe juniors", lieu: 'Bjelovar, Croatie', type: 'International' },
  { debut: '2027-07-03', fin: '2027-07-08', nom: 'Championnats du monde : eau libre', lieu: 'Budapest, Hongrie', type: 'Mondiaux' },
  { debut: '2027-07-10', fin: '2027-07-18', nom: 'Championnats du monde : natation course', lieu: 'Budapest, Hongrie', type: 'Mondiaux' },
  { debut: '2027-07-25', fin: '2027-07-31', nom: 'Festival olympique de la jeunesse européenne', lieu: 'Lignano Sabbiadoro, Italie', type: 'International' },
  { debut: '2027-08-02', fin: '2027-08-08', nom: 'Jeux mondiaux universitaires', lieu: 'Chungcheong, Corée du Sud', type: 'International' },
  { debut: '2027-08-16', fin: '2027-08-20', nom: 'Championnats du monde juniors', lieu: 'Oeiras, Portugal', type: 'International' },
  { debut: '2027-11-04', fin: '2027-11-07', nom: 'Championnats de France Élite (bassin de 25 m)', lieu: 'Lieu à confirmer', type: 'France' },
];
export function plage(r: Rendezvous): string {
  const a = new Date(r.debut), b = new Date(r.fin);
  const m = (d: Date) => d.toLocaleDateString('fr-FR', { month: 'long', timeZone: 'UTC' });
  const j = (d: Date) => (d.getUTCDate() === 1 ? '1er' : String(d.getUTCDate()));
  return m(a) === m(b) ? `${j(a)} au ${j(b)} ${m(b)}` : `${j(a)} ${m(a)} au ${j(b)} ${m(b)}`;
}
