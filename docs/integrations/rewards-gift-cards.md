# PPP Rewards and PPP gift cards — Clover / PPP integration package (PPPMTL code)

What this repository's code holds, and still lacks, to present PPP Rewards and PPP gift cards as live for
**one Clover merchant, On2GO.CA, and no other**. Written on 2026-12-31 from the code re-read that day
(section 12).

**Verdict: both programs are off in the code. 3 of 10 code items are built and proven and 2 are partly done: 41.9 %.**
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
| 13 files shown to customers that read the switch (draft PR #119) | Say only what the switch allows: `/rewards`, `/gift-cards`, the home rewards block, the account screens, sign-in and sign-up, the checkout sign-in step, the order sheet, the support answers, the assistant's knowledge | none |
| `src/lib/programs/merchant-lock.server.ts`, shown on `/admin/integrations` (draft PR #119) | Read-only check that the server's Clover merchant is On2GO.CA, on the production Clover environment | reads the settings `CLOVER_MERCHANT_ID` and `CLOVER_ENV`; calls nothing |
| `main` at `0c62d87f` | `/rewards` and `/gift-cards` already say the programs are not active. Three other statements say the opposite: "Keep your points" (`signed-out-hero.tsx:27`), "buy and send one any time" (`signed-out-hero.tsx:129`), "Best price · earn points" (`order-sheet.tsx:206`) | none |

The three statements were also read on the live site at 12:57 and 13:01, before the order of 13:06; the served
commit was `0c62d87f`, which is `main`.

## 3. Every file that names the programs

A person read every file under `src/` that names PPP Rewards or PPP gift cards, in any of the three languages,
and sorted it. `src/lib/programs/__tests__/statement-inventory.test.ts` holds the list: a new mention in a new
file fails that test until someone reads it. The mobile app (`mobile/`) and the static files (`public/`) name
neither program, and the same test keeps it so.

| What the file does | Files |
| --- | --- |
| Reads the switch, shown to customers | 13 |
| Reads the switch, internal | 4 |
| Names a program page or links to it, nothing more | 9 |
| Says where to ask, or lists the topics of a page | 2 |
| Says the service is not available | 1 |
| Code comment only, or the word in another sense | 5 |
| Makes a statement that does not follow the switch | 3 |

The three statements that do not follow the switch. Each is shown in both states, and all three are on `main`
too:

| File | What it says | Where it is seen |
| --- | --- | --- |
| `src/components/home/gift-card-block.tsx` | "Give PPP." and "the easiest gift in NDG", with a "Gift cards" button | a tile on the home page |
| `src/routes/__root.tsx` | the site-wide search description ends with "PPP Rewards and gift cards." | search results, for pages without a description of their own |
| `src/routes/account.tsx` | the description says "recent orders, rewards points, favourites and gift cards" | link previews of `/account`; the page asks search engines not to index it |

Whether each one is true today is the owner's to say: the home tile is true if PPP gives gift cards at the
counter now. No wording was changed. To make one follow the switch, the tile is hidden, or the program words
are dropped from the description, while the program is off. That adds no wording; it needs Matt's yes.

One sentence to re-read when a program is switched on: `src/routes/franchise.tsx` says loyalty and account
services "are not yet fully available", in three languages.

## 4. Ready (built and proven)

"Ready" means: the code exists, its tests pass, and it needs no more work of its own. P2 and P4 are in the
draft PR, not on `main`.

| ID | Required item | Status | Evidence | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P1 | The two program pages tell the truth while a program is off | READY | `main` `0c62d87f`: `/rewards` says "Rewards are on the way" and that points are not being earned or tracked; `/gift-cards` says "Preview only. No payment is collected and no gift card is sent." | — | `main`: `src/routes/rewards.tsx`, `src/routes/gift-cards.tsx` |
| P2 | One switch for both programs: off, bound to On2GO.CA, fail-closed | READY | `src/config/programs.test.ts`, 35 tests. CI run 52994652704 on the code commit `f98571f5` and run 53016081030 on `82e563f7`: 0 failed | waits for P6 | draft PR #119: `src/config/programs.ts` |
| P4 | Read-only check that the server's Clover merchant is On2GO.CA | READY | `merchant-lock.test.ts`, 11 tests. Salted fingerprints: no merchant id in this repository. Same CI runs | waits for P6 | draft PR #119: `src/lib/programs/merchant-lock.server.ts`, `src/routes/admin.integrations.tsx` |

## 5. Partly done

| ID | Required item | Status | What is done and what is not | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P3 | Every statement about points or gift cards follows the switch, in both states | PARTIAL 13/16 | 13 files shown to customers read the switch, and the three false statements of `main` are gone: `src/config/program-claims.test.ts`, 8 tests, and `program-surfaces.test.tsx`, 26 tests. 3 more files make a statement that does not follow it: the home gift-card tile and two search descriptions (section 3) | Matt rules on the three statements; an agent then makes them follow the switch | draft PR #119: the 13 files of section 2. On `main` and in the PR: `gift-card-block.tsx`, `__root.tsx`, `account.tsx` |
| P5 | Every sentence of the program pages exists in English, French and Spanish | PARTIAL 18/48 | Counted below. `/rewards` and the program details are complete. 30 sentences are in English and French only: all 22 of `/gift-cards`, all 5 of the home gift-card tile and 3 of the home rewards block. A Spanish visitor reads them in English. This is customer wording, so the Spanish text needs the owner's yes | Matt says yes; an agent writes the Spanish from the English and French already published | `src/routes/gift-cards.tsx`, `src/components/home/gift-card-block.tsx`, `src/components/home/rewards.tsx` |

P5 counts every `t(English, French, Spanish)` call in the five files that exist only for the two programs, at
the head of the draft PR. Spanish is the optional third text; without it the page shows the English.

| File | Sentences | With Spanish |
| --- | --- | --- |
| `src/routes/rewards.tsx` | 5 | 5 |
| `src/routes/gift-cards.tsx` | 22 | 0 |
| `src/components/home/rewards.tsx` | 14 | 11 |
| `src/components/home/gift-card-block.tsx` | 5 | 0 |
| `src/components/programs/program-details.tsx` | 2 | 2 |
| All | 48 | 18 |

Not in this count: the signed-out account screen, the sign-in and sign-up screens and the home account block
are in English and French only as a whole, and the order sheet in part. Their sentences about the programs
follow the switch, but that gap is wider than the two programs.

## 6. Missing

"Matt" means the owner in person: a decision, a wording or a merge.

| ID | Required item | Status | Exact gap | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P6 | The switch, the files that read it and the merchant check are on `main` | MISSING | PR #119 is a draft, unmerged, on hold for Matt's decision. Until then `main` keeps the three false statements of section 2 | Matt | pppmtl PR #119 |
| P7 | Gift-card wording in three languages, with the owner's written approval, in the switch | MISSING | `programDefinitions.giftCards.approval` and `.live` are `null`. No wording is invented here: form in section 9 | Matt | `src/config/programs.ts` |
| P8 | Gift cards switched on | MISSING | `programDefinitions.giftCards.enabled` is `false`, held by the owner's order. Needs P6, P7 and Matt's word that the cards run at the On2GO.CA register | an agent prepares, Matt merges | `src/config/programs.ts`, `src/config/programs.test.ts` |
| P9 | Rewards wording in three languages, with the owner's written approval, in the switch | MISSING | `programDefinitions.rewards.approval` and `.live` are `null`. No wording is invented here: form in section 9 | Matt | `src/config/programs.ts` |
| P10 | Rewards switched on | MISSING | `programDefinitions.rewards.enabled` is `false`, held by the owner's order. Needs P6, P9 and Matt's word that points run at the On2GO.CA register | an agent prepares, Matt merges | `src/config/programs.ts`, `src/config/programs.test.ts` |

## 7. The count

The denominator is every row with an ID in sections 4, 5 and 6. A ready row counts 1, a partial row counts its
fraction, a missing row counts 0. Rows are counted, not hours.

```text
Items required: 10
Ready: 3 (P1, P2, P4)
Partial: 2 (P3 counts 13/16, P5 counts 18/48)
Missing: 5
Score: (3 + 13/16 + 18/48) / 10 = 4.1875 / 10 = 41.9 %
Strict score, a partial row counting 0: 3 / 10 = 30.0 %
Already on main: 1 (P1) = 1 / 10 = 10.0 %
Programs on: 0 of 2
```

Three things the number does not say:

- It went down. The first count, at 13:20, gave 44.2 %: it had P3 as ready and P5 at 18 of 43. A file-by-file
  read of the code then found the three statements of section 3, so P3 is partial, and a fifth program file
  with 5 sentences and no Spanish, so P5 is 18 of 48. The exact figure is 41.875 %.
- Built is not merged. Two of the three ready rows are in a draft PR. On `main`, 1 row of 10 is ready.
- It counts this repository's code only (section 1). It is not the share of the whole launch.

`src/lib/programs/__tests__/go-live-package.test.ts` recounts the rows, the files of section 3, the Spanish
sentences and the steps, and fails if this file and the code disagree.

## 8. Ordered steps

Step 1 comes first: the switch has to be on `main` before it can be turned on. Steps 2, 3, 4 and 6 only need
Matt and can start any time.

| Step | Who | What | Unblocks | How it is verified |
| --- | --- | --- | --- | --- |
| 1 | Matt | Decides on draft PR #119. It stays a draft, unmerged, until he does | P6 | The PR shows merged; `main` contains `src/config/programs.ts`; CI is green on `main` |
| 2 | Matt, then an agent | Matt rules on each of the three statements of section 3: keep it as it is, or make it follow the switch. An agent then hides the tile or drops the program words while the program is off, and records the ones Matt keeps. No wording is added | P3 | `statement-inventory.test.ts` lists no statement left without a ruling, and section 3 says the same |
| 3 | Matt, then an agent | Matt says yes to Spanish for the 30 gift-card sentences. An agent writes it from the English and French already published, and Matt approves the text | P5 | The Spanish table of section 5 reads 48 of 48, and `go-live-package.test.ts` recounts it |
| 4 | Matt | Gives the gift-card wording in three languages and his written yes (section 9) | P7 | The form is filled; the approval names who, the day and where the written yes is kept |
| 5 | An agent, then Matt | One reviewed change turns gift cards on (section 10). Only once Matt says the cards run at the On2GO.CA register | P8 | `bun run test` is green with the pinned tests updated; `/admin/integrations` shows PPP gift cards as "On" |
| 6 | Matt | Gives the rewards wording in three languages and his written yes (section 9) | P9 | The form is filled; the approval names who, the day and where the written yes is kept |
| 7 | An agent, then Matt | One reviewed change turns rewards on (section 10). Only once Matt says points run at the On2GO.CA register | P10 | `bun run test` is green with the pinned tests updated; `/admin/integrations` shows PPP Rewards as "On" |

## 9. Wording: what the owner writes

Nothing below is a proposal. The rules of each program are the owner's; this file suggests none.

One form per program. All three languages are required: the switch refuses a missing one.

| Field | English | French | Spanish |
| --- | --- | --- | --- |
| Introduction, one short paragraph | | | |
| How it works, step 1 (add steps as needed, in order) | | | |
| Condition 1 (add conditions as needed) | | | |

Approval to record with it: who approved, the day, and where the written yes is kept.

## 10. The switch: on and off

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
`src/config/programs.test.ts` and sections 4 to 7 of this file, and re-read the franchise sentence named in
section 3. A merge to `main` publishes to production: the owner merges.

Switching off: set `enabled: false` for the program and merge. Every page returns to "not active yet".

## 11. The merchant check

`src/lib/programs/merchant-lock.server.ts` compares the server's `CLOVER_MERCHANT_ID` with two salted
SHA-256 fingerprints: the approved On2GO.CA merchant and the dormant On2GO.ca merchant that must never be
used. Both ids come from the owner's own deployment notes. No merchant id is written in this public
repository. The result appears only on the internal screen `/admin/integrations`, in the section "Rewards &
gift cards — On2GO.CA only"; it never calls Clover and never returns the id. The header of that file gives the
command to compute a fingerprint if the owner ever changes the approved merchant.

## 12. Sources read on 2026-12-31

| Source | Version |
| --- | --- |
| takatakca/pppmtl, the code of draft PR #119, including every file under `src/` that names the programs | branch `claude/ppp-rewards-giftcards-on2go-20261231` |
| takatakca/pppmtl, `main` | `0c62d87f0ed8b2980a62be2c0803d06f228a01a8` |
| `docs/IDENTITY_INTEGRATION.md`, `docs/TASK_QUEUE.md` | same branch |
| Not read, by order: LOY4LTY, FoodHub, BesoinAvocat, INNTIME | — |
