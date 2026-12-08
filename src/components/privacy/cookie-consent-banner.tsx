import { useEffect, useState } from "react";
import { usePPP } from "@/context/ppp-store";

const CONSENT_KEY = "ppp.cookie-consent.v1";

interface CookieChoice {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
}

export function CookieConsentBanner() {
  const { t } = usePPP();
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_KEY);
      if (!raw) return;
      const stored = JSON.parse(raw) as Partial<CookieChoice>;
      if (
        stored.necessary === true &&
        typeof stored.analytics === "boolean" &&
        typeof stored.marketing === "boolean"
      ) {
        setChoice(stored as CookieChoice);
        setAnalytics(stored.analytics);
        setMarketing(stored.marketing);
      }
    } catch {
      /* A corrupt or unavailable preference never grants optional consent. */
    }
  }, []);

  const save = (nextAnalytics: boolean, nextMarketing: boolean) => {
    const next: CookieChoice = {
      necessary: true,
      analytics: nextAnalytics,
      marketing: nextMarketing,
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      /* If storage is unavailable, this choice applies only until navigation. */
    }
    setChoice(next);
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setManage(false);
  };

  if (choice && !manage) {
    return (
      <button
        type="button"
        onClick={() => setManage(true)}
        className="fixed bottom-4 left-4 z-[61] border border-border bg-background/95 px-3 py-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground shadow-lg focus-ppp hover:text-foreground"
      >
        {t("Cookie settings", "Paramètres des témoins", "Preferencias de cookies")}
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label={t("Cookie preferences", "Préférences des témoins", "Preferencias de cookies")}
      className="fixed inset-x-3 z-[80] mx-auto max-w-2xl border border-border bg-card p-4 shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4"
      style={{ bottom: "calc(6.5rem + env(safe-area-inset-bottom))" }}
    >
      <h2 className="font-display text-lg uppercase">
        {t("Your privacy choices", "Vos choix de confidentialité", "Tus opciones de privacidad")}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        {t(
          "Necessary storage keeps the cart and session working. Optional analytics and marketing cookies remain off unless you choose them. See our privacy policy.",
          "Le stockage nécessaire maintient le panier et la session. Les témoins facultatifs d’analyse et de marketing restent désactivés sauf si vous les choisissez. Consultez notre politique de confidentialité.",
          "El almacenamiento necesario mantiene el carrito y la sesión. Las cookies opcionales de análisis y marketing permanecen desactivadas salvo que las elijas. Consulta nuestra política de privacidad.",
        )}{" "}
        <a href="/privacy.html" className="underline focus-ppp">
          {t("Privacy policy", "Politique de confidentialité", "Política de privacidad")}
        </a>
      </p>

      {manage && (
        <div className="mt-3 grid gap-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked disabled />
            {t(
              "Necessary storage (always on)",
              "Stockage nécessaire (toujours actif)",
              "Almacenamiento necesario (siempre activo)",
            )}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
            />
            {t("Analytics", "Analyse", "Analítica")}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={marketing}
              onChange={(event) => setMarketing(event.target.checked)}
            />
            {t("Marketing", "Marketing", "Marketing")}
          </label>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => save(false, false)}
          className="border border-border px-3 py-2 text-xs font-bold uppercase focus-ppp"
        >
          {t("Necessary only", "Nécessaires seulement", "Solo necesarias")}
        </button>
        {manage ? (
          <button
            type="button"
            onClick={() => save(analytics, marketing)}
            className="bg-primary px-3 py-2 text-xs font-bold uppercase text-primary-foreground focus-ppp"
          >
            {t("Save choices", "Enregistrer mes choix", "Guardar opciones")}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setManage(true)}
            className="border border-border px-3 py-2 text-xs font-bold uppercase focus-ppp"
          >
            {t("Manage", "Gérer", "Administrar")}
          </button>
        )}
        <button
          type="button"
          onClick={() => save(true, true)}
          className="bg-primary px-3 py-2 text-xs font-bold uppercase text-primary-foreground focus-ppp"
        >
          {t("Accept all", "Tout accepter", "Aceptar todo")}
        </button>
      </div>
    </section>
  );
}
