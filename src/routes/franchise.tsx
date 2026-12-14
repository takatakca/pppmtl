import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { Reveal } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { openLocations, comingSoonLocations, pastLocations } from "@/config/locations";
import storefront from "@/assets/storefront-night.jpg";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "Franchise With PPP Pizzeria | Bring PPP To Your City" },
      {
        name: "description",
        content:
          "Explore franchising with PPP Pizzeria — a proven multi-location kitchen system, loyal customer base and digital-first ordering ecosystem.",
      },
      { property: "og:title", content: "Franchise With PPP Pizzeria" },
      {
        property: "og:description",
        content: "The brand, the food, the customer experience and the digital system behind PPP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonicalUrl("/franchise") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/franchise") }],
  }),
  component: FranchisePage,
});

const pillars = [
  {
    en: {
      t: "The brand",
      d: "A distinct, red-forward identity people already recognize and crave.",
    },
    fr: { t: "La marque", d: "Une identité rouge et distincte que les gens reconnaissent déjà." },
    es: { t: "La marca", d: "Una identidad roja y distintiva que la gente ya reconoce." },
  },
  {
    en: {
      t: "The food",
      d: "Rotisserie chicken, pizza and poutine with a consistent, proven recipe system.",
    },
    fr: {
      t: "La nourriture",
      d: "Poulet rôti, pizza et poutine avec un système de recettes éprouvé.",
    },
    es: {
      t: "La comida",
      d: "Pollo asado, pizza y poutine con un sistema de recetas probado.",
    },
  },
  {
    en: {
      t: "The customer experience",
      d: "Pickup and delivery options depend on the location.",
    },
    fr: {
      t: "L'expérience client",
      d: "Les options de cueillette et de livraison varient selon la succursale.",
    },
    es: {
      t: "La experiencia del cliente",
      d: "Las opciones de recogida y entrega dependen de la sucursal.",
    },
  },
  {
    en: {
      t: "The digital system",
      d:
        "Menu search and ordering by location. Loyalty and account services are not yet fully available.",
    },
    fr: {
      t: "Le système numérique",
      d:
        "Recherche du menu et commande par succursale. Les services de fidélité et de compte ne sont pas encore pleinement disponibles.",
    },
    es: {
      t: "El sistema digital",
      d:
        "Búsqueda del menú y pedidos por sucursal. Los servicios de fidelización y cuenta aún no están plenamente disponibles.",
    },
  },
  {
    en: {
      t: "Support",
      d: "Operational playbooks and a menu system built for multi-location consistency.",
    },
    fr: {
      t: "Soutien",
      d: "Guides opérationnels et un système de menu pensé pour plusieurs emplacements.",
    },
    es: {
      t: "Asistencia",
      d: "Guías operativas y un sistema de menú diseñado para varias sucursales.",
    },
  },
  {
    en: {
      t: "Expansion",
      d: "Already growing beyond a single neighbourhood, with more kitchens ahead.",
    },
    fr: {
      t: "Expansion",
      d: "Déjà en croissance au-delà d'un seul quartier, avec plus de cuisines à venir.",
    },
    es: {
      t: "Expansión",
      d: "En crecimiento más allá de un solo barrio, con más cocinas previstas.",
    },
  },
];

function FranchisePage() {
  const { t, lang } = usePPP();
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="relative isolate overflow-hidden border-b border-border">
          <img
            src={storefront}
            alt=""
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
          <Reveal className="relative mx-auto max-w-[70rem] px-3 py-14 sm:px-6 sm:py-20">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Franchise", "Franchise", "Franquicia")}
            </p>
            <h1 className="mt-2 font-display text-5xl uppercase leading-[0.85] sm:text-8xl">
              {t("Bring PPP to", "Amenez PPP dans", "Lleva PPP a")}
              <br />
              <span className="text-flame">{t("your city", "votre ville", "tu ciudad")}</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              {t(
                "A proven kitchen model, a brand people already crave, and an ordering ecosystem built for growth.",
                "Un modèle de cuisine éprouvé, une marque déjà désirée et un écosystème de commande bâti pour la croissance.",
                "Un modelo de cocina probado, una marca reconocida y un sistema de pedidos diseñado para crecer.",
              )}
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[80rem] px-3 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => {
              const c = p[lang];
              return (
                <Reveal key={c.t} delay={i * 60} className="border border-border bg-card p-5">
                  <Check className="h-4 w-4 text-primary" />
                  <h3 className="mt-2 font-display text-xl uppercase leading-none">{c.t}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{c.d}</p>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Territory map */}
        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-[80rem] px-3 py-12 sm:px-6 lg:py-16">
            <Reveal>
              <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
                {t("Territory", "Territoire", "Territorio")}
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-6xl">
                {t(
                  "Open, coming soon, and where we started",
                  "Ouvert, bientôt, et là où tout a commencé",
                  "Abierto, próximamente y donde empezó todo",
                )}
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: t("Open", "Ouvert", "Abierto"),
                  rows: openLocations,
                  dot: "bg-primary",
                },
                {
                  label: t("Coming soon", "Bientôt", "Próximamente"),
                  rows: comingSoonLocations,
                  dot: "border border-primary bg-transparent",
                },
                {
                  label: t("History", "Historique", "Historia"),
                  rows: pastLocations,
                  dot: "bg-muted-foreground/50",
                },
              ].map((group) => (
                <Reveal key={group.label} className="border border-border bg-background p-4">
                  <p className="flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    <span className={`h-2.5 w-2.5 rounded-full ${group.dot}`} aria-hidden />
                    {group.label}
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {group.rows.map((loc) => (
                      <li key={loc.id} className="flex items-start gap-1.5 text-sm">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>
                          {loc.neighborhood}
                          <span className="block text-xs text-muted-foreground">{loc.city}</span>
                        </span>
                      </li>
                    ))}
                    {group.rows.length === 0 && (
                      <li className="text-sm text-muted-foreground">—</li>
                    )}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Inquire */}
        <section className="mx-auto max-w-[40rem] px-3 py-12 sm:px-6 lg:py-16">
          <Reveal>
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Inquire", "Renseignements", "Información")}
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-5xl">
              {t(
                "Ask about franchising",
                "Se renseigner sur les franchises",
                "Consulta sobre franquicias",
              )}
            </h2>
          </Reveal>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-xl uppercase text-primary-foreground focus-ppp"
          >
            {t("Contact PPP", "Contacter PPP", "Contactar PPP")}
          </Link>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
