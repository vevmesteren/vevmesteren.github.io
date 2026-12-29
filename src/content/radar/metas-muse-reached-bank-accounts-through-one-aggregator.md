---
title: "Meta's Muse Reached Bank Accounts Through One Aggregator"
description: "Muse has read US bank accounts through one aggregator since September; its EU arrival on December 7 completes the map: every major US AI assistant touches bank data through one company."
date: 2026-12-28
draft: false
kind: radar
domain: banking
public: true
tags: [radar, banking, ai-agents, open-banking, plaid]
sources:
  - https://www.theasianbanker.com/updates-and-articles/morgan-stanley-and-evercore-shape-openai-s-chatgpt-for-financial-services
  - https://thepaypers.com/fintech/expert-views/agentic-finance-in-the-us-the-agents-are-here
  - https://www.embeddedfinanceindex.com/news/2026-12
  - https://www.aib.vote/en/news/plaid-financial-data-network-ai-companies
  - https://www.hsbc.com/news-and-views/news/media-releases/2026/keep-your-online-banking-safe-do-not-share-login-details-with-third-party-agents
---

Meta's Muse has connected to US bank accounts through Plaid since its September launch, with checkout through Stripe, and its arrival in the EU on December 7 quietly completed a map I have been drawing on the [banking radar](/radar/banking/) for months: every major US personal AI assistant, ChatGPT, Claude, Gemini, Grok and now Muse, reaches bank accounts through the same aggregator. Plaid has also been running Agent Detection since November 16, a signal that tells banks whether a person or an AI agent is behind an interaction. The permission layer between agents and money is being assembled, and the banks are not holding the pen.

The detail worth sitting with is that none of this required a bank to open a door. Plaid access is consent-based API access, the exact channel that banks' own terms carve out as the approved route while they block password sharing. HSBC can print "do not share login details with third-party agents" in bold, and it does, but the aggregator goes around the peephole entirely.

## How did an agent get into bank accounts without banks opening the door?

Muse users can share balances, transaction history, investment holdings and mortgage information, choosing which accounts to share and retaining the ability to revoke. Approved purchases complete through Stripe's Link infrastructure, including single-use virtual cards where the merchant demands one. It is a clean design. It is also the largest single distribution event agent-mediated finance has had, arriving on the strength of one aggregator relationship.

```mermaid
sequenceDiagram
    participant U as Customer
    participant M as AI assistant (Muse)
    participant P as Aggregator (Plaid)
    participant B as Bank
    M->>U: asks which accounts to connect
    U->>P: consents to account sharing
    P->>B: consent-based API call
    B->>P: balances, transactions, holdings
    P-->>M: data, with agent-vs-human flag attached
    M->>U: proposes a purchase
    U->>M: approves the exact items and total
    M->>S: checkout via Stripe Link
```

## What is Plaid Agent Detection?

Since November 16, Plaid can tell banks whether the party on the other end of an API call is a human or an agent. That converts a policy question, "how do we feel about agents," into a pricing and routing question: banks can now reprice, restrict or allow agent-initiated pulls with evidence rather than vibes. It also puts one company in the middle of every agent-to-account relationship in the US market, which is the kind of position that gets priced. Plaid has reportedly hired bankers for an IPO as soon as the first quarter of 2027, north of $15 billion, on well over $500 million of annual recurring revenue.

## What are banks outside the US doing?

Two answers this month, both more interesting than a block. Estonia's LHV now lets customers connect Claude, ChatGPT or any MCP client to prepare payments, with the customer confirming in the bank's own app, the same grammar Nubank runs in Brazil, now proven on PSD2 rails in Europe. And in Singapore, Mastercard and Visa are working with Ant International on a Know-Your-Agent interoperability framework through BuildFin.ai, the platform convened by the Monetary Authority of Singapore. The identity layer for agents is being standardized above the banks, by networks and regulators.

## Did my bank approve any of this?

No, and it did not have to. Consent-based API access is the channel banks themselves treat as the safe one, which means agents now reach accounts through a door the industry held open on purpose. The strategic question is no longer whether agents connect to money, they demonstrably do, at population scale, this month. It is who owns the permission layer when they do: the bank, the aggregator, or the networks. Two of those three already have working software.

