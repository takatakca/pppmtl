import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, MinusCircle } from "lucide-react";
import { signOutAdmin } from "@/lib/security/admin.functions";
import {
  getIntegrationSnapshot,
  type IntegrationSnapshot,
} from "@/lib/integration/integrations.functions";
import { integrationRoadmap, providerPlans } from "@/config/integration-readiness";
import type { ProgramId, ProgramOffReason } from "@/config/programs";
import type { MerchantLock } from "@/lib/programs/types";

/** Plain words for the read-only rewards and gift-card readiness lines. */
const MERCHANT_LOCK_TEXT: Record<MerchantLock, string> = {
  on2go:
    "This server's Clover merchant is On2GO.CA, the only merchant approved for PPP Rewards and gift cards.",
  dormant:
    "STOP: this server's Clover merchant is the dormant On2GO.ca merchant, which must never be used. Keep both programs off.",
  other:
    "This server's Clover merchant is not On2GO.CA. PPP Rewards and gift cards are approved for On2GO.CA only: keep both programs off.",
  not_set: "No Clover merchant is set on this server (CLOVER_MERCHANT_ID). Keep both programs off.",
};

const PROGRAM_LABEL: Record<ProgramId, string> = {
  rewards: "PPP Rewards",
  giftCards: "PPP gift cards",
};

const PROGRAM_OFF_TEXT: Record<ProgramOffReason, string> = {
  switched_off: "Off: the owner has not switched it on.",
  wrong_merchant: "Off: the program is not set to On2GO.CA.",
  missing_approval: "Off: the owner's written approval is missing or incomplete.",
  incomplete_content: "Off: the customer wording is missing in English, French or Spanish.",
};

export const Route = createFileRoute("/admin/integrations")({
  head: () => ({
    meta: [
      { title: "PPP / Food Hub integrations | Internal" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Internal PPP Pizzeria platform readiness." },
    ],
  }),
  component: IntegrationsAdmin,
});

function StatusIcon({ available }: { available: boolean }) {
  return available ? (
    <CheckCircle2 aria-label="Ready" className="h-4 w-4 shrink-0 text-primary" />
  ) : (
    <MinusCircle aria-label="Not connected" className="h-4 w-4 shrink-0 text-muted-foreground" />
  );
}

function IntegrationsAdmin() {
  const [snapshot, setSnapshot] = useState<IntegrationSnapshot | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    getIntegrationSnapshot()
      .then((data) => {
        if (active) setSnapshot(data);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-dvh bg-background px-4 py-10 sm:px-8">
      <header className="border border-border bg-card p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            PPP Pizzeria · TAKATAK
          </p>
          <button
            type="button"
            className="text-xs underline focus-ppp"
            onClick={async () => {
              await signOutAdmin();
              window.location.assign("/admin/sign-in");
            }}
          >
            Sign out
          </button>
        </div>
        <h1 className="mt-1 font-display text-4xl uppercase leading-none">
          Food Hub & integrations
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Our first-party restaurant platform. This screen only reports real capabilities; it cannot
          transmit orders, publish menus or enable payments.
        </p>
      </header>

      {error && (
        <p
          role="alert"
          className="mt-2 flex items-center gap-2 border border-border bg-card p-4 text-sm text-muted-foreground"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" /> Access denied or unavailable.{" "}
          <Link to="/admin/sign-in" className="underline focus-ppp">
            Sign in to operations
          </Link>
        </p>
      )}

      {snapshot && (
        <>
          <section
            className="mt-2 border border-border bg-card p-5"
            aria-label="Food Hub readiness"
          >
            <div className="flex items-start gap-3">
              <StatusIcon available={snapshot.foodhub.connected} />
              <div>
                <h2 className="font-display text-2xl uppercase leading-none">
                  TAKATAK Food Hub — integration pending
                </h2>
                <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
                  {snapshot.foodhub.message}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  First pilot: {snapshot.foodhub.pilotLocationId ?? "not selected"} · own website
                  ingress: <code>{snapshot.foodhub.ingressPath}</code>
                </p>
                <p className="mt-2 text-xs font-semibold text-destructive">
                  No active Food Hub order transport; no production checkout approval.
                </p>
              </div>
            </div>
          </section>

          {/* An older server build has no `programs` in its snapshot: show nothing rather than fail. */}
          {snapshot.programs && (
            <section
              className="mt-2 border border-border bg-card p-5"
              aria-label="Rewards and gift cards readiness"
            >
              <div className="flex items-start gap-3">
                <StatusIcon available={snapshot.programs.serverOnApprovedMerchant} />
                <div>
                  <h2 className="font-display text-2xl uppercase leading-none">
                    Rewards & gift cards — {snapshot.programs.merchantLabel} only
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
                    {MERCHANT_LOCK_TEXT[snapshot.programs.merchantLock]}
                  </p>
                  {snapshot.programs.merchantLock === "on2go" &&
                    snapshot.programs.cloverEnvironment === "sandbox" && (
                      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
                        Clover is in sandbox (test) mode on this server: keep both programs off
                        until it runs on the production merchant.
                      </p>
                    )}
                  <ul className="mt-3 space-y-2">
                    {snapshot.programs.programs.map((program) => (
                      <li key={program.id} className="flex items-start gap-2 text-sm">
                        <StatusIcon available={program.active} />
                        <span>
                          <span className="uppercase tracking-wide">
                            {PROGRAM_LABEL[program.id]}
                          </span>{" "}
                          <code className="text-xs">{program.publicPath}</code>
                          <span className="block text-xs text-muted-foreground">
                            {program.active
                              ? "On: the public page shows the owner's approved wording."
                              : PROGRAM_OFF_TEXT[program.reason ?? "switched_off"]}
                          </span>
                        </span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2 text-sm">
                      <StatusIcon available={snapshot.programs.accountShowsRewards} />
                      <span>
                        <span className="uppercase tracking-wide">Points in a PPP account</span>
                        <span className="block text-xs text-muted-foreground">
                          {snapshot.programs.accountShowsRewards
                            ? "On."
                            : "Off: needs the TAKATAK sign-in and the signed balance bridge. No page promises points in an account."}
                        </span>
                      </span>
                    </li>
                  </ul>
                  <p className="mt-3 text-xs font-semibold text-destructive">
                    Read-only. This screen cannot switch a program on, award points, issue or redeem
                    a card, or take a payment.
                  </p>
                </div>
              </div>
            </section>
          )}

          <section className="mt-2 grid gap-2 lg:grid-cols-2">
            {snapshot.providers.map((p) => (
              <div key={p.provider} className="border border-border bg-card p-5">
                <h2 className="font-display text-2xl uppercase leading-none">{p.provider}</h2>
                <ul className="mt-3 space-y-2">
                  {p.capabilities.map((c) => (
                    <li key={c.capability} className="flex items-start gap-2 text-sm">
                      <StatusIcon available={c.available} />
                      <span>
                        <span className="uppercase tracking-wide">{c.capability}</span>
                        <span className="block text-xs text-muted-foreground">
                          {c.available ? "Active" : c.reasonEn}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-2 border border-border bg-card p-5">
            <h2 className="font-display text-2xl uppercase leading-none">Store routing</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-[0.6rem] uppercase tracking-widest text-muted-foreground">
                  <tr>
                    <th className="py-2 pr-4">PPP location</th>
                    <th className="py-2 pr-4">Menu</th>
                    <th className="py-2 pr-4">Order engine</th>
                    <th className="py-2">Connected store</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshot.locations.map((l) => (
                    <tr key={l.internalId} className="border-t border-border">
                      <td className="py-2 pr-4">
                        {l.name}
                        <span className="block font-mono text-[0.65rem] text-muted-foreground">
                          {l.internalId}
                        </span>
                      </td>
                      <td className="py-2 pr-4">{l.menuSource}</td>
                      <td className="py-2 pr-4">{l.orderingProvider}</td>
                      <td className="py-2 text-muted-foreground">
                        {l.providerLocationId ?? "not mapped"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-2 grid gap-2 lg:grid-cols-2">
            <div className="border border-border bg-card p-5">
              <h2 className="font-display text-2xl uppercase leading-none">Server credentials</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Presence only; no secret values are exposed. Legacy vendor credentials are not used.
              </p>
              <ul className="mt-3 space-y-1 text-sm">
                {Object.entries(snapshot.credentials).map(([key, present]) => (
                  <li key={key} className="flex items-center gap-2">
                    <StatusIcon available={present} />
                    <span className="font-mono text-xs">{key}</span>
                    <span className="text-xs text-muted-foreground">
                      {present ? "set" : "not set"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-border bg-card p-5">
              <h2 className="font-display text-2xl uppercase leading-none">Recent events</h2>
              {snapshot.events.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  No provider events received yet.
                </p>
              ) : (
                <ul className="mt-3 space-y-2 text-sm">
                  {snapshot.events.map((event) => (
                    <li key={event.id} className="border border-border p-3">
                      <p className="font-mono text-xs">{event.eventType}</p>
                      <p className="text-xs text-muted-foreground">
                        {event.provider} · {event.status} · {event.receivedAt}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="mt-2 border border-border bg-card p-5">
            <h2 className="font-display text-2xl uppercase leading-none">
              Owner-controlled integration plan
            </h2>
            <div className="mt-3 grid gap-3 lg:grid-cols-3">
              {providerPlans.map((plan) => (
                <div key={plan.id} className="border border-border p-4">
                  <h3 className="font-display text-xl uppercase leading-none">{plan.label}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.role}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-accent">
                    PPP controls
                  </p>
                  <p className="text-sm">{plan.ppmOwns}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-accent">
                    Platform controls
                  </p>
                  <p className="text-sm">{plan.providerOwns}</p>
                  {plan.requiredCredentials.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {plan.requiredCredentials.map((key) => (
                        <li key={key} className="flex items-center gap-2">
                          <StatusIcon available={snapshot.credentials[key] === true} />
                          <code className="text-xs">{key}</code>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <h3 className="mt-5 text-sm font-semibold uppercase tracking-widest">
              Verification gates
            </h3>
            <ul className="mt-2 grid gap-2 md:grid-cols-2">
              {integrationRoadmap.map((item) => (
                <li key={item.label} className="border border-border p-3 text-sm">
                  {item.label}
                  <span className="block text-xs text-muted-foreground">{item.detail}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
