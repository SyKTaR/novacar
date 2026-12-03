export type ServiceCategoryId = "jantes" | "peinture" | "lustrage" | "leasing";

export type ServiceItem = {
  title: string;
  /** Montant affiché au public, ou absence de tarif fixe. */
  priceTtc: number | "Sur devis";
  unit?: string;
  /**
   * Brief interne pour le photographe (ce que doit montrer la photo à venir),
   * repris du concept de la maquette. Conservé dans la donnée pour préparer
   * les futures prises de vue ; l'interface affiche un placeholder générique
   * tant qu'aucune photo n'est fournie (voir `photo`).
   */
  shotBrief: string;
  /**
   * Photo réelle de la prestation, une fois fournie par Lucas
   * (nom de la variante optimisée dans src/assets/photos). Si absente, la
   * ligne affiche un numéro à la place de la vignette.
   */
  photo?: PhotoName;
  /**
   * true = contenu non confirmé à signaler dans l'interface. Tous les
   * tarifs présents dans la liste actuelle ont été fournis par Lucas ; la
   * propriété reste disponible pour identifier d'éventuels ajouts futurs.
   */
  isPlaceholder?: boolean;
};

import type { PhotoName } from "./photos";

export type ServiceCategory = {
  id: ServiceCategoryId;
  /** Titre affiché au-dessus du carrousel (usage interne / aria-label). */
  label: string;
  /** Étiquette verticale affichée sur le bord du panneau. */
  tag: string;
  items: ServiceItem[];
};

/**
 * Tarifs "Rénovation jantes", "Retouche peinture" et "Lustrage".
 *
 * L'intégralité des prestations et montants ci-dessous a été confirmée par
 * Lucas le 20 août 2026. Les demandes sans montant fixe sont explicitement
 * représentées par la valeur "Sur devis".
 *
 * Mise à jour du 16 novembre 2026 : tarifs particuliers TTC fournis directement
 * par Novacar (plus de conversion depuis un montant HT). Le montant TTC est la
 * seule source utilisée pour l'affichage public.
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "jantes",
    label: "Rénovation jantes",
    tag: "Retouche de jantes",
    items: [
      {
        title: "Jante classique",
        priceTtc: 79,
        unit: "jante",
        shotBrief: "Jante alu argent brossée, 3/4 face, fond sombre",
        photo: "jante-argent",
      },
      {
        title: "Jante polie bi-ton",
        priceTtc: 99,
        unit: "jante",
        shotBrief: "Jante bi-ton : face polie brillante + creux anthracite",
        photo: "jante-polie-biton",
      },
      {
        title: "Jante noire",
        priceTtc: 89,
        unit: "jante",
        shotBrief: "Jante noire rénovée, vue de face sur fond sombre",
        photo: "jante-noire",
      },
      {
        title: "Jante mate/satinée",
        priceTtc: 89,
        unit: "jante",
        shotBrief: "Jante finition mate ou satinée, détail de matière",
        photo: "jante-anthracite-etrier-jaune",
      },
      {
        title: "Jante finition effet chrome",
        priceTtc: 99,
        unit: "jante",
        shotBrief: "Jante avec finition effet chrome, éclairage contrôlé",
        photo: "jante-chrome",
      },
      {
        title: "Jante avec arrachement, vernie ou repeinte",
        priceTtc: "Sur devis",
        shotBrief: "Détail d’une jante nécessitant une reprise spécifique",
        photo: "01-jante-avant",
      },
    ],
  },
  {
    id: "peinture",
    label: "Retouche de peinture",
    tag: "Retouche de peinture",
    items: [
      {
        title: "Retouche par choc",
        priceTtc: 89,
        unit: "impact",
        shotBrief: "Impact de choc sur portière, lumière rasante",
        photo: "02-bouclier-rouge-apres",
      },
      {
        title: "Retouche par choc — teinte nacrée",
        priceTtc: 99,
        unit: "impact",
        shotBrief: "Peinture nacrée, détail du raccord de teinte au soleil",
        photo: "peinture-teinte-nacree",
      },
      {
        title: "Retouche de rétroviseur/poignée",
        priceTtc: 29,
        unit: "élément",
        shotBrief: "Rétroviseur ou poignée avec retouche localisée",
        photo: "peinture-retroviseur",
      },
      {
        title: "Retouche d’élargisseur",
        priceTtc: 29,
        unit: "élément",
        shotBrief: "Élargisseur d’aile avec retouche localisée",
        photo: "peinture-elargisseur",
      },
      {
        title: "Retouche baguette de porte",
        priceTtc: 39,
        unit: "élément",
        shotBrief: "Baguette de porte après reprise de peinture",
        photo: "peinture-baguette-porte",
      },
      {
        title: "Rénovation d’optique avec vernis",
        priceTtc: "Sur devis",
        shotBrief: "Optique rénové et reverni, détail avant/après",
        photo: "peinture-optique",
      },
    ],
  },
  {
    id: "lustrage",
    label: "Lustrage",
    tag: "Lustrage",
    items: [
      {
        title: "Lustrage d’un élément",
        priceTtc: "Sur devis",
        photo: "lustrage-service",
        shotBrief: "Élément de carrosserie lustré, reflet net en lumière rasante",
      },
    ],
  },
  {
    id: "leasing",
    label: "Préparation restitution leasing",
    tag: "Leasing",
    items: [
      {
        title: "Pack 1 jante + 1 retouche de peinture",
        priceTtc: 159,
        shotBrief: "Une jante monoton sans arrachement et une retouche de peinture (format A4)",
        photo: "leasing-pack-1",
      },
      {
        title: "Pack 4 jantes classiques",
        priceTtc: 279,
        shotBrief: "Quatre jantes classiques rénovées avant restitution",
        photo: "leasing-pack-classique",
      },
      {
        title: "Pack 4 jantes polies bi-ton",
        priceTtc: 399,
        shotBrief: "Quatre jantes polies bi-ton rénovées avant restitution",
        photo: "leasing-pack-biton",
      },
    ],
  },
];

export function formatServicePrice(item: ServiceItem): string {
  if (typeof item.priceTtc !== "number") return item.priceTtc;
  return `À partir de ${item.priceTtc}\u00a0€ TTC${item.unit ? ` / ${item.unit}` : ""}`;
}
