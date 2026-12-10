import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { AuthShell } from "@/components/account/auth-shell";
import { Field } from "@/components/account/field";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { usePPP } from "@/context/ppp-store";
import { authRepository, backendEnabled } from "@/lib/customer/repositories";
import { emailError, maskEmail } from "@/lib/customer/validation";
import { canonicalUrl } from "@/config/site";

const pageTitle = backendEnabled ? "Reset your PPP password" : "PPP account help";
const description = backendEnabled
  ? "Request a secure password reset link for your PPP customer account."
  : "Order as a guest or get help with an existing PPP order.";

export const Route = createFileRoute("/account_/forgot-password")({
  head: () => ({
    meta: [
      { title: `${pageTitle} | PPP Pizzeria NDG` },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/account/forgot-password") }],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  if (backendEnabled) return <PasswordResetForm />;
  return <GuestAccountHelp />;
}

function GuestAccountHelp() {
  const { t } = usePPP();
  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-2xl px-4 pt-24 pb-12 sm:px-6 lg:pt-36">
        <h1 className="font-display text-4xl uppercase leading-none sm:text-5xl">
          {t("PPP account help", "Aide au compte PPP", "Ayuda con tu cuenta PPP")}
        </h1>
        <p className="mt-4 text-muted-foreground">
          {t(
            "PPP accounts and password resets are unavailable. You can still order as a guest or get help with an order.",
            "Les comptes PPP et la réinitialisation du mot de passe sont indisponibles. Vous pouvez commander sans compte ou obtenir de l’aide pour une commande.",
            "Las cuentas PPP y el restablecimiento de contraseñas no están disponibles. Puedes pedir sin cuenta o recibir ayuda con un pedido.",
          )}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/order"
            className="press-tap bg-primary px-5 py-3 font-display text-lg uppercase leading-tight text-primary-foreground focus-ppp"
          >
            {t("Order as a guest", "Commander sans compte", "Pedir sin cuenta")}
          </Link>
          <Link
            to="/support"
            className="press-tap border border-border px-5 py-3 font-display text-lg uppercase leading-tight hover:border-primary focus-ppp"
          >
            {t("Order help", "Aide à la commande", "Ayuda con un pedido")}
          </Link>
        </div>
      </main>
      <PPPFooter />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function PasswordResetForm() {
  const { t } = usePPP();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (emailError(email)) return;
    setPending(true);
    setNotice(null);
    const result = await authRepository.requestPasswordReset(email.trim());
    setPending(false);
    if (result.ok) setSentTo(email.trim());
    else setNotice(result.message);
  }

  return (
    <AuthShell
      eyebrow={t("Account help", "Aide au compte", "Ayuda con tu cuenta")}
      title={t("Reset your password", "Réinitialiser le mot de passe", "Restablecer tu contraseña")}
      intro={t(
        "Enter the email on your PPP account and we'll send a secure reset link.",
        "Entrez le courriel de votre compte PPP et nous enverrons un lien sécurisé.",
        "Escribe el correo de tu cuenta PPP para recibir un enlace seguro.",
      )}
    >
      {sentTo ? (
        <div className="rise-in border border-border bg-card p-5">
          <MailCheck className="h-6 w-6 text-accent" />
          <p className="mt-3 text-sm text-muted-foreground">
            {t(
              "If that account exists, we sent a reset link to the address below.",
              "Si ce compte existe, nous avons envoyé un lien à l’adresse ci-dessous.",
              "Si existe una cuenta, enviamos un enlace a la siguiente dirección.",
            )}
          </p>
          <p className="mt-1 font-display text-2xl uppercase">{maskEmail(sentTo)}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-3" noValidate>
          <Field
            label={t("Email", "Courriel", "Correo electrónico")}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={
              touched && emailError(email)
                ? t(
                    "Enter a valid email address.",
                    "Entrez une adresse courriel valide.",
                    "Escribe un correo electrónico válido.",
                  )
                : null
            }
          />
          {notice && (
            <p className="rise-in border border-border bg-card p-3 text-[0.75rem] text-muted-foreground">
              {notice}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="press-tap bg-primary py-3.5 font-display text-xl uppercase leading-none text-primary-foreground disabled:opacity-60 focus-ppp"
          >
            {t("Send reset link", "Envoyer le lien", "Enviar enlace")}
          </button>
          <p className="text-center text-[0.65rem] uppercase tracking-widest text-muted-foreground">
            <Link to="/account/sign-in" className="text-accent underline focus-ppp">
              {t("Back to sign in", "Retour à la connexion", "Volver al inicio de sesión")}
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
