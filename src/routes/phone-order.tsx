import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { hoursLabel } from "@/config/restaurant-hours";
import { canOrder } from "@/config/locations";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/phone-order")({
  head: () => ({
    meta: [
      { title: "Order by phone | PPP Pizzeria Montréal" },
      {
        name: "description",
        content:
          "Find the phone number, address and regular hours of your PPP Pizzeria restaurant. Check what to have ready when you call.",
      },
      { property: "og:title", content: "Order by phone" },
      {
        property: "og:description",
        content: "Everything you need before calling PPP Pizzeria to place an order.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/phone-order") }],
  }),
  component: PhoneOrderPage,
});

function PhoneOrderPage() {
  const { t } = usePPP();
  const location = useSelectedRestaurantLocation();
  const phone = location.lifecycleStatus === "open" ? location.phone : null;

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              PPP Pizzeria
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Order by phone", "Commander par téléphone", "Pedidos por teléfono")}
            </h1>
          </div>
        </section>
        <div className="mx-auto grid max-w-[70rem] gap-6 px-3 py-6 sm:px-6 lg:grid-cols-2 lg:py-12">
          <section className="border border-border p-5">
            <h2 className="font-display text-2xl uppercase leading-none">
              {location.neighborhood}
            </h2>
            <p className="mt-3 flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {location.address}, {location.city}
            </p>
            {phone ? (
              <>
                <p className="mt-3 text-sm font-semibold">{hoursLabel(location, t)}</p>
                <a
                  href={`tel:${phone.e164}`}
                  className="press-tap mt-5 inline-flex items-center gap-3 bg-primary px-5 py-4 font-display text-xl uppercase leading-none text-primary-foreground focus-ppp"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">
                    {t("Call", "Appeler", "Llamar a")} {location.neighborhood}
                  </span>
                  {phone.display}
                </a>
                <p className="mt-3 text-sm text-muted-foreground">
                  {t(
                    "Mention this restaurant when you call the shared PPP number.",
                    "Précisez le restaurant lorsque vous appelez le numéro commun de PPP.",
                    "Indica el restaurante al llamar al número compartido de PPP.",
                  )}
                </p>
              </>
            ) : (
              <p className="mt-3">
                {t(
                  "Choose another restaurant to order by phone.",
                  "Choisissez un autre restaurant pour commander par téléphone.",
                  "Elige otro restaurante para pedir por teléfono.",
                )}
              </p>
            )}
            <Link
              to="/locations"
              className="mt-4 block py-3 text-sm font-semibold underline focus-ppp"
            >
              {t("All restaurants and hours", "Restaurants et horaires", "Restaurantes y horarios")}
            </Link>
          </section>
          <section className="border border-border p-5">
            <h2 className="font-display text-xl uppercase leading-none">
              {t("What to have ready", "Avant d’appeler", "Antes de llamar")}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
              <li>
                {t(
                  "Your dishes, sizes and any changes",
                  "Vos plats, les formats et les modifications souhaitées",
                  "Los platos, tamaños y cambios que quieres",
                )}
              </li>
              <li>
                {t(
                  "Pickup or delivery, with the delivery address if needed",
                  "Cueillette ou livraison et, au besoin, l’adresse de livraison",
                  "Recogida o entrega y, si corresponde, la dirección de entrega",
                )}
              </li>
              <li>
                {t(
                  "Confirm the total, payment options and estimated time before hanging up.",
                  "Avant de raccrocher, confirmez le total, les modes de paiement et le délai prévu.",
                  "Antes de colgar, confirma el total, los métodos de pago y el tiempo estimado.",
                )}
              </li>
            </ul>
            <div className="mt-5 grid gap-3 border-t border-border pt-5">
              {canOrder(location) ? (
                <Link to="/order" className="py-2 font-semibold underline focus-ppp">
                  {t("Order with PPP Direct", "Commander avec PPP Direct", "Pedir con PPP Direct")}
                </Link>
              ) : (
                location.lifecycleStatus === "open" && (
                  <Link
                    to="/locations/$slug"
                    params={{ slug: location.slug }}
                    className="py-2 font-semibold underline focus-ppp"
                  >
                    {t(
                      "See ordering options",
                      "Voir les options de commande",
                      "Ver opciones de pedido",
                    )}
                  </Link>
                )
              )}
              <Link to="/track" className="py-2 font-semibold underline focus-ppp">
                {t("Track an order", "Suivre une commande", "Seguir un pedido")}
              </Link>
            </div>
          </section>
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
