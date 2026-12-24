---
title: "The Inattention Dividend Ends"
description: "When every balance is instantly comparable, who still earns lazy money? Agent-mediated comparison reprices deposit funding before accounts move."
date: 2026-12-24
tags: [banking, ai-agents, deposits, strategy, canada]
kind: essay
sources:
  - https://www.bain.com/insights/future-of-banking-strategy-for-the-ai-era/
  - https://www.mckinsey.com/~/media/mckinsey/industries/financial%20services/our%20insights/global%20banking%20annual%20review%202026%20part%202/global-banking-annual-review-2026-the-ai-disruption-dividend.pdf
  - https://nu.com/us/en/blog/news/nu-holdings-investor-day-december-8-2026
  - https://www.payments.ca/new-source-strength-canadas-economy-canadas-real-time-rail-now-live
  - https://www.bankofcanada.ca/wp-content/uploads/2026/12/Data-sharing-under-the-Consumer-driven-Banking-Act.pdf
draft: false
---

## A business model built on nobody looking

For most of modern banking history, banks have run a quiet second business model on top of the visible one. Call it the inattention dividend: fees on dormant balances, back-book mortgage rates that quietly renew above the market, FX margins nobody checks, revolving card debt that pays for the lounge music. None of it was dishonest, exactly. It was all published somewhere, usually in a PDF designed by an intern with a grudge. It simply relied on a bet that customers would not look.

That bet has been a good one for a long time. The entire structure depended on one humble property of human beings: comparing financial products is boring enough that most people would rather renew at the old rate than spend an evening reading rate sheets.

The bet is about to stop being a good one, because the reader of rate sheets has stopped being a person.

## The inquisition of the fee schedule

Bain put a name on it this month, in *Future of Banking: Strategy for the AI Era*: "revenue that depends on customer inattention" is the profit pool most exposed to agentic AI. The list is uncomfortably specific. Fees, back-book pricing, dormant balances, revolving card debt. What protected all of it was comparison friction. An agent does not experience comparison friction. An agent compares every balance to every alternative balance every night, and it never gets tired, and it never gets sentimental about the branch where it opened its first account, because it does not have one.

Bain's second conclusion is less quotable but more expensive: the efficiency gains from AI "may accrue to customers, not shareholders." Everyone deploys similar models, so efficiency stops being an edge and starts being the floor. McKinsey's Global Banking Annual Review ran the same arithmetic and arrived at a number nobody will enjoy presenting to a board: model twenty to thirty AI agents per employee, cut total bank costs 20 to 25 percent, and then watch competition hand most of it to customers, shrinking industry profit pools by 9 to 10 percent. The savings are real. The savings are just not yours.

The same arithmetic reaches the layer where banks [contest who governs the agent channel](/radar/hsbc-blocks-ai-agents-jpmorgan-builds-the-governance-layer-is-contested/): if agents do the comparison, the bank that blocks them is not defending the dividend, it is only delaying the invoice.

## The floor, with receipts

If you want to see what the floor looks like, look at Nubank. At its first Investor Day this month it [put the number on the table](/radar/the-neobank-cost-gap-gets-a-number-and-the-rulebooks-get-dates/): roughly one US dollar per customer per month to serve 143 million customers, at a 19.3 percent efficiency ratio. Large Canadian banks closed their most recent quarters in the low-to-mid fifties on the same measure, and US majors around 58 to 60. The point is not that Nubank is coming for anyone's market share. The point is that cost parity now exists, publicly, with receipts. Scale alone no longer protects margins, and any bank whose strategy is "we are large, therefore fine" is running a strategy that expired this quarter.

## Why this matters if you are not a banker

That dormant account fee is your money. That renewed-at-the-old-rate mortgage is your money. The dividend part of the inattention dividend is paid by the people not paying attention, and the people not paying attention are, statistically, everyone at least some of the time.

```mermaid
flowchart LR
    C["Customer<br/>checks balances once a quarter<br/>renews at the old rate"] -->|"comparison friction"| B["Back-book rates,<br/>dormant fees, FX margins<br/>the inattention dividend"]
    A["AI Agent<br/>checks every night,<br/>never gets tired"] -->|"comparison friction: removed"| S["Switching,<br/>repricing, negotiation"]
    S -->|"reprices"| B
    B -.->|"dividend evaporates"| P["Profit pools shrink 9-10%<br/>(McKinsey)"]
    style B fill:#f4a460,stroke:#8b4513
    style A fill:#add8e6,stroke:#4682b4
    style P fill:#ffb6c1,stroke:#8b4513
```

When comparison becomes automatic, the money flows back to whoever was being overcharged. It is one of the rare pieces of financial automation that is unambiguously good for the person with the smallest balance in the room.

## Canada hands engineering a stopwatch

Canada is the interesting place to watch this, because the window is opening with unusual precision. The Real-Time Rail is live, moving payments around the clock over ISO 20022 rails instead of in overnight batches. The draft data-sharing guidelines for consumer-driven banking landed the same month, and they read like an engineering document with teeth: a bank's data-sharing API must answer at least 95 percent of requests inside 1,500 milliseconds, stay up 99.5 percent of the time, and be no slower than the bank's own app. When a regulator specifies a stopwatch and an uptime target, it is not describing a pilot project. It is describing a floor. Comments close January 31. The stopwatch joins a security profile already chosen, and I have written elsewhere about [what FAPI 2.0 means for the wires agents will use](/blog/the-emergence-gap-where-the-next-crisis-lives/).

The stopwatch matters because it removes the last technical excuse. An agent switching your deposits does not need the bank's enthusiasm, only its compliance.

## The asset agents cannot commoditize

So what replaces the dividend? Bain's answer is positional: hard to displace in the markets you choose, rather than large everywhere. My own read is more human than that. The durable asset in an agent-mediated market is relationship memory: the bank that knows your objective before the agent asks.

```mermaid
flowchart TB
    subgraph "The old model - inattention"
        F["Fees, back-book pricing,<br/>dormant balances"] -->|"protected by<br/>comparison friction"| OLD["Margin from<br/>nobody looking"]
    end
    subgraph "The new model - governed intent"
        M["Relationship memory:<br/>saving for a renovation,<br/>not optimizing a yield curve"] -->|"agent acts on<br/>stated objective"| I["Instruction wins:<br/>'find the best home for this money'"]
        I -->|"audit trail:<br/>who authorized what, when"| T["Trust that survives<br/>automation"]
    end
    OLD -.->|"comparison friction removed<br/>by agents"| NEW["Dividend ends"]
    NEW --> M
    style OLD fill:#f4a460,stroke:#8b4513
    style T fill:#98fb98,stroke:#2e8b57
    style M fill:#add8e6,stroke:#4682b4
```

The comparison engine can only optimize what you spell out, and nobody spells out their life. The bank that knows you are saving for a renovation, not chasing a yield curve, wins the instruction against a pure comparison engine every single time.

The banks that spent decades quietly earning the inattention dividend will now have to earn attention instead. On the evidence of this month's reports, some of them have not started drafting what that even means. The agents are not waiting.
