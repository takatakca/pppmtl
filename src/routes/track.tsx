import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { openLocations } from "@/config/locations";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { DirectOrderLookup } from "@/components/support/direct-order-lookup";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { trackExternalOrder, trackProviderSelected } from "@/lib/analytics";
import { orderingChannels } from "@/config/external-presence";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track your order | PPP Pizzeria Montréal" },
      {
        name: "description",
        content:
          "Find out where to track a PPP Pizzeria order — PPP Direct, phone orders, Uber Eats, DoorDash or Skip the Dishes.",
      },
      { property: "og:title", content: "Track your PPP order" },
      {
        property: "og:description",
        content: "Pick the way you ordered to find the right place to check its status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/track") }],
  }),
  component: TrackPage,
});

type Provider = "ppp_direct" | "phone" | "uber_eats" | "doordash" | "skip" | null;

const marketplaceMeta: Record<
  "uber_eats" | "doordash" | "skip",
  { labelEn: string; labelFr: string; appUrl: string }
> = {
  uber_eats: {
    labelEn: "Uber Eats",
    labelFr: "Uber Eats",
    appUrl: orderingChannels.find((c) => c.id === "uber_eats")!.trackingUrl,
  },
  doordash: {
    labelEn: "DoorDash",
    labelFr: "DoorDash",
    appUrl: orderingChannels.find((c) => c.id === "doordash")!.trackingUrl,
  },
  skip: {
    labelEn: "Skip the Dishes",
    labelFr: "Skip the Dishes",
    appUrl: orderingChannels.find((c) => c.id === "skip")!.trackingUrl,
  },
};

function TrackPage() {
  const { t } = usePPP();
  const location = useSelectedRestaurantLocation();
  const [provider, setProvider] = useState<Provider>(null);
  function choose(p: Exclude<Provider, null>) {
    setProvider(p);
    trackProviderSelected(p);
  }

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Order status", "État de la commande", "Estado del pedido")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Track your order", "Suivre votre commande", "Sigue tu pedido")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Tell us how you ordered and we'll point you to the right place to check its status.",
                "Dites-nous comment vous avez commandé et nous vous dirigerons au bon endroit pour vérifier son état.",
                "Indica cómo hiciste el pedido para saber dónde consultar su estado.",
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            {t("How did you order?", "Comment avez-vous commandé?", "¿Cómo hiciste tu pedido?")}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {(
              [
                { key: "ppp_direct", en: "PPP Direct", fr: "PPP Direct" },
                { key: "phone", en: "Phone", fr: "Téléphone" },
                { key: "uber_eats", en: "Uber Eats", fr: "Uber Eats" },
                { key: "doordash", en: "DoorDash", fr: "DoorDash" },
                { key: "skip", en: "Skip", fr: "Skip" },
              ] as const
            ).map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={provider === p.key}
                onClick={() => choose(p.key)}
                className={`press-tap border px-3 py-3 text-center font-display text-sm uppercase leading-none focus-ppp ${
                  provider === p.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(p.en, p.fr, p.key === "phone" ? "Teléfono" : p.en)}
              </button>
            ))}
          </div>

          {provider === "ppp_direct" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("PPP Direct orders", "Commandes PPP Direct", "Pedidos PPP Direct")}
              </h2>
              <DirectOrderLookup />
              <div>
                <Link
                  to="/contact"
                  className="inline-flex py-3 text-sm font-semibold underline focus-ppp"
                >
                  {t("Contact a restaurant", "Joindre un restaurant", "Contactar a un restaurante")}
                </Link>
              </div>
            </div>
          )}

          {provider === "phone" && (
            <section className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t(
                  "Call about a phone order",
                  "Suivi d’une commande téléphonique",
                  "Consulta sobre un pedido telefónico",
                )}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Call PPP and tell us which restaurant took your order and when you called. Have your order number handy if you have one.",
                  "Appelez PPP et précisez le restaurant et l’heure de votre appel. Si vous avez un numéro de commande, gardez-le à portée de main.",
                  "Llama a PPP e indica el restaurante y la hora de tu llamada. Ten a mano el número de pedido si lo tienes.",
                )}
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {openLocations
                  .filter((store) => store.phone)
                  .map((store) => (
                    <li className="border border-border p-4" key={store.id}>
                      <h3 className="font-semibold">{store.neighborhood}</h3>
                      <p className="text-sm">{store.address}</p>
                      <a
                        href={`tel:${store.phone!.e164}`}
                        className="mt-3 inline-flex min-h-11 items-center gap-2 bg-primary px-4 text-primary-foreground focus-ppp"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">
                          {t("Call", "Appeler", "Llamar a")} {store.neighborhood}
                        </span>
                        {store.phone!.display}
                      </a>
                    </li>
                  ))}
              </ul>
              <Link to="/locations" className="mt-4 inline-block py-3 text-sm underline focus-ppp">
                {t(
                  "Restaurant details",
                  "Fiches des restaurants",
                  "Información de los restaurantes",
                )}
              </Link>
            </section>
          )}

          {(provider === "uber_eats" || provider === "doordash" || provider === "skip") && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Tracked on ", "Suivie sur ", "Seguimiento en ")}
                {marketplaceMeta[provider].labelEn}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  `Orders placed on ${marketplaceMeta[provider].labelEn} are tracked entirely in that app or on its website — PPP does not have access to live status for marketplace orders.`,
                  `Les commandes passées sur ${marketplaceMeta[provider].labelFr} sont suivies entièrement dans cette application ou sur son site — PPP n'a pas accès à l'état en direct des commandes de plateformes tierces.`,
                  `Consulta el estado de tu pedido en la aplicación o el sitio web de ${marketplaceMeta[provider].labelEn}.`,
                )}
              </p>
              <a
                href={marketplaceMeta[provider].appUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalOrder(provider, location.id, "/track")}
                className="press-tap mt-5 inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
              >
                {t(
                  `Open ${marketplaceMeta[provider].labelEn} orders`,
                  `Ouvrir les commandes ${marketplaceMeta[provider].labelFr}`,
                  `Abrir pedidos de ${marketplaceMeta[provider].labelEn}`,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {!provider && (
            <Link
              to="/contact"
              className="mt-6 inline-block py-3 text-sm font-semibold underline focus-ppp"
            >
              {t("Contact a restaurant", "Joindre un restaurant", "Contactar a un restaurante")}
            </Link>
          )}
        </div>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
