---
title: "Blocked by Default, Then What?"
description: "Blocking personal AI agents is a posture, not a policy. One December fortnight mutated the wall into liability clauses, registries and scoped credentials."
date: 2026-12-25
tags: [banking, ai-agents, liability, strategy, open-banking]
kind: essay
sources:
  - https://www.hsbc.com/news-and-views/news/media-releases/2026/keep-your-online-banking-safe-do-not-share-login-details-with-third-party-agents
  - https://www.democrata.es/en/economy/bbva-client-responsibility-clause-artificial-intelligence-agents/
  - https://www.wellsfargo.com/mobile-online-banking/updates/
  - https://reuters.com/legal/transactional/us-banks-face-pushback-efforts-shift-liability-ai-agents-consumers-2026-12-07/
  - https://www.visa.com/en-ua/newsroom/agentic-ready-program-to-acceptance-ecosystem
  - https://www.fca.org.uk/publications/good-and-poor-practice/personal-ai-agents
  - https://www.checkout.com/newsroom/checkout-com-and-twin-partner-to-power-agentic-commerce-in-europe
  - https://www.chinafintech.com/2026/12/23/unionpay-agentic-payment-open-cooperation-kya/
  - https://decentralisedfinance.tabinsights.com/article/leading-banks-and-fintechs-open-up-to-ai-agents-but-retain-transaction-control
draft: true
---

## Nobody expects the block wall

This was the year banks discovered personal AI agents, and their first collective instinct was to behave like a nightclub bouncer with a clipboard. HSBC went furthest: on December 16 it published a blanket refusal. No third-party agent may access or transact on its digital channels, covering payments, deposits, custody, and delegated authority. Others spent the year building the same wall in quieter increments, and by mid-December the industry trackers counted the Block as the plurality posture among major banks.

There is something almost refreshing about the honesty. For years banks published open-banking APIs with the enthusiasm of a cat being shown a bath. The block wall at least says what it is.

The question is what the wall is *for* — because the events of a single December fortnight suggest it is not a policy. It is a posture. And postures, unlike policies, mutate under pressure.

## The terms of service pick up where the wall left off

The mutation arrived by contract. BBVA amended its multichannel contract so that the customer bears the consequences of their agent's errors: the bank is "not responsible for the decisions, actions or errors" of third-party AI tools, agent transactions are "binding on you," and two months of not cancelling counts as consent. Effective this coming February 24. Wells Fargo had already gone there in November: its Online Access Agreement now deems agent-initiated transactions "started and authorized by the customer," and describes agent use in three words that will be quoted at every conference for a year: "AT YOUR OWN RISK."

In other words, the same banks that refused to let agents in started *pricing* them in. The wall became a turnstile with a ticket price, and the ticket is your liability.

Regulators noticed immediately. New York's Department of Financial Services and a US senator pushed back on exactly this liability transfer, and the FCA has stated that consumer protections apply to agent-mediated activity, not just human-typed activity. In the US, Regulation E caps consumer liability for unauthorized transfers at $500, which makes "your agent, your fault" a clause with a short shelf life. Reuters framed it as banks trying to shift liability for AI agents onto consumers, and the framing stuck because it is accurate.

## Why this matters if you are not a banker

Your agent is coming whether or not your bank likes it. The fight over these clauses decides one very concrete thing: when your agent pays the wrong bill, or pays the right bill twice, whose money is frozen while someone investigates. The banks' preferred answer, this month, is "yours." The regulators' preferred answer is "the bank that chose its security model." That dispute is not abstract, and the fine print is where it gets settled.

```mermaid
flowchart LR
    B["Block<br/>HSBC, full refusal<br/>Dec 16"] -->|"mutation by contract<br/>(one December fortnight)"| T["Liability transfer<br/>BBVA: agent errors are yours<br/>WF: AT YOUR OWN RISK"]
    T -->|"regulatory friction<br/>Reg E 500 USD cap, FCA, NY DFS"| S["Softening at the edges<br/>JPMorgan direct-integration talks<br/>PNC secure APIs, no transaction authority"]
    style B fill:#f4a460,stroke:#8b4513
    style T fill:#ffb6c1,stroke:#8b4513
    style S fill:#add8e6,stroke:#4682b4
```

## Who vouches for the agent?

The real action moved off the bank's front door entirely, to the question underneath: when an agent knocks, who vouches for it? The card networks have begun answering, in opposite directions.

UnionPay went the institutional route: a Know-Your-Agent registry, an open cooperation framework where agents are identified and accountable before they transact. Visa went the other way: its expanded Agentic Ready program assigns responsibility to the cardholder, with the agent riding on credentials the human already owns. Two answers to the same question, and the honest position is that both are serious; only one of them involves the agent introducing itself.

The most interesting engineering came from neither. Checkout.com and Twin built single-use, scoped agentic credentials: the agent gets a token good for this transaction, this merchant, this amount, and it never sees the card details at all. Delegated authority as payments infrastructure. It is hard to overstate how much of the liability argument this quietly dissolves. A credential that cannot exceed its mandate is a credential whose errors have a blast radius of exactly one transaction.

## The proof from Korea

Anyone arguing that agents are hypothetical traffic should look at the first market with numbers. South Korea's regulator designated Banksalad's automated loan-proxy service an innovative financial service, letting an agent shop for better borrowing terms under a revocable mandate. By August, 162,000 consumers had secured rate reductions worth about 100.3 billion won, roughly $72.6 million in combined interest savings. Demand at a single bank grew almost tenfold in one month: Woori logged 335 AI-agent calls in November against 38 in October.

That is what the block wall is standing in front of. It is the same comparison-driven current I argued in [my essay on the inattention dividend](/blog/the-inattention-dividend-ends/): once an agent can shop your balance, it will, and the value flows to the customer. The [governance-layer contest](/radar/hsbc-blocks-ai-agents-jpmorgan-builds-the-governance-layer-is-contested/) now underway is about who gets to build the front door that current flows through.

## A ladder you can argue with

If blocking is a posture, what should a bank actually do? The evidence from this fortnight arranges itself into a ladder, and each rung buys something different:

```mermaid
flowchart TB
    L1["1. Block<br/>buys time, costs nothing<br/>until demand routes around you"] --> L2["2. Terms<br/>prices the risk onto the customer<br/>until a regulator reads the clause"]
    L2 --> L3["3. Scoped credentials<br/>single-use, single-transaction<br/>blast radius of one mistake"]
    L3 --> L4["4. Sanctioned registry<br/>agent identified, accountable,<br/>revocable mandate"]
    style L1 fill:#f4a460,stroke:#8b4513
    style L2 fill:#ffdab9,stroke:#8b4513
    style L3 fill:#add8e6,stroke:#4682b4
    style L4 fill:#98fb98,stroke:#2e8b57
```

Blocking buys time. Terms price the risk. Scoped credentials and an accountable registry buy the market. The banks on rungs three and four are not more virtuous, they are just closer to revenue.

## The resolution nobody signed up for

Here is my claim, and it is the arguable kind: liability allocation, not blocking, is where external-agent access gets decided. The block wall was never the policy; it was the negotiating position. Every bank that wrote "your agent's mistakes are yours" was not closing a door, it was posting a price list on one. And once the card networks build the registry, the credentials, and the acceptance rails, the clause loses its leverage, because the agent no longer needs the bank's permission to be trustworthy. It needs a token.

The banks that figure out they are selling trust, not withholding it, will spend 2027 competing for agent traffic instead of against it. The wall, in the end, is a queue with worse signage.
