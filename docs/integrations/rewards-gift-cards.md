# PPP Rewards and PPP gift cards — go-live sheet

Owner's order, 2026-12-31: both programs are for **one Clover merchant, On2GO.CA, and no other**. That merchant
is the single register behind every brand of this app.

This site never awards a point, sells or issues a card, redeems anything or takes a payment for either program.
It only tells customers the truth about them. Points are counted by TAKATAK's LOY4LTY app and gift cards by
TAKATAK's REW4RD app, both on the Clover register.

## State on 2026-12-31 (read on the live site)

| What | Result |
| --- | --- |
| `pppmtl.com/healthz` | commit `0c62d87f`, same as `main` |
| `pppmtl.com/rewards` | "Rewards are on the way": no points earned or tracked, no sign-up |
| `pppmtl.com/gift-cards` | preview only: no payment, no card sent, "call PPP for availability" |
| Gift-card service (REW4RD) | not published: its planned address `rew4rd.on2go.ca` has no DNS record |
| Points service (LOY4LTY) | not checked here: another lane owns it |

**Both programs are NOT live.** The switch in `src/config/programs.ts` is off for both.

## One switch

`src/config/programs.ts` decides what every page may say. Pages that read it:

- `/rewards`, `/gift-cards`, the home rewards block;
- `/account` (visitor and signed-in views), the sign-in and sign-up screens, the checkout sign-in step;
- the "Order direct with PPP" button, the support answers and the assistant's knowledge base.

Three separate conditions, all false today:

| Condition | Meaning | What it unlocks |
| --- | --- | --- |
| `programDefinitions.rewards` / `.giftCards` | the program runs at the restaurant, with the owner's approved wording | the program page, the home block, the support answers |
| `ACCOUNT_REWARDS_CONNECTED` | a PPP account shows a points balance (TAKATAK sign-in + signed balance bridge) | "Keep your points" on account screens |
| `DIRECT_ORDERS_EARN_POINTS` | the owner approved that an order placed on this site earns points | "earn points" on the direct-order button |

`resolveProgram` fails closed: a program is shown as active only with `enabled: true`, merchant `On2GO.CA`,
a complete approval (name, day, where it is written) and wording in English, French and Spanish. Anything
missing keeps the "not active yet" pages.

## Before switching a program on — owner only

Gift cards (REW4RD):

1. REW4RD published at its own address with its database and settings (`REW4RD/DEPLOY.md`). Its README says
   "NO-GO LIVE" (2026-12-14) and lists what is still missing.
2. Clover developer dashboard: the app approved (permissions, sign-in redirect, webhooks, plans, listing).
3. REW4RD installed on the On2GO.CA merchant only. Never on the dormant On2GO.ca merchant.
4. A controlled test at the counter by the owner: issue a card, read the balance, redeem part of it, reload,
   refund. These are payments: no agent runs them.
5. The card conditions written down: amounts, where a card is bought and used, validity, lost cards.

Rewards (LOY4LTY):

1. LOY4LTY installed on the On2GO.CA merchant only, with its own open gates closed (rewards acceptance
   R-01 to R-08 in `docs/agent-notes/2026-12-10-pr36-continuation-audit.md` were never run).
2. The rules approved: how points are earned and on which orders, what they buy, what a refund does,
   whether points expire, how a customer joins.
3. Only if orders on this site must earn points: this site's own checkout live on the On2GO.CA merchant
   (closed today, see `docs/DEPLOYMENT.md`), then `DIRECT_ORDERS_EARN_POINTS`.
4. Only if accounts must show a balance: the TAKATAK sign-in and the balance bridge
   (`docs/IDENTITY_INTEGRATION.md`), then `ACCOUNT_REWARDS_CONNECTED`.

## Switching on

One reviewed change in `src/config/programs.ts`, per program:

```ts
rewards: {
  id: "rewards",
  enabled: true,
  merchant: PROGRAM_MERCHANT_LABEL, // On2GO.CA
  approval: { approvedBy: "…", approvedOn: "YYYY-MM-DD", evidence: "where the written yes is kept" },
  live: {
    intro: { en: "…", fr: "…", es: "…" },
    steps: [{ en: "…", fr: "…", es: "…" }],
    terms: [{ en: "…", fr: "…", es: "…" }],
  },
},
```

Then `bun run build && bun run typecheck && bun run lint && bun run test`. One test pins the shipped state on
purpose, so switching on is never an accident: update "the shipped switch" in `src/config/programs.test.ts`
in the same change. A merge to `main` publishes to production: the owner merges.

## Check after publishing

1. `/healthz` shows the commit of `main`.
2. `/rewards` and `/gift-cards` show the approved wording in the three languages.
3. `/admin/integrations`, section "Rewards & gift cards — On2GO.CA only": the server's Clover merchant is
   On2GO.CA, on the production Clover environment.

## Switching off

Set `enabled: false` for the program and merge. Every page returns to "not active yet".

## The merchant check

`src/lib/programs/merchant-lock.server.ts` compares the server's `CLOVER_MERCHANT_ID` with two salted
SHA-256 fingerprints: the approved On2GO.CA merchant and the dormant On2GO.ca merchant that must never be
used. No merchant id is written in this public repository. The result appears only on the internal screen;
it never calls Clover and never returns the id. The header of that file gives the command to compute a
fingerprint if the owner ever changes the approved merchant.
