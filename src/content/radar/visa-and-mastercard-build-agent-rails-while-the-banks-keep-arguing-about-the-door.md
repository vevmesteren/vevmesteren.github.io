---
title: "Visa and Mastercard Build Agent Rails While the Banks Keep Arguing About the Door"
description: "Visa's Agentic Ready acceptance network reaches 140+ participants and Mastercard makes a UAE bank agent-first. The rails are arriving regardless of bank posture."
date: 2026-12-26
tags: [radar, banking, ai-agents, payments, networks]
kind: radar
domain: banking
sources:
  - https://www.visa.com/en-ua/newsroom/agentic-ready-program-to-acceptance-ecosystem
  - https://thepaypers.com/payments/news/visa-extends-agentic-ready-programme-to-cemea-acceptance-ecosystem
  - https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx
  - https://www.mastercard.com/news/eemea/en/newsroom/press-releases/en/2026/december/wio-to-stay-at-the-forefront-of-agentic-commerce-becoming-the-first-fully-agentic-commerce-ready-bank-in-the-uae
  - https://decentralisedfinance.tabinsights.com/article/leading-banks-and-fintechs-open-up-to-ai-agents-but-retain-transaction-control
draft: false
---

## Who lets an AI agent pay, if the bank says no?

Visa expanded its Agentic Ready program to the acceptance side of payments in mid-December: merchants, payment processors and acquirers across Central and Eastern Europe, the Middle East and Africa, launching with more than 50 acceptance participants and global partners including Adyen, Checkout.com, Fiserv, Global Payments, PayPal, Revolut and Stripe. The global program already counts 140+ participants since its November expansion. The point of the exercise: test how trusted AI agents are recognized, authenticated and processed, on consumer and commercial cards alike, so an agent-initiated payment arrives at a merchant as a normal, authenticated transaction.

While the retail banks were publishing their terms and conditions, the card networks quietly built the other end of the wire.

## What Mastercard and Wio just shipped in the UAE

Mastercard and Wio Bank are turning the UAE's digital bank into what they call the first fully agentic-commerce-ready bank in the country: tokenized agentic payments, consumer controls over what agents may buy and how much they may spend, automatic enrollment of the card base into Mastercard's credential directory, agentic-ready tokens, and biometric authentication of agent-initiated purchases, with full rollout targeted for the end of Q1 2027.

The design choice worth noticing: enrollment by default. Every cardholder enters the agent credential directory unless they opt out, which inverts the usual bank posture of treating the agent as a suspect at the door. It is the difference between a club that photographs guests and one that issues membership cards.

```mermaid
flowchart LR
    A["AI agent<br/>holds a scoped token"] -->|"agent-initiated<br/>payment"| M["Merchant / acquirer<br/>(Agentic Ready acceptance)"]
    M -->|"authenticated<br/>network token"| N["Card network<br/>Visa / Mastercard credential directory"]
    N -->|"network-authenticated<br/>transaction"| B["Issuing bank<br/>already honors these rails"]
    style A fill:#1e3a5f,color:#fff
    style N fill:#b45309,color:#fff
    style B fill:#1e3a5f,color:#fff
```

## Does this go around the banks that block?

Yes, structurally. Agent-initiated authorizations travel the acceptance chain: the merchant's acquirer recognizes the agent, the network authenticates the token, and the issuing bank sees a network-authenticated transaction on rails it already honors. A bank can refuse to build agent channels, as HSBC did on December 16, but the agent payments themselves will keep arriving through the front door of the card network, wearing the network's credentials rather than the bank's permission slip.

The banks softening on their own, JPMorgan exploring direct card-payment integrations with AI providers, PNC confirming secure-API agent connections without transactional authority, are converging on the same middle: the agent can look, the bank approves what moves. The networks are simply further along, and they did not wait for a committee.

Demand is not hypothetical. In South Korea, one mid-size bank logged 335 AI-agent calls in November against 38 in October, near-tenfold growth in a month, and a regulator-sanctioned loan proxy had by August saved 162,000 consumers roughly $72.6M in interest. The traffic is coming; the only open question at each bank is whether it arrives wearing the bank's token or someone else's. I covered the liability fight banks are staging at the door in [my essay on the block wall](/blog/blocked-by-default-then-what/).

## FAQ: agent rails and your bank

**Will my bank let an AI agent pay for things in 2027?**
Increasingly, it will not get a veto. The card networks are authenticating agent transactions at the acceptance layer, so agent payments reach merchants through channels banks already honor. Your bank's choice is which authenticated agent flows it accepts, not whether agents pay.

**Is an agent-initiated payment safe?**
The network design treats the agent as a token holder with a defined scope: what it may buy, spending caps, biometric confirmation on the cardholder side in the Wio design. It is the same trust machinery that made card-not-present payments workable, applied to a new actor.

**What should a bank do about this?**
The evidence points one way: build the permission layer before the networks finish building around you. The bank that issues the agent's token keeps the customer relationship; the bank that only blocks keeps a queue.

## Why this matters if you are not a banker

The short version: your assistant will be able to buy groceries before most banks finish writing their disclaimers, and the rules for what it may do with your money are being set right now, mostly by card networks rather than governments. Worth paying attention to, since it is your money.
