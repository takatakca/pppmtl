import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Smartphone } from "lucide-react";
import { usePPP } from "@/context/ppp-store";
import { backendEnabled } from "@/lib/customer/repositories";
import { menuRepository } from "@/lib/menu-repository";
import { ProductCard } from "@/components/menu/product-card";
import { ItemSheet } from "@/components/order/item-sheet";
import type { MenuItem } from "@/data/menu";

interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>;
}

export function MobileMenu() {
  const { locationId, t } = usePPP();
  const items = menuRepository.getPopularItems(locationId, 2);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [installEvent, setInstallEvent] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPrompt);
    };
    const onInstalled = () => setInstallEvent(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  return (
    <section id="app" className="border-y border-border bg-card/40">
      <div className="mx-auto grid max-w-[110rem] items-center gap-6 px-3 py-10 sm:px-6 lg:grid-cols-2 lg:py-16">
        <div>
          <h2 className="font-display text-4xl uppercase leading-none sm:text-6xl">
            {t("PPP on your phone", "PPP sur votre téléphone", "PPP en tu móvil")}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            {t(
              "Choose a dish to see its options.",
              "Choisissez un plat pour voir ses options.",
              "Elige un plato para ver sus opciones.",
            )}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/menu"
              className="bg-primary px-5 py-3 font-display text-lg uppercase text-primary-foreground focus-ppp"
            >
              {t("Browse the full menu", "Voir le menu complet", "Ver el menú completo")}
            </Link>
            {installEvent && (
              <button
                type="button"
                onClick={() => {
                  // Browsers allow a single prompt per event, including a dismissal.
                  setInstallEvent(null);
                  void installEvent.prompt().catch(() => {});
                }}
                className="inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-lg uppercase focus-ppp"
              >
                <Smartphone aria-hidden="true" className="h-4 w-4" />
                {t("Install PPP", "Installer PPP", "Instalar PPP")}
              </button>
            )}
            {backendEnabled && (
              <Link
                to="/account/sign-up"
                className="inline-flex items-center border border-border px-5 py-3 font-display text-lg uppercase focus-ppp"
              >
                {t("Create account", "Créer un compte", "Crear una cuenta")}
              </Link>
            )}
          </div>
        </div>
        {items.length > 0 && (
          <ul className="grid grid-cols-2 gap-2">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} onOpen={setSelected} fluid />
            ))}
          </ul>
        )}
      </div>
      <ItemSheet item={selected} onClose={() => setSelected(null)} onSelectItem={setSelected} />
    </section>
  );
}
