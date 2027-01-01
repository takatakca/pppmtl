# PPP Rewards and PPP gift cards — Clover / PPP integration package (PPPMTL code)

What this repository's code holds, and still lacks, to present PPP Rewards and PPP gift cards as live for
**one Clover merchant, On2GO.CA, and no other**. Written on 2026-12-31 and checked twice more on 2027-01-01,
in the morning and in the evening, by the same agent, KLEAN, each time from the code itself (section 12).

**Verdict: both programs are off in the code. 3 of 10 code items are built and proven and 2 are partly done: 41.7 %.**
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

Every file under `src/` that names PPP Rewards or PPP gift cards, in any of the three languages, was read line
by line and sorted: by the agent KLEAN on 2026-12-31, and a second time on 2027-01-01 from the code again
rather than from the first list. That evening the files that read the switch were read a third time,
statement by statement, with the state in which each text shows. No one but the agent has checked that reading.
`src/lib/programs/__tests__/statement-inventory.test.ts` holds the list and keeps it true:

- It reads every text file of `src/`: code, data, notes and styles. The mobile app (`mobile/`) and the static
  files (`public/`) name neither program, and the test keeps it so.
- Its vocabulary is wider than the words the site uses today: loyalty schemes and gift certificates too, in
  English, French and Spanish.
- A new mention in a new file fails until someone reads that file.
- In the 20 files that do not read the switch, every text that names the programs is pinned word for word
  (`reviewed-texts.ts`). In the 17 that read it, every text the switch decides and every text that names a
  program is pinned word for word too, under the state in which the code shows it: a program on, a program
  off, or both. A sentence added, reworded, or moved out of its condition fails until someone reads it again.
- Today the 13 customer files hold 176 such texts: 40 show only when the switch says yes, 55 only when it says
  no, 42 whatever it says, and 39 are names only the code reads (keys, paths, search tags). A second lock keeps
  a sentence that says a program runs out of every state but "on", and a "not yet" sentence out of "on".
- Statement by statement, `promise-gating.test.ts` looks for the wordings of a promise (keep, earn, get,
  collect or redeem points or rewards; buy, send or order a gift card) in the three languages, and fails
  unless each one sits in the branch of a condition on the switch taken only when the switch says yes. Today
  it finds 22 such texts in 7 files: 20 sit behind the switch, and the other 2 are the question of a help
  entry whose answer follows the switch. The condition must also ask the right question: points stand behind
  rewards or one of its two account conditions, the sale of a card behind gift cards. A promise worded another
  way is not seen by this check: the pins above, which hold every text with its state, are what stops it.
- Each of the 13 customer files that read the switch is rendered, or loaded, by a test that sets the switch
  off and on. A fourteenth fails until a test does the same for it.
- Those tests also hold the pins against what is really rendered. Every surface is rendered in each
  combination of the switch's answers and in the three languages: no text shows in a state other than the one
  it is pinned under, and every state shows something of its own.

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

The same question holds for texts that do follow the switch and show while gift cards are off. `/gift-cards`
tells the visitor to "Confirm purchase and redemption with our team." and to "Ask about validity and remaining
balance.", and the help answer says "Call your restaurant to check gift card availability and terms." They are
true if the restaurant handles gift cards at the counter today. Only the owner knows; they are `main`'s wording.

In the 13 files that read the switch, the 42 texts that show whatever it says were read one by one on
2027-01-01. They are page titles, section and category names, the link to the gift-card page, the questions of
two help entries, the privacy answer ("where applicable, track rewards") and the notices that no card is sold
online ("Preview only. No payment is collected and no gift card is sent."). Each is true with a program on and
with it off. One is the owner's to look at: the signed-in account titles its rewards section "Your rewards
progress" and shows no progress under it, on or off. It is `main`'s wording and was not changed.

One sentence to re-read when a program is switched on: `src/routes/franchise.tsx` says loyalty and account
services "are not yet fully available", in three languages.

## 4. Ready (built and proven)

"Ready" means: the code exists, its tests pass, and it needs no more work of its own. P2 and P4 are in the
draft PR, not on `main`.

| ID | Required item | Status | Evidence | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P1 | While a program is off, its page says it is not active, and sells and awards nothing | READY | `main` `0c62d87f`: `/rewards` says "Rewards are on the way" and that points are not being earned or tracked; `/gift-cards` says "Preview only. No payment is collected and no gift card is sent." Not proven by the code: the off page of `/gift-cards` sends the visitor to the restaurant for gift cards, which is true only if the restaurant handles them at the counter today (section 3) | — | `main`: `src/routes/rewards.tsx`, `src/routes/gift-cards.tsx` |
| P2 | One switch for both programs: off, bound to On2GO.CA, fail-closed | READY | `src/config/programs.test.ts`, 35 tests. CI run 52994652704 on the code commit `f98571f5` and run 53016081030 on `82e563f7`: 0 failed | waits for P6 | draft PR #119: `src/config/programs.ts` |
| P4 | Read-only check that the server's Clover merchant is On2GO.CA | READY | `merchant-lock.test.ts`, 17 tests. Salted fingerprints: no merchant id in this repository. Same CI runs | waits for P6 | draft PR #119: `src/lib/programs/merchant-lock.server.ts`, `src/routes/admin.integrations.tsx` |

## 5. Partly done

| ID | Required item | Status | What is done and what is not | Owner of the next action | Where it lives |
| --- | --- | --- | --- | --- | --- |
| P3 | Every statement about points or gift cards follows the switch, in both states | PARTIAL 13/16 | 13 files shown to customers read the switch, and the three false statements of `main` are gone: `src/config/program-claims.test.ts`, 8 tests. Each of the 13 is rendered or loaded with the switch off and on, in the languages it has, and its pinned texts are checked against what is rendered in every combination of the switch's answers: `program-surfaces.test.tsx`, 60 tests, `order-sheet-points.test.tsx`, 5 tests, and `program-answers.test.ts`, 9 tests. In those files every promise sits behind a condition on the switch, statement by statement: `promise-gating.test.ts`. 3 more files make a statement that does not follow it: the home gift-card tile and two search descriptions (section 3) | Matt rules on the three statements; an agent then makes them follow the switch | draft PR #119: the 13 files of section 2. On `main` and in the PR: `gift-card-block.tsx`, `__root.tsx`, `account.tsx` |
| P5 | Every sentence and label of the program pages exists in English, French and Spanish | PARTIAL 18/51 | Counted below: 51 texts, 18 in the three languages. 30 sentences are in English and French only: all 22 of `/gift-cards`, all 5 of the home gift-card tile and 3 of the home rewards block; a Spanish visitor reads them in English. 3 labels are written in English only, outside the translation helper. This is customer wording, so the missing text needs the owner's yes | Matt says yes; an agent writes the missing text from the English and French already published | `src/routes/gift-cards.tsx`, `src/components/home/gift-card-block.tsx`, `src/components/home/rewards.tsx`, `src/routes/rewards.tsx` |

P5 counts, in the five files that exist only for the two programs, every `t(English, French, Spanish)` call
and every text the page shows that is written outside that helper. Spanish is the optional third text of a
call; without it the page shows the English. A text written outside the helper is shown in English to everyone.

| File | Sentences | With Spanish | English-only labels |
| --- | --- | --- | --- |
| `src/routes/rewards.tsx` | 5 | 5 | 1 |
| `src/routes/gift-cards.tsx` | 22 | 0 | 0 |
| `src/components/home/rewards.tsx` | 14 | 11 | 2 |
| `src/components/home/gift-card-block.tsx` | 5 | 0 | 0 |
| `src/components/programs/program-details.tsx` | 2 | 2 | 0 |
| All | 48 | 18 | 3 |

The 30 sentences and the 3 labels are listed word for word in section 13.

The three labels: "PPP Rewards" above the title of `/rewards`, "PPP Rewards" above the title of the home rewards
block, and "Member" on the dial of that block. The same label on the account screen goes through the helper, as
"Points PPP" in French and "Recompensas PPP" in Spanish, so these two count as untranslated; whether the name
stays in English is the owner's call. The restaurant's own name on the card drawings, "PPP Pizzeria", is not
counted.

The program's name is not written the same way everywhere: French says "Points PPP" on the account screen and
"récompenses PPP" on the program pages, and several Spanish sentences keep "PPP Rewards" as a name. That wording
is the owner's to settle with P9. Nothing was changed.

Not in this count: the signed-out account screen, the sign-in and sign-up screens, the checkout sign-in step,
the home account block and the support answers are in English and French only as a whole, and the order sheet
in part. Their sentences about the programs follow the switch, but that gap is wider than the two programs.

Also not in this count: the texts each program page gives to search engines and link previews. The title and
the descriptions, 4 texts per page and 8 in all, are in English only; once a program is on, the description
becomes the owner's introduction, in English. None of the 36 route files of this site that set such texts sets
them by language (read on 2027-01-01), so this gap too is wider than the two programs. Counted with the rest,
P5 would be 18 of 59 and the score 41.2 %.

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
Partial: 2 (P3 counts 13/16, P5 counts 18/51)
Missing: 5
Score: (3 + 13/16 + 18/51) / 10 = 4.1654 / 10 = 41.7 %
Strict score, a partial row counting 0: 3 / 10 = 30.0 %
Already on main: 1 (P1) = 1 / 10 = 10.0 %
Programs on: 0 of 2
```

Three things the number does not say:

- It went down twice. The first count, on 2026-12-31 at 13:20, gave 44.2 %: it had P3 as ready and P5 at 18
  of 43. A file-by-file read then found the three statements of section 3 and a fifth program file, which gave
  41.9 %. The second check, on 2027-01-01, found three labels written in English only, so P5 is 18 of 51.
  The exact figure is 41.654 %. The same check found the 8 search texts of section 5; they are set apart
  there, with the score they would give. The third pass, that evening, changed no count. It found that P1
  claimed more than the code proves, and the row now says only what is proven (section 4).
- Built is not merged. Two of the three ready rows are in a draft PR. On `main`, 1 row of 10 is ready.
- It counts this repository's code only (section 1). It is not the share of the whole launch.

`src/lib/programs/__tests__/go-live-package.test.ts` recounts the rows, the files, the statements and the
promises of section 3, the sentences, labels and search texts of section 5, the list of section 13 and the
steps, and fails if this file and the code disagree.

## 8. Ordered steps

Step 1 comes first: the switch has to be on `main` before it can be turned on. Steps 2, 3, 4 and 6 only need
Matt and can start any time.

| Step | Who | What | Unblocks | How it is verified |
| --- | --- | --- | --- | --- |
| 1 | Matt | Decides on draft PR #119. It stays a draft, unmerged, until he does | P6 | The PR shows merged; `main` contains `src/config/programs.ts`; CI is green on `main` |
| 2 | Matt, then an agent | Matt rules on each of the three statements of section 3: keep it as it is, or make it follow the switch. An agent then hides the tile or drops the program words while the program is off, and records the ones Matt keeps. No wording is added | P3 | `statement-inventory.test.ts` lists no statement left without a ruling, and section 3 says the same |
| 3 | Matt, then an agent | Matt says yes to Spanish for the 30 gift-card sentences, and to French and Spanish for the 3 labels, or rules that the program's name stays in English. An agent writes the text from the English and French already published, and Matt approves it | P5 | The table of section 5 reads 51 of 51, section 13 lists nothing, and `go-live-package.test.ts` recounts both |
| 4 | Matt | Gives the gift-card wording in three languages and his written yes (section 9) | P7 | The form is filled; the approval names who, the day and where the written yes is kept |
| 5 | An agent, then Matt | One reviewed change turns gift cards on (section 10). Only once Matt says the cards run at the On2GO.CA register | P8 | `bun run test` is green with the pinned tests updated; `/admin/integrations` says the server's Clover merchant is On2GO.CA and shows PPP gift cards as "On" |
| 6 | Matt | Gives the rewards wording in three languages and his written yes (section 9) | P9 | The form is filled; the approval names who, the day and where the written yes is kept |
| 7 | An agent, then Matt | One reviewed change turns rewards on (section 10). Only once Matt says points run at the On2GO.CA register | P10 | `bun run test` is green with the pinned tests updated; `/admin/integrations` says the server's Clover merchant is On2GO.CA and shows PPP Rewards as "On" |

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

The check informs; it does not decide. The switch never reads it: the switch knows the merchant by its label
only, so a program switched on shows as active whatever merchant the server is wired to. Whoever switches a
program on reads that screen first (steps 5 and 7), and it tells to keep both programs off for every merchant
but On2GO.CA. `merchant-lock.test.ts`, 17 tests, keeps these sentences and this limit true.

## 12. Sources read on 2026-12-31 and again on 2027-01-01

| Source | Version |
| --- | --- |
| takatakca/pppmtl, the code of draft PR #119: every text file under `src/`, `public/` and `mobile/`, and line by line every file that names the programs | branch `claude/ppp-rewards-giftcards-on2go-20261231` |
| takatakca/pppmtl, `main` | `0c62d87f0ed8b2980a62be2c0803d06f228a01a8` |
| `docs/IDENTITY_INTEGRATION.md`, `docs/TASK_QUEUE.md` | same branch |
| Not read, by order: LOY4LTY, FoodHub, BesoinAvocat, INNTIME | — |

## 13. The texts that wait for a translation

P5 in full: the 30 sentences that have no Spanish, as the code has them, and the 3 labels written in English
only. Nothing here is a proposal: the English and the French are the site's own words. The Spanish, and the
French and Spanish of the labels, are written only after Matt's yes (step 3 of section 8), and he approves
them. `go-live-package.test.ts` fails if this list and the code differ.

### `src/routes/gift-cards.tsx`: 22 sentences without Spanish

| English | French |
| --- | --- |
| PPP gift cards | Cartes-cadeaux PPP |
| Give the whole kitchen | Offrez toute la cuisine |
| Discover PPP Pizzeria gift cards. Online purchase and delivery are not active yet; ask our team about current options. | Découvrez les cartes-cadeaux PPP Pizzeria. L’achat et l’envoi en ligne ne sont pas encore actifs; renseignez-vous auprès de notre équipe. |
| Gift card value | Valeur de la carte |
| `For ${to}` | `Pour ${to}` |
| `From ${from}` | `De ${from}` |
| Digital delivery pending | Envoi numérique à venir |
| No card is sent from this preview. | Aucune carte n'est envoyée depuis cet aperçu. |
| Ask the restaurant | Informez-vous au restaurant |
| Confirm purchase and redemption with our team. | Confirmez l'achat et l'utilisation avec notre équipe. |
| Check card terms | Vérifiez les conditions |
| Ask about validity and remaining balance. | Renseignez-vous sur la validité et le solde. |
| Preview a gift card | Aperçu d’une carte-cadeau |
| Preview only. No payment is collected and no gift card is sent. Please contact PPP to confirm available gift cards. | Aperçu seulement. Aucun paiement n’est perçu et aucune carte n’est envoyée. Communiquez avec PPP pour confirmer les cartes disponibles. |
| Amount | Montant |
| Other | Autre |
| Custom amount | Montant personnalisé |
| Recipient name | Nom du destinataire |
| From | De |
| Message | Message |
| Call PPP for availability | Appeler PPP pour la disponibilité |
| No online purchase is submitted. Call the restaurant to confirm the options and terms. | Aucun achat en ligne n'est envoyé. Appelez le restaurant pour confirmer les options et les conditions. |

### `src/components/home/rewards.tsx`: 3 sentences without Spanish

| English | French |
| --- | --- |
| Gift cards | Cartes-cadeaux |
| Preview PPP gift cards; online purchase is not available yet. | Découvrez les cartes-cadeaux PPP; l'achat en ligne n'est pas encore disponible. |
| View gift cards | Voir les cartes-cadeaux |

### `src/components/home/gift-card-block.tsx`: 5 sentences without Spanish

| English | French |
| --- | --- |
| PPP gift cards | Cartes-cadeaux PPP |
| Give PPP. | Offrez PPP. |
| Chicken, pizza and poutine on Somerled — the easiest gift in NDG. | Poulet, pizza et poutine sur Somerled — le cadeau le plus simple dans NDG. |
| Gift cards | Cartes-cadeaux |
| Gift card | Carte-cadeau |

### Labels written in English only: 3

| Label | File |
| --- | --- |
| PPP Rewards | `src/routes/rewards.tsx` |
| Member | `src/components/home/rewards.tsx` |
| PPP Rewards | `src/components/home/rewards.tsx` |
