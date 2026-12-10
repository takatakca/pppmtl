import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/account_.forgot-password";

const settings = vi.hoisted(() => ({ lang: 0, enabled: false }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({ t: (...copy: string[]) => copy[settings.lang] }),
}));
vi.mock("@/lib/customer/repositories", () => ({
  get backendEnabled() {
    return settings.enabled;
  },
  authRepository: {},
}));
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/account/auth-shell", () => ({
  AuthShell: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

describe("PPP account recovery", () => {
  const Page = Route.options.component!;
  beforeAll(async () => {
    await Page.preload?.();
  });
  it.each([
    [0, "Order as a guest", "Order help"],
    [1, "Commander sans compte", "Aide à la commande"],
    [2, "Pedir sin cuenta", "Ayuda con un pedido"],
  ] as const)("does not collect an email with accounts disabled (%s)", (lang, order, help) => {
    settings.enabled = false;
    settings.lang = lang;
    const html = renderToStaticMarkup(<Page />);
    expect(html).not.toMatch(/<(form|input|button)\b/);
    expect(html).toContain(`href="/order">${order}</a>`);
    expect(html).toContain(`href="/support">${help}</a>`);
  });

  it("retains recovery when customer accounts are enabled", () => {
    settings.enabled = true;
    settings.lang = 0;
    const html = renderToStaticMarkup(<Page />);
    expect(html).toContain('type="email"');
    expect(html).toContain("Send reset link");
  });
});
