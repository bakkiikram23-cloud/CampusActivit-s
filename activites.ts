
export type Activite = {
  id: string;
  titre: string;
  categorie: 'atelier' | 'conference' | 'visite' | 'forum';
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
};

export const ACTIVITES: Activite[] = [
  {id: 'a1',titre: 'Atelier Expo',categorie: 'atelier',lieu: 'FSA Ouarzazate',description: 'Atelier de découverte de Expo.',capacite: 12,inscrits: 9,placesRestantes: 3,},
  {id: 'a2',titre: 'Initiation Git',categorie: 'atelier',lieu: 'FSA Ouarzazate',description: 'Initiation à Git.',capacite: 18,inscrits: 18,placesRestantes: 0,},
  {id: 'a3',titre: 'Conférence IA',categorie: 'conference',lieu: 'FSA Ouarzazate',description: 'Conférence sur l’intelligence artificielle.',capacite: 60,inscrits: 45,placesRestantes: 15,},
  {id: 'a4',titre: 'Visite laboratoire',categorie: 'visite',lieu: 'Laboratoire FSA',description: 'Visite du laboratoire.',capacite: 15,inscrits: 12,placesRestantes: 3,},
  {id: 'a5',titre: 'UX mobile',categorie: 'atelier',lieu: 'FSA Ouarzazate',description: 'Atelier UX mobile.',capacite: 20,inscrits: 11,placesRestantes: 9,},
  {id: 'a6',titre: 'Forum stages',categorie: 'forum',lieu: 'Hall FSA',description: 'Forum des stages.',capacite: 80,inscrits: 70,placesRestantes: 10,},
];
