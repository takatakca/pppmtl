/**
 * What was read, pinned. Generated from the code, then read line by line on 2027-01-01.
 *
 * REVIEWED_TEXTS: for each file that names the programs without reading the switch, every string and JSX
 * text that names them, in order. A text added, removed or reworded in one of these files fails the guard
 * until someone reads the file again and updates its list here.
 *
 * READER_STATEMENTS: for each file that reads the switch, every text the switch decides and every text that
 * names a program, word for word, under the state in which the code shows it:
 *  - "rewards on", "rewards off", "gift cards on", "gift cards off": what `programState(...)` says;
 *  - "points in account", "no points in account": what `accountShowsRewards()` says;
 *  - "direct orders earn points", "direct orders earn no points": what `directOrdersEarnPoints()` says;
 *  - "always": names a program and shows whatever the switch says. Each must be true in both states;
 *  - "code": a key, a path or a search tag. No one reads it.
 * A text added, reworded, or moved out of its condition fails the guard. Read it, check that it is true in
 * the state where it now shows, then update its list here. The failing test prints the new list.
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

export const READER_STATEMENTS: Record<string, Record<string, string[]>> = {
  "components/account/auth-shell.tsx": {
    "points in account": ["Keep your rewards", "Conservez vos points"],
  },
  "components/account/member-dashboard.tsx": {
    code: ["rewards"],
    always: [
      "PPP Rewards",
      "Points PPP",
      "Recompensas PPP",
      "Your rewards progress",
      "Tu progreso de recompensas",
      "Gift cards",
      "Cartes-cadeaux",
      "Tarjetas de regalo",
      "Gift-card purchases are not available online yet. Contact the restaurant for current options.",
      "L’achat des cartes-cadeaux en ligne n’est pas encore disponible. Communiquez avec le restaurant pour connaître les options.",
      "La compra de tarjetas de regalo en línea aún no está disponible. Contacta al restaurante para conocer las opciones.",
    ],
    "rewards on": [
      "PPP Rewards is active. Your points are not shown in this account yet; the rewards page explains how the program works.",
      "Les récompenses PPP sont actives. Vos points ne sont pas encore affichés dans ce compte; la page des récompenses explique le fonctionnement du programme.",
      "PPP Rewards está activo. Tus puntos todavía no se muestran en esta cuenta; la página de recompensas explica cómo funciona el programa.",
    ],
    "rewards off": [
      "PPP Rewards is not active yet. No points are being earned or tracked.",
      "Les récompenses PPP ne sont pas encore actives. Aucun point n'est accumulé ni comptabilisé.",
      "PPP Rewards aún no está activo. Todavía no se acumulan ni registran puntos.",
    ],
  },
  "components/account/signed-out-hero.tsx": {
    code: ["giftCards", "/gift-cards"],
    "points in account": [
      "Keep your points",
      "Conservez vos points",
      "Rewards follow your account, not your device.",
      "Les points suivent votre compte, pas l'appareil.",
    ],
    "gift cards on": [
      "PPP gift cards don't need an account. See how they work.",
      "Les cartes-cadeaux PPP ne nécessitent pas de compte. Voyez comment elles fonctionnent.",
    ],
    "gift cards off": [
      "Gift cards are not sold on this site yet. Ask the restaurant about current options.",
      "Les cartes-cadeaux ne sont pas encore vendues sur ce site. Renseignez-vous auprès du restaurant sur les options actuelles.",
    ],
    always: ["PPP gift cards", "Cartes-cadeaux PPP"],
  },
  "components/auth/identity-gate.tsx": {
    "points in account": [
      "Get your PPP points.",
      "Obtenez vos points PPP.",
      "Sign in to attach this order to your PPP account and earn eligible rewards.",
      "Connectez-vous pour associer cette commande à votre compte PPP et gagner des récompenses admissibles.",
    ],
    "no points in account": [
      "Sign in or check out as a guest.",
      "Connectez-vous ou commandez sans compte.",
      "Sign in to attach this order to your PPP account.",
      "Connectez-vous pour associer cette commande à votre compte PPP.",
    ],
  },
  "components/home/account-module.tsx": {
    "points in account": ["Keep your rewards", "Conservez vos points"],
  },
  "components/home/rewards.tsx": {
    code: ["rewards", "giftCards", "rewards", "/rewards", "/gift-cards"],
    always: [
      "PPP Rewards",
      "rewards",
      "récompenses",
      "recompensas",
      "Gift cards",
      "Cartes-cadeaux",
      "View gift cards",
      "Voir les cartes-cadeaux",
    ],
    "rewards on": ["are here.", "sont là.", "ya están aquí."],
    "rewards off": [
      "are coming.",
      "s'en viennent.",
      "llegan pronto.",
      "PPP Rewards is in preparation. Points are not being earned or tracked yet, and registration is not available.",
      "Les récompenses PPP sont en préparation. Aucun point n'est actuellement accumulé ou comptabilisé et l'inscription n'est pas disponible.",
      "PPP Rewards está en preparación. Todavía no se acumulan ni registran puntos y la inscripción no está disponible.",
    ],
    "gift cards on": [
      "PPP gift cards are available. See how to get one.",
      "Les cartes-cadeaux PPP sont offertes. Voyez comment en obtenir une.",
      "Las tarjetas de regalo PPP están disponibles. Mira cómo conseguir una.",
    ],
    "gift cards off": [
      "Preview PPP gift cards; online purchase is not available yet.",
      "Découvrez les cartes-cadeaux PPP; l'achat en ligne n'est pas encore disponible.",
    ],
  },
  "components/layout/order-sheet.tsx": {
    "direct orders earn points": ["Best price · earn points", "Meilleur prix · gagnez des points"],
    "direct orders earn no points": ["Best price", "Meilleur prix"],
  },
  "components/programs/program-details.tsx": {},
  "data/support.ts": {
    code: [
      "rewards",
      "giftCards",
      "gift-cards",
      "gift-cards",
      "rewards-guest",
      "rewards",
      "loyalty",
      "points",
      "gift-cards-how",
      "gift-cards",
      "gift card",
      "gift certificate",
    ],
    always: [
      "Account & rewards",
      "Compte et récompenses",
      "Gift cards",
      "Cartes-cadeaux",
      "Can I earn rewards as a guest?",
      "Puis-je accumuler des récompenses en tant qu'invité?",
      "How do gift cards work?",
      "Comment fonctionnent les cartes-cadeaux?",
      "Account and order information is used to process orders, manage your account and, where applicable, track rewards. Contact PPP support with any privacy question.",
      "Les renseignements de compte et de commande servent à traiter les commandes, gérer votre compte et, le cas échéant, suivre vos récompenses. Contactez le support PPP pour toute question de confidentialité.",
    ],
    "rewards on": [
      "The PPP Rewards page explains who earns points and how.",
      "La page des récompenses PPP explique qui accumule des points et comment.",
    ],
    "rewards off": [
      "No. PPP does not currently issue or track loyalty points.",
      "Non. PPP n’attribue et ne comptabilise aucun point de fidélité pour le moment.",
    ],
    "gift cards on": [
      "The gift cards page explains how PPP gift cards work. This site does not sell or issue cards.",
      "La page des cartes-cadeaux explique le fonctionnement des cartes-cadeaux PPP. Le site ne vend et ne délivre aucune carte.",
    ],
    "gift cards off": [
      "Call your restaurant to check gift card availability and terms. This site does not sell or issue cards.",
      "Appelez le restaurant pour connaître la disponibilité et les conditions des cartes-cadeaux. Le site ne vend et ne délivre aucune carte.",
    ],
  },
  "knowledge/index.ts": {
    code: [
      "rewards",
      "loyalty",
      "loyalty-status",
      "loyalty",
      "rewards",
      "points",
      "recompenses",
      "recompensas",
      "loyalty",
      "fidelite",
    ],
    "rewards on": [
      "PPP Rewards is active. The rewards page explains how it works.",
      "Les récompenses PPP sont actives. La page des récompenses explique leur fonctionnement.",
      "PPP Rewards está activo. La página de recompensas explica cómo funciona.",
      "/rewards",
    ],
    "rewards off": [
      "PPP rewards are being built. No points are being counted yet, so nothing is being lost while you wait.",
      "Les récompenses PPP sont en préparation. Aucun point n'est comptabilisé pour l'instant, vous ne perdez donc rien.",
      "Las recompensas PPP están en preparación. Todavía no se acumulan puntos, así que no pierdes nada mientras tanto.",
      "/account",
    ],
  },
  "routes/account_.sign-up.tsx": {
    "points in account": [
      "Create a PPP account to order faster, save favourites, reorder past meals and keep your rewards at PPP Pizzeria Montreal in Notre-Dame-de-Grâce.",
      "Order faster, save favourites and keep your PPP rewards.",
      "Order faster, save favourites, reorder past meals, keep your rewards, save delivery addresses and get member offers.",
      "Commandez plus vite, enregistrez vos favoris, recommandez vos repas, conservez vos points, sauvegardez vos adresses et recevez les offres membres.",
    ],
    "no points in account": [
      "Create a PPP account to order faster, save favourites and reorder past meals at PPP Pizzeria Montreal in Notre-Dame-de-Grâce.",
      "Order faster and save favourites.",
      "Order faster, save favourites, reorder past meals, save delivery addresses and get member offers.",
      "Commandez plus vite, enregistrez vos favoris, recommandez vos repas, sauvegardez vos adresses et recevez les offres membres.",
    ],
  },
  "routes/gift-cards.tsx": {
    code: ["/gift-cards", "giftCards", "/gift-cards", "giftCards"],
    always: [
      "PPP Gift Cards | Notre-Dame-de-Grâce, Montréal",
      "PPP Gift Cards | NDG Montréal",
      "PPP gift cards",
      "Cartes-cadeaux PPP",
      "Gift card value",
      "Preview a gift card",
      "Aperçu d’une carte-cadeau",
      "Preview only. No payment is collected and no gift card is sent. Please contact PPP to confirm available gift cards.",
    ],
    "gift cards off": [
      "Preview PPP Pizzeria NDG gift cards. Online checkout is not yet available; contact the restaurant to confirm current purchase and redemption options.",
      "PPP Pizzeria gift-card preview and restaurant purchase information.",
      "Discover PPP Pizzeria gift cards. Online purchase and delivery are not active yet; ask our team about current options.",
      "Découvrez les cartes-cadeaux PPP Pizzeria. L’achat et l’envoi en ligne ne sont pas encore actifs; renseignez-vous auprès de notre équipe.",
      "Digital delivery pending",
      "Envoi numérique à venir",
      "No card is sent from this preview.",
      "Aucune carte n'est envoyée depuis cet aperçu.",
      "Ask the restaurant",
      "Informez-vous au restaurant",
      "Confirm purchase and redemption with our team.",
      "Confirmez l'achat et l'utilisation avec notre équipe.",
      "Check card terms",
      "Vérifiez les conditions",
      "Ask about validity and remaining balance.",
      "Renseignez-vous sur la validité et le solde.",
    ],
  },
  "routes/rewards.tsx": {
    code: ["/rewards", "rewards", "/rewards", "/rewards", "rewards"],
    always: ["PPP Rewards | PPP Pizzeria Montréal", "PPP Rewards | PPP Pizzeria", "PPP Rewards"],
    "rewards off": [
      "Learn about PPP Rewards. The loyalty program is being prepared and points are not active yet. Browse the real PPP menu and current offers.",
      "PPP Rewards is being prepared; points and sign-up are not active yet.",
      "Rewards are on the way",
      "Les récompenses s'en viennent",
      "Las recompensas vienen pronto",
      "PPP's loyalty program is being prepared. Points are not being earned or tracked yet, and rewards registration is not available. We will explain the program here once it is ready.",
      "Le programme de fidélité PPP est en préparation. Aucun point n'est accumulé ni comptabilisé pour l'instant, et l'inscription aux récompenses n'est pas disponible. Nous présenterons le programme ici lorsqu'il sera prêt.",
      "El programa de fidelidad PPP está en preparación. Todavía no se acumulan ni registran puntos, y la inscripción no está disponible. Aquí explicaremos el programa cuando esté listo.",
    ],
    "rewards on": [
      "How PPP Rewards works",
      "Comment fonctionnent les récompenses PPP",
      "Cómo funcionan las recompensas PPP",
    ],
  },
  "lib/integration/integrations.functions.ts": {},
  "lib/programs/merchant-lock.server.ts": {
    code: ["/rewards", "/gift-cards", "rewards"],
  },
  "lib/programs/types.ts": {},
  "routes/admin.integrations.tsx": {
    always: [
      "This server's Clover merchant is On2GO.CA, the only merchant approved for PPP Rewards and gift cards.",
      "This server's Clover merchant is not On2GO.CA. PPP Rewards and gift cards are approved for On2GO.CA only: keep both programs off.",
      "PPP Rewards",
      "PPP gift cards",
      "Rewards and gift cards readiness",
      "Rewards & gift cards —",
      "Points in a PPP account",
      "Off: needs the TAKATAK sign-in and the signed balance bridge. No page promises points in an account.",
      "Read-only. This screen cannot switch a program on, award points, issue or redeem a card, or take a payment.",
    ],
  },
};
