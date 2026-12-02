import type { Localized } from "@/lib/localized";
import { withFrenchSpacing } from "@/lib/typography";
import { GUIDE_SLUGS, type GuideId } from "./guide-slugs";
import type { ServiceId } from "./service-slugs";

// Guides: articles that answer one question a client types into Google
// ("combien coûte un site web au Cameroun"), each linking to the service it
// leads to. Pages: [locale]/guides (the list) and [locale]/guides/[slug].
//
// Only write what's true. JPFW's own prices come from pricing.ts (the
// "prices" block reads them, so they never drift); figures about the market
// say where they come from.

// The article body: a few kinds of blocks, so the layout stays the site's.
export type GuideBlock =
  | { type: "p"; text: Localized }
  | { type: "list"; items: Localized[] }
  // JPFW's prices for these pricing.ts tiers, as a table.
  | { type: "prices"; tiers: string[]; note: Localized }
  // A checklist of questions, shown with ticks.
  | { type: "checklist"; items: Localized[] };

export type Guide = {
  id: GuideId;
  slug: Localized;
  title: Localized; // the H1 and the page title: the question, as typed
  metaDescription: Localized; // ≤ ~155 characters
  // First paragraph: the answer in two or three sentences, for readers in a
  // hurry and for Google's and AI tools' summaries.
  answer: Localized;
  readMinutes: number;
  published: string; // YYYY-MM-DD
  sections: { heading: Localized; blocks: GuideBlock[] }[];
  // The service this guide leads to (the closing call to action).
  service: ServiceId;
};

export const guides: Guide[] = withFrenchSpacing([
  {
    id: "website-cost",
    slug: GUIDE_SLUGS["website-cost"],
    title: {
      en: "How much does a website cost in Cameroon in 2026?",
      fr: "Combien coûte un site web au Cameroun en 2026 ?",
    },
    metaDescription: {
      en: "Website prices in Cameroon in 2026: showcase site, online store, e-commerce, custom platform. Ranges in FCFA, what changes a quote, and the costs after launch.",
      fr: "Prix d'un site web au Cameroun en 2026 : site vitrine, boutique en ligne, e-commerce, sur mesure. Les fourchettes en FCFA et ce qui fait varier le devis.",
    },
    answer: {
      en: "At JPFW Web Services, a showcase website costs 150,000 to 350,000 FCFA, a starter online store 150,000 to 500,000 FCFA, and a full e-commerce site 800,000 FCFA or more. Across Douala, advertised prices for a showcase site range from about 50,000 to over 750,000 FCFA. The difference is mostly in what's included, and in what you'll pay after launch.",
      fr: "Chez JPFW Web Services, un site vitrine coûte de 150 000 à 350 000 FCFA, une boutique en ligne simple de 150 000 à 500 000 FCFA, et un site e-commerce complet à partir de 800 000 FCFA. À Douala, les prix annoncés pour un site vitrine vont d'environ 50 000 à plus de 750 000 FCFA. La différence tient surtout à ce qui est inclus, et à ce que vous paierez après la mise en ligne.",
    },
    readMinutes: 5,
    published: "2026-12-02",
    service: "business-websites",
    sections: [
      {
        heading: { en: "Prices by type of website", fr: "Les prix selon le type de site" },
        blocks: [
          {
            type: "p",
            text: {
              en: "The price depends on what the site has to do, more than on its size. A site that presents your business costs far less than one that takes payments and manages stock.",
              fr: "Le prix dépend de ce que le site doit faire, plus que de sa taille. Un site qui présente votre activité coûte bien moins cher qu'un site qui encaisse des paiements et gère un stock.",
            },
          },
          {
            type: "prices",
            tiers: ["showcase", "starter-store", "business-store", "custom"],
            note: {
              en: "These are JPFW Web Services' ranges, not an official rate: no law sets website prices in Cameroon. You get an exact price in a written quote.",
              fr: "Ce sont les fourchettes de JPFW Web Services, pas un tarif officiel : aucune loi ne fixe le prix d'un site au Cameroun. Vous recevez un prix exact dans un devis écrit.",
            },
          },
        ],
      },
      {
        heading: { en: "Why prices vary so much", fr: "Pourquoi les prix varient autant" },
        blocks: [
          {
            type: "p",
            text: {
              en: "Two quotes for \"a website\" can differ by ten times, because they don't describe the same thing. A very low price often leaves out something you'll pay for later:",
              fr: "Deux devis pour « un site web » peuvent aller du simple au décuple, parce qu'ils ne décrivent pas la même chose. Un prix très bas laisse souvent de côté quelque chose que vous paierez plus tard :",
            },
          },
          {
            type: "list",
            items: [
              {
                en: "The domain name registered in the provider's name, not yours: if you part ways, your address leaves with them.",
                fr: "Le nom de domaine enregistré au nom du prestataire, pas au vôtre : si vous vous séparez, votre adresse part avec lui.",
              },
              {
                en: "A monthly subscription you can't leave without losing the site.",
                fr: "Un abonnement mensuel que vous ne pouvez pas quitter sans perdre le site.",
              },
              {
                en: "No access for you: every small change becomes a paid request.",
                fr: "Aucun accès pour vous : chaque petite modification devient une demande payante.",
              },
              {
                en: "A site that looks fine on a computer but is slow or broken on a phone, where most of your visitors are.",
                fr: "Un site joli sur ordinateur mais lent ou cassé sur téléphone, là où se trouvent la plupart de vos visiteurs.",
              },
              {
                en: "Nothing done for Google: the site exists, but nobody finds it.",
                fr: "Rien de fait pour Google : le site existe, mais personne ne le trouve.",
              },
            ],
          },
        ],
      },
      {
        heading: { en: "What changes the price of your website", fr: "Ce qui fait varier le prix de votre site" },
        blocks: [
          {
            type: "list",
            items: [
              { en: "How many pages it has", fr: "Le nombre de pages" },
              { en: "One language, or both French and English", fr: "Une langue, ou le français et l'anglais" },
              { en: "Whether you send the texts, or they're written with you", fr: "Si vous fournissez les textes, ou s'ils sont rédigés avec vous" },
              { en: "Extras like a photo gallery, a contact form or a news section", fr: "Les éléments en plus : galerie photo, formulaire de contact, rubrique d'actualités" },
              { en: "Online payment (Mobile Money, cards), which turns a showcase site into a store", fr: "Le paiement en ligne (Mobile Money, carte), qui transforme un site vitrine en boutique" },
              { en: "Customer accounts, bookings or stock management, which need custom development", fr: "Les comptes clients, les réservations ou la gestion de stock, qui demandent du développement sur mesure" },
            ],
          },
        ],
      },
      {
        heading: { en: "What you pay after launch", fr: "Ce que vous payez après la mise en ligne" },
        blocks: [
          {
            type: "list",
            items: [
              {
                en: "Your domain name, every year: about 7,000 to 9,000 FCFA for a .com address.",
                fr: "Votre nom de domaine, chaque année : environ 7 000 à 9 000 FCFA pour une adresse en .com.",
              },
              {
                en: "Hosting, every year: it depends on the type of site and the host. You get the exact amount in your quote.",
                fr: "L'hébergement, chaque année : il dépend du type de site et de l'hébergeur. Vous recevez le montant exact dans votre devis.",
              },
              {
                en: "Maintenance, only if you want it: updates, backups, small fixes and security checks, 25,000 to 75,000 FCFA a month at JPFW Web Services.",
                fr: "La maintenance, seulement si vous la voulez : mises à jour, sauvegardes, petites corrections et sécurité, de 25 000 à 75 000 FCFA par mois chez JPFW Web Services.",
              },
            ],
          },
          {
            type: "p",
            text: {
              en: "Pay the domain and hosting directly to the provider, in your own name. They then stay yours, whoever builds or maintains the site.",
              fr: "Payez le domaine et l'hébergement directement au fournisseur, à votre nom. Ils restent alors à vous, quel que soit celui qui crée ou entretient le site.",
            },
          },
        ],
      },
      {
        heading: { en: "Questions to ask before you pay", fr: "Les questions à poser avant de payer" },
        blocks: [
          {
            type: "checklist",
            items: [
              { en: "Will the domain name be registered in my name?", fr: "Le nom de domaine sera-t-il enregistré à mon nom ?" },
              { en: "Will I get the access codes to my site?", fr: "Aurai-je les accès à mon site ?" },
              { en: "What happens if I stop paying a monthly fee?", fr: "Que se passe-t-il si j'arrête de payer un abonnement ?" },
              { en: "Can I see a site you built, working, on my phone?", fr: "Puis-je voir un site que vous avez fait, en ligne, sur mon téléphone ?" },
              { en: "Is it set up for Google (titles, descriptions, Search Console)?", fr: "Est-il préparé pour Google (titres, descriptions, Search Console) ?" },
              { en: "How long will it take, and from when?", fr: "Combien de temps, et à partir de quand ?" },
              { en: "How do I pay, and what's paid when?", fr: "Comment je paie, et quelle somme à quel moment ?" },
            ],
          },
        ],
      },
      {
        heading: { en: "How long it takes, and how you pay", fr: "Combien de temps, et comment payer" },
        blocks: [
          {
            type: "p",
            text: {
              en: "A showcase site takes 1 to 2 weeks once the content is ready, a starter store 2 to 3 weeks, a full e-commerce site 3 to 6 weeks. At JPFW Web Services you pay 50% to start and 50% on delivery, by MTN Mobile Money or Orange Money.",
              fr: "Un site vitrine prend 1 à 2 semaines une fois les contenus prêts, une boutique simple 2 à 3 semaines, un site e-commerce complet 3 à 6 semaines. Chez JPFW Web Services, vous payez 50 % au démarrage et 50 % à la livraison, par MTN Mobile Money ou Orange Money.",
            },
          },
        ],
      },
    ],
  },
]);

export function guideBySlug(slug: string, locale: "en" | "fr") {
  return guides.find((guide) => guide.slug[locale] === slug);
}
