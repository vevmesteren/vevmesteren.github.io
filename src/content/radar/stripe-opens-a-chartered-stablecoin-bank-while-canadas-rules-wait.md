---
title: "Stripe Opens a Chartered Stablecoin Bank While Canada's Rules Wait Until Fall"
description: "Bridge National Trust Bank, the first fintech-owned federal trust bank for stablecoins, opened the same week Canada closed its consultation with rules targeted for fall 2027."
date: 2026-12-28
draft: false
kind: radar
domain: fintech
public: true
tags: [radar, fintech, stablecoins, stripe, genius-act]
sources:
  - https://finance.yahoo.com/markets/crypto/articles/stripe-bridge-trust-bank-opened-224728578.html
  - https://ffnews.com/news/bridge-national-trust-bank-receives-final-occ-approval-b4c07278
  - https://dpt.xyz/blog/stablecoin-payments-week-52-2026/
  - https://baystreetwire.com/article/beacon-moves-toward-canadian-banking-license
---

Bridge National Trust Bank opened the week of December 21 as the first fintech-owned federally chartered trust bank for stablecoins in the United States, under an OCC final approval letter dated December 18 that shows even Stripe accepted a narrower day-one scope than it asked for. The same week, Canada closed its stablecoin regulations consultation on December 23, with draft rules requiring three-business-day redemption and a one percent cap on redemption fees, targeted to take effect in fall 2027. The competitive gap between the two rulebooks is now measurable: roughly nine months in which US-chartered issuers operate under settled rules while Canadian institutions wait.

I follow the rulebook race on the [fintech radar](/radar/fintech/), and this is the week the asymmetry got an address. Stripe powers a large share of Canadian e-commerce checkout. A chartered stablecoin layer inside that stack means Canadian merchants and payment providers will meet regulated stablecoin rails at the checkout layer before Canadian rules even land.

## What did Stripe actually get from the charter?

Less than it filed for, which is itself the story. The OCC approval letter defers reserve management and trustee services for unaffiliated issuers, and requires 60 days' notice for material changes. Chartering bought supervision, not freedom. What Stripe does own now is the full stack: checkout API, custodial wallets, fiat conversion and chartered issuance, built on the $1.1 billion Bridge acquisition from 2025, now wearing a banking licence. The fastest validated path from fintech to bank turned out to be buying the bank and then letting the regulator sand down the edges.

## What do Canada's draft stablecoin rules require?

Three business days to redeem, redemption fees capped at one percent, and issuance restricted to regulated entities. The consultation closed December 23, so the text is now in the drawer until the fall 2027 target. The US GENIUS Act regime goes live January 18, 2027, the FDIC has finalized the subsidiary pathway for bank issuers, and the Treasury published its state-regime equivalence test on December 23, giving smaller issuers up to 12 months of state supervision cover. Canada is choosing the same destination at a walking pace.

```mermaid
flowchart LR
    subgraph UnitedStates [United States]
    A1[GENIUS Act live Jan 18, 2027] --> A2[OCC charters: Bridge National Trust Bank opens Dec 2026] --> A3[Chartered issuers operate under final rules]
    end
    subgraph Canada [Canada]
    B1[Consultation closed Dec 23, 2026] --> B2[Draft: 3-business-day redemption, 1 percent fee cap] --> B3[Rules effective fall 2027]
    end
    A3 -. roughly a nine-month head start .-> B3
```

## Who else is moving on the Canadian chessboard?

Two quieter pieces from the same week. Toronto fintech Beacon filed its OSFI notice under the streamlined approvals framework, the first visible Canadian fintech moving toward a full Schedule I bank charter under the new regime rather than the money-services wedge foreign entrants used before it. And Blaaiz, a cross-border payments player, completed its acquisition of Knit, a Canadian-built stablecoin settlement and custody firm. The domestic stablecoin infrastructure bench thins while the rulebook approaches. When Canadian banks want settlement capability in late 2027, more of it will be foreign-owned, because it was buyable cheaply in 2026 and nobody local stepped up.

## When do Canada's stablecoin rules actually take effect?

The target is fall 2027, with the draft terms, three-business-day redemption and the one percent fee cap, already published for comment. Until then, the practical exposure for Canadian businesses is contact with US-chartered rails through platforms they already use, and the practical decision for any institution is whether issue, partner or observe gets decided in the first quarter of 2027 against two visible reference implementations, or in the third quarter against someone else's first-mover advantage.

