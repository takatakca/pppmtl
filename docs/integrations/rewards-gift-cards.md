# PPP Rewards and PPP gift cards — Clover / PPP integration package (PPPMTL code)

What this repository's code holds, and still lacks, to present PPP Rewards and PPP gift cards as live for
**one Clover merchant, On2GO.CA, and no other**. Written on 2026-12-31 from the code re-read that day
(section 11).

**Verdict: both programs are off in the code. 4 of 10 code items are built and proven and 1 is 18/43 done: 44.2 %.**
Only 1 of the 10 is on `main` today. The rest of the built code waits in draft PR #119 for Matt's decision.
Nothing here was paid, bought, redeemed, merged, deployed or switched on.

## 1. Scope

Owner's orders of 2026-12-31:

- Merchant On2GO.CA only.
- Code only, the visible PPPMTL code (order of 13:06). Servers, hosting and go-live tests are not analysed
  here and are not counted.
- PR #119 stays a draft, unmerged, until Matt decides. Neither program is switched on.

"Live in the code" means: the site presents the program as active, with the owner's approved wording in
English, French and Spanish, bound to On2GO.CA, and no page says more than is true.

This site never awards a point, sells or issues a card, redeems anything or takes a payment for either
program. No code in this repository calls REW4RD (gift cards) or LOY4LTY (points). Whether those two run at
the On2GO.CA register is for the owner to say before a switch is turned on. So the percentage below is the
state of this repository's code, not of the whole launch.

Not counted, because the owner has not ordered them and each is a separate feature:

| Not counted | State in the code |
| --- | --- |
| Selling or sending a gift card on pppmtl.com | not built: the `/gift-cards` form is a preview that submits nothing |
| A points balance inside a PPP account | `ACCOUNT_REWARDS_CONNECTED` is `false`; it needs the TAKATAK sign-in and the signed balance bridge (`docs/IDENTITY_INTEGRATION.md`) |
| Points for an order placed on pppmtl.com | `DIRECT_ORDERS_EARN_POINTS` is `false`; the owner's rule for web orders is open (`docs/TASK_QUEUE.md`) |

If the owner adds any of these, the list of required items grows and the percentage goes down.

## 2. The code today

| Code | What it does | Clover |
| --- | --- | --- |
| `src/config/programs.ts` (draft PR #119) | The switch: one definition per program, off, bound to the merchant label On2GO.CA, fail-closed | names the merchant by its label only |
| 13 customer-facing files that read the switch (draft PR #119) | Say only what the switch allows: `/rewards`, `/gift-cards`, the home block, the account screens, sign-in and sign-up, the checkout sign-in step, the order sheet, the support answers, the assistant's knowledge | none |
| `src/lib/programs/merchant-lock.server.ts`, shown on `/admin/integrations` (draft PR #119) | Read-only check that the server's Clover merchant is On2GO.CA, on the production Clover environment | reads the settings `CLOVER_MERCHANT_ID` and `CLOVER_ENV`; calls nothing |
| `main` at `0c62d87f` | `/rewards` and `/gift-cards` already say the programs are not active. Three other statements say the opposite: "Keep your points" (`signed-out-hero.tsx:27`), "buy and send one any time" (`signed-out-hero.tsx:129`), "Best price · earn points" (`order-sheet.tsx:206`) | none |

The three statements were also read on the live site at 12:57 and 13:01, before the order of 13:06; the served
commit was `0c62d87f`, which is `main`.

## 3. Ready (built and proven)

"Ready" means: the code exists, its tests pass, and it needs no more work of its own. P2 to P4 are in the
draft PR, not on `main`.

| ID | Required item | Status | Evidence | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P1 | The two program pages tell the truth while a program is off | READY | `main` `0c62d87f`: `/rewards` says "Rewards are on the way" and that points are not being earned or tracked; `/gift-cards` says "Preview only. No payment is collected and no gift card is sent." | — | `main`: `src/routes/rewards.tsx`, `src/routes/gift-cards.tsx` |
| P2 | One switch for both programs: off, bound to On2GO.CA, fail-closed | READY | `src/config/programs.test.ts`, 35 tests. CI run 52994652704 on the code commit `f98571f5` and run 52995540035 on `86794107`: 483 tests passed, 35 skipped and those 35 passed on PostgreSQL 16, 0 failed | waits for P6 | draft PR #119: `src/config/programs.ts` |
| P3 | Every other statement about points or gift cards reads the switch, in both states | READY | `src/config/program-claims.test.ts`, 8 tests, scans the source tree; `program-surfaces.test.tsx`, 26 tests, renders the pages with the switch off and on. The three false statements of `main` are gone. Same CI runs | waits for P6 | draft PR #119: the 13 customer-facing files of section 2 |
| P4 | Read-only check that the server's Clover merchant is On2GO.CA | READY | `merchant-lock.test.ts`, 11 tests. Salted fingerprints: no merchant id in this repository. Same CI runs | waits for P6 | draft PR #119: `src/lib/programs/merchant-lock.server.ts`, `src/routes/admin.integrations.tsx` |

## 4. Partly done

| ID | Required item | Status | What is done and what is not | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P5 | Every sentence of the program pages exists in English, French and Spanish | PARTIAL 18/43 | Counted below. `/rewards` and the program details are complete. All 22 sentences of `/gift-cards` and the 3 of the home gift-card tile are in English and French only; a Spanish visitor reads them in English. This is customer wording, so the Spanish text needs the owner's yes | Matt says yes; an agent writes the Spanish from the English and French already published | `src/routes/gift-cards.tsx`, `src/components/home/rewards.tsx` |

Every `t(English, French, Spanish)` call in the four files that exist only for the two programs, at the head
of the draft PR. Spanish is the optional third text; without it the page shows the English.

| File | Sentences | With Spanish |
| --- | --- | --- |
| `src/routes/rewards.tsx` | 5 | 5 |
| `src/routes/gift-cards.tsx` | 22 | 0 |
| `src/components/home/rewards.tsx` | 14 | 11 |
| `src/components/programs/program-details.tsx` | 2 | 2 |
| All | 43 | 18 |

Not in this count: the signed-out account screen, the sign-in and sign-up screens and the home account block
are in English and French only as a whole, and the order sheet in part. Their sentences about the programs
follow the switch, but that gap is wider than the two programs.

## 5. Missing

"Matt" means the owner in person: a decision, a wording or a merge.

| ID | Required item | Status | Exact gap | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P6 | The switch, the pages that read it and the merchant check are on `main` | MISSING | PR #119 is a draft, unmerged, on hold for Matt's decision. Until then `main` keeps the three false statements of section 2 | Matt | pppmtl PR #119 |
| P7 | Gift-card wording in three languages, with the owner's written approval, in the switch | MISSING | `programDefinitions.giftCards.approval` and `.live` are `null`. No wording is invented here: form in section 8 | Matt | `src/config/programs.ts` |
| P8 | Gift cards switched on | MISSING | `programDefinitions.giftCards.enabled` is `false`, held by the owner's order. Needs P6, P7 and Matt's word that the cards run at the On2GO.CA register | an agent prepares, Matt merges | `src/config/programs.ts`, `src/config/programs.test.ts` |
| P9 | Rewards wording in three languages, with the owner's written approval, in the switch | MISSING | `programDefinitions.rewards.approval` and `.live` are `null`. No wording is invented here: form in section 8 | Matt | `src/config/programs.ts` |
| P10 | Rewards switched on | MISSING | `programDefinitions.rewards.enabled` is `false`, held by the owner's order. Needs P6, P9 and Matt's word that points run at the On2GO.CA register | an agent prepares, Matt merges | `src/config/programs.ts`, `src/config/programs.test.ts` |

## 6. The count

The denominator is every row with an ID in sections 3, 4 and 5. A ready row counts 1, a partial row counts its
fraction, a missing row counts 0. Rows are counted, not hours.

```text
Items required: 10
Ready: 4 (P1, P2, P3, P4)
Partial: 1 (P5 counts 18/43)
Missing: 5
Score: (4 + 18/43) / 10 = 4.42 / 10 = 44.2 %
Strict score, a partial row counting 0: 4 / 10 = 40.0 %
Already on main: 1 (P1) = 1 / 10 = 10.0 %
Programs on: 0 of 2
```

Two things the number does not say:

- Built is not merged. Three of the four ready rows are in a draft PR. On `main`, 1 row of 10 is ready.
- It counts this repository's code only (section 1). It is not the share of the whole launch.

`src/lib/programs/__tests__/go-live-package.test.ts` recounts the rows, the Spanish sentences and the steps,
and fails if this file and the code disagree.

## 7. Ordered steps

Step 1 comes first: the switch has to be on `main` before it can be turned on. Steps 2, 3 and 5 only need
Matt and can start any time.

| Step | Who | What | Unblocks | How it is verified |
| --- | --- | --- | --- | --- |
| 1 | Matt | Decides on draft PR #119. It stays a draft, unmerged, until he does | P6 | The PR shows merged; `main` contains `src/config/programs.ts`; CI is green on `main` |
| 2 | Matt, then an agent | Matt says yes to Spanish for the 25 gift-card sentences. An agent writes it from the English and French already published, and Matt approves the text | P5 | The table of section 4 reads 43 of 43, and `go-live-package.test.ts` recounts it |
| 3 | Matt | Gives the gift-card wording in three languages and his written yes (section 8) | P7 | The form is filled; the approval names who, the day and where the written yes is kept |
| 4 | An agent, then Matt | One reviewed change turns gift cards on (section 9). Only once Matt says the cards run at the On2GO.CA register | P8 | `bun run test` is green with the pinned tests updated; `/admin/integrations` shows PPP gift cards as "On" |
| 5 | Matt | Gives the rewards wording in three languages and his written yes (section 8) | P9 | The form is filled; the approval names who, the day and where the written yes is kept |
| 6 | An agent, then Matt | One reviewed change turns rewards on (section 9). Only once Matt says points run at the On2GO.CA register | P10 | `bun run test` is green with the pinned tests updated; `/admin/integrations` shows PPP Rewards as "On" |

## 8. Wording: what the owner writes

Nothing below is a proposal. The rules of each program are the owner's; this file suggests none.

One form per program. All three languages are required: the switch refuses a missing one.

| Field | English | French | Spanish |
| --- | --- | --- | --- |
| Introduction, one short paragraph | | | |
| How it works, step 1 (add steps as needed, in order) | | | |
| Condition 1 (add conditions as needed) | | | |

Approval to record with it: who approved, the day, and where the written yes is kept.

## 9. The switch: on and off

`src/config/programs.ts` decides what every page may say. Three separate conditions, all false today:

| Condition | Meaning | What it unlocks |
| --- | --- | --- |
| `programDefinitions.rewards` / `.giftCards` | the program runs at the restaurant, with the owner's approved wording | the program page, the home block, the support answers |
| `ACCOUNT_REWARDS_CONNECTED` | a PPP account shows a points balance | "Keep your points" on account screens |
| `DIRECT_ORDERS_EARN_POINTS` | the owner approved that an order placed on this site earns points | "earn points" on the direct-order button |

`resolveProgram` fails closed: a program is shown as active only with `enabled: true`, merchant `On2GO.CA`,
a complete approval (name, day, where it is written) and wording in English, French and Spanish. Anything
missing keeps the "not active yet" pages.

Switching on is one reviewed change per program:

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

Then `bun run build && bun run typecheck && bun run lint && bun run test`. Two tests pin the shipped state on
purpose, so switching on is never an accident. In the same change, update "the shipped switch" in
`src/config/programs.test.ts` and sections 3 to 6 of this file. A merge to `main` publishes to production: the
owner merges.

Switching off: set `enabled: false` for the program and merge. Every page returns to "not active yet".

## 10. The merchant check

`src/lib/programs/merchant-lock.server.ts` compares the server's `CLOVER_MERCHANT_ID` with two salted
SHA-256 fingerprints: the approved On2GO.CA merchant and the dormant On2GO.ca merchant that must never be
used. Both ids come from the owner's own deployment notes. No merchant id is written in this public
repository. The result appears only on the internal screen `/admin/integrations`, in the section "Rewards &
gift cards — On2GO.CA only"; it never calls Clover and never returns the id. The header of that file gives the
command to compute a fingerprint if the owner ever changes the approved merchant.

## 11. Sources read on 2026-12-31

| Source | Version |
| --- | --- |
| takatakca/pppmtl, the code of draft PR #119 | branch `claude/ppp-rewards-giftcards-on2go-20261231` |
| takatakca/pppmtl, `main` | `0c62d87f0ed8b2980a62be2c0803d06f228a01a8` |
| `docs/IDENTITY_INTEGRATION.md`, `docs/TASK_QUEUE.md` | same branch |
| Not read, by order: LOY4LTY, FoodHub, BesoinAvocat, INNTIME | — |
