# Po Poulet — audit correction and live-source addendum

**2026-12-10 16:51 EST**

This addendum supersedes any shorthand that treated the current ON2GO Po Poulet page as 09:00–23:00.

- The current retrieved Po Poulet detail page shows **09:00–21:00 daily**, at 5839 Rue Jean-Talon E, Montréal QC H1S 1M4. It explicitly says “Pas encore sur les applis de livraison : passez au comptoir.” It labels the displayed menu prices as counter prices, taxes extra, and warns delivery-app prices differ. The displayed prices include 3-piece $14.99, 4-piece $17.99, 9-piece $39.99, 15-piece $47.99, 6-piece $13.99, 10-piece $16.99, chicken burger $9.00, Trio #4 and #6 $20.99, coleslaw $2.71.
- ON2GO's broader Saint-Léonard page/index (snapshot dated 2026-12-05) shows **09:00–21:00** in one rendering, but a separately indexed older crawl/detail snapshot reports **09:00–23:00**. These are public directory snapshots, not owner confirmation.
- Structured business listing for the same 5839 address currently reports **11:00–23:00 daily** (and is_open=true at lookup time). The Yelp history in GitHub also recorded 11:00–23:00.
- Therefore the discrepancy is **09:00–21:00 vs 09:00–23:00 vs 11:00–23:00**. Do not update published hours until Matt confirms the actual schedule.
- The detail page's explicit counter-only statement is the strongest current evidence about ON2GO ordering availability: it does not offer Po Poulet online delivery-app ordering. No online order, pickup checkout, card payment, Clover checkout, or refund was attempted or verified.

This is a source addendum only. No code or live listing changes.


## Re-verification — 2026-12-10 18:43 EST

Fresh read-only retrieval of the ON2GO detail page `https://on2go.ca/restaurants/po-poulet/` (opened page, not just search snippet) displays address **5839 Rue Jean-Talon E, Montréal QC H1S 1M4**, hours **09:00–21:00 daily**, and the explicit message **“Pas encore sur les applis de livraison : passez au comptoir.”** The displayed menu prices are counter prices, taxes extra; delivery-app prices differ. The ON2GO homepage crawl from five days ago also shows the Saint-Léonard kitchen as **09:00–21:00** and Po Poulet as **counter only / pickup**.

Conflicting snapshots remain:
- The same detail page in older search indexes and an older Saint-Léonard area page show **09:00–23:00**.
- Current structured business result for the exact 5839 address shows **11:00–23:00** daily; FindOpen's 26 Oct 2026 snapshot also showed 11:00–23:00.
- ON2GO explicitly cautions that its data is a published snapshot and hours/menus/orders must be confirmed with the restaurant.

Therefore current live page evidence leans **09:00–21:00**, but actual operating hours remain **owner-unconfirmed**. No listing or source value changed. No ordering, payment, refund, or delivery checkout was attempted.

Sources: [ON2GO Po Poulet detail](https://on2go.ca/restaurants/po-poulet/); [ON2GO home snapshot](https://on2go.ca/); [older ON2GO detail snapshot](https://on2go.ca/restaurants/po-poulet/); [structured 5839 business listing](https://www.google.com/maps/search/?api=1&query=Po+Poulet%2C+5839+rue+Jean-Talon+E%2C+Montr%C3%A9al).
