export type JinkaStatus = "synced" | "pending" | "error";
export type DealStage =
  | "nouveau-contact"
  | "visite-planifiee"
  | "offre-faite"
  | "compromis-signe"
  | "acte-signe";

export interface Deal {
  id: string;
  property: string;
  client: string;
  price: string;
  agent: string;
  stage: DealStage;
  jinkaStatus: JinkaStatus;
  type: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  budget: string;
  status: string;
  statusColor: "blue" | "yellow" | "green" | "gray";
}

export interface Listing {
  id: string;
  address: string;
  size: string;
  price: string;
  jinkaStatus: JinkaStatus;
  type: string;
}

export const PIPELINE_STAGES: { id: DealStage; label: string }[] = [
  { id: "nouveau-contact", label: "Nouveau contact" },
  { id: "visite-planifiee", label: "Visite planifiée" },
  { id: "offre-faite", label: "Offre faite" },
  { id: "compromis-signe", label: "Compromis signé" },
  { id: "acte-signe", label: "Acte signé" },
];

export const DEMO_DEALS: Deal[] = [
  {
    id: "1",
    property: "Appt. Haussmannien — Paris 8e",
    client: "Sophie Marchand",
    price: "1 240 000 €",
    agent: "Marie Dupont",
    stage: "compromis-signe",
    jinkaStatus: "synced",
    type: "Appartement",
  },
  {
    id: "2",
    property: "Villa Contemporaine — Bordeaux Chartrons",
    client: "Antoine & Lucie Bernard",
    price: "875 000 €",
    agent: "Thomas Leroy",
    stage: "offre-faite",
    jinkaStatus: "synced",
    type: "Villa",
  },
  {
    id: "3",
    property: "Studio Meublé — Lyon 2e",
    client: "Hugo Petit",
    price: "195 000 €",
    agent: "Marie Dupont",
    stage: "visite-planifiee",
    jinkaStatus: "pending",
    type: "Studio",
  },
  {
    id: "4",
    property: "Maison avec Jardin — Marseille 13e",
    client: "Isabelle Moreau",
    price: "520 000 €",
    agent: "Thomas Leroy",
    stage: "nouveau-contact",
    jinkaStatus: "error",
    type: "Maison",
  },
  {
    id: "5",
    property: "Loft Industriel — Paris 11e",
    client: "Marc Fontaine",
    price: "690 000 €",
    agent: "Marie Dupont",
    stage: "acte-signe",
    jinkaStatus: "synced",
    type: "Loft",
  },
];

export const DEMO_CLIENTS: Client[] = [
  {
    id: "1",
    name: "Sophie Marchand",
    phone: "+33 6 12 34 56 78",
    email: "sophie.marchand@gmail.com",
    budget: "1,2M – 1,5M €",
    status: "Acheteur actif",
    statusColor: "blue",
  },
  {
    id: "2",
    name: "Antoine Bernard",
    phone: "+33 6 23 45 67 89",
    email: "antoine.bernard@pro.fr",
    budget: "800k – 950k €",
    status: "En négociation",
    statusColor: "yellow",
  },
  {
    id: "3",
    name: "Hugo Petit",
    phone: "+33 6 34 56 78 90",
    email: "hugo.petit@outlook.fr",
    budget: "180k – 220k €",
    status: "Premier achat",
    statusColor: "blue",
  },
  {
    id: "4",
    name: "Isabelle Moreau",
    phone: "+33 6 45 67 89 01",
    email: "i.moreau@orange.fr",
    budget: "500k – 600k €",
    status: "Recherche active",
    statusColor: "blue",
  },
  {
    id: "5",
    name: "Marc Fontaine",
    phone: "+33 6 56 78 90 12",
    email: "marc.fontaine@sfr.fr",
    budget: "650k – 750k €",
    status: "Transaction conclue",
    statusColor: "green",
  },
];

export const DEMO_LISTINGS: Listing[] = [
  {
    id: "1",
    address: "12 Rue de la Paix, Paris 2e",
    size: "85 m²",
    price: "990 000 €",
    jinkaStatus: "synced",
    type: "Appartement",
  },
  {
    id: "2",
    address: "8 Quai des Chartrons, Bordeaux",
    size: "145 m²",
    price: "875 000 €",
    jinkaStatus: "pending",
    type: "Villa",
  },
  {
    id: "3",
    address: "3 Place Bellecour, Lyon 2e",
    size: "42 m²",
    price: "210 000 €",
    jinkaStatus: "error",
    type: "Studio",
  },
];
