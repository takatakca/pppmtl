/**
 * What was read, pinned. Generated from the code, then read line by line on 2027-01-01.
 *
 * REVIEWED_TEXTS: for each file that names the programs without reading the switch, every string and JSX
 * text that names them, in order. A text added, removed or reworded in one of these files fails the guard
 * until someone reads the file again and updates its list here.
 *
 * READER_FINGERPRINTS: for each file that reads the switch, a fingerprint of the same kind of texts. When it
 * changes, read the texts that name the programs in that file, check that each one still follows the switch,
 * then put the new fingerprint here. The failing test prints it.
 */
export const REVIEWED_TEXTS: Record<string, string[]> = {
  "components/acquisition/acquisition-popup.tsx": [],
  "components/franchise/brand-footer.tsx": ["/gift-cards", "Gift cards", "Cartes-cadeaux"],
  "components/home/gift-card-block.tsx": [
    "gift-cards",
    "/gift-cards",
    "PPP gift cards",
    "Cartes-cadeaux PPP",
    "Gift cards",
    "Cartes-cadeaux",
    "Gift card",
    "Carte-cadeau",
  ],
  "components/layout/ppp-footer.tsx": [
    "navigation.rewards",
    "/rewards",
    "navigation.giftCards",
    "/gift-cards",
  ],
  "components/layout/ppp-header.tsx": [
    "navigation.rewards",
    "/rewards",
    "navigation.giftCards",
    "/gift-cards",
    "navigation.rewards",
    "/rewards",
    "/gift-cards",
    "navigation.giftCards",
  ],
  "components/support/support-router.tsx": [
    "account_rewards",
    "account_rewards",
    "Account / rewards",
    "Compte / récompenses",
    "For gift cards, account, careers, franchise or a general question, use Contact.",
    "Pour les cartes-cadeaux, un compte, les carrières, la franchise ou une question générale, utilisez Contact.",
    "account_rewards",
    "Account and rewards questions are best handled through Contact so PPP can look into your account.",
    "Les questions de compte et de récompenses sont mieux traitées via Contact afin que PPP puisse consulter votre compte.",
    "account_rewards",
    "Rewards FAQ",
    "FAQ récompenses",
  ],
  "config/brands.ts": [],
  "i18n/en.ts": ["Rewards", "Gift cards", "Rewards", "No points yet"],
  "i18n/es.ts": ["Recompensas", "Tarjetas de regalo", "Recompensas", "Aún no hay puntos"],
  "i18n/fr.ts": ["Récompenses", "Cartes-cadeaux", "Récompenses"],
  "lib/brand/directory.ts": [],
  "lib/brand/facts.ts": ["- Cartes-cadeaux :", "/gift-cards"],
  "lib/customer/repositories.ts": [],
  "routes/__root.tsx": [
    "Order PPP Pizzeria Montreal (Notre-Dame-de-Grâce) for pickup or delivery. Rotisserie chicken, pizza, poutine, shawarma combos, PPP Rewards and gift cards.",
  ],
  "routes/account.tsx": [
    "Your PPP NDG account: recent orders, rewards points, favourites and gift cards.",
    "Recent orders, rewards, favourites and gift cards.",
  ],
  "routes/faq.tsx": [
    "Answers about ordering, pickup, delivery, third-party apps, accounts, rewards, gift cards, locations and careers at PPP Pizzeria.",
  ],
  "routes/franchise.tsx": [
    "Menu search and ordering by location. Loyalty and account services are not yet fully available.",
    "Recherche du menu et commande par succursale. Les services de fidélité et de compte ne sont pas encore pleinement disponibles.",
    "Búsqueda del menú y pedidos por sucursal. Los servicios de fidelización y cuenta aún no están plenamente disponibles.",
  ],
  "routes/index.tsx": [],
  "routes/robots[.]txt.ts": [],
  "routes/sitemap[.]xml.ts": ["/gift-cards", "/rewards", "/gift-cards"],
};

export const READER_FINGERPRINTS: Record<string, string> = {
  "components/account/auth-shell.tsx": "f67bbcd0766dd670",
  "components/account/member-dashboard.tsx": "647a5bcf207c59aa",
  "components/account/signed-out-hero.tsx": "c14bf43a5eb60e88",
  "components/auth/identity-gate.tsx": "ec075c378d52f5a5",
  "components/home/account-module.tsx": "f67bbcd0766dd670",
  "components/home/rewards.tsx": "5f82e80fb24b365d",
  "components/layout/order-sheet.tsx": "b5e4db83bece5ef8",
  "components/programs/program-details.tsx": "4f53cda18c2baa0c",
  "data/support.ts": "084dc401e19a5bce",
  "knowledge/index.ts": "c0cf32b057b01f5f",
  "routes/account_.sign-up.tsx": "2eecb2e499011f5f",
  "routes/gift-cards.tsx": "73c8b054ae5276fa",
  "routes/rewards.tsx": "4b2610c44579b8ee",
  "lib/integration/integrations.functions.ts": "4f53cda18c2baa0c",
  "lib/programs/merchant-lock.server.ts": "68a3438d40244094",
  "lib/programs/types.ts": "4f53cda18c2baa0c",
  "routes/admin.integrations.tsx": "d0130d7fff97f244",
};
