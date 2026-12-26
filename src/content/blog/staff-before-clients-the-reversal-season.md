---
title: "Staff Before Clients: The Reversal Season"
description: "CBA un-fired 45 people and Klarna pulled engineers into support. The augmentation ledger says prove agents with staff before clients."
date: 2026-12-26
tags: [banking, ai-agents, strategy, employees, automation]
kind: essay
sources:
  - https://www.techshotsapp.com/artificial-intelligence/botched-bots-australias-top-bank-and-ford-reverse-ai-redundancies-
  - https://economictimes.indiatimes.com/magazines/panache/fintech-firms-ai-plan-backfires-as-attempt-to-automation-leaves-engineers-stuck-with-handling-customer-support-calls/printarticle/123702978.cms
  - https://www.customerexperiencedive.com/news/ai-chatbots-consistently-fall-short-complex-tasks/801858/
  - https://hangar75.com/news-insights/savings-in-ai-card-servicing-sit-in-calls-agent-hands-over
  - https://www.rbc.com/investor-relations/_assets-custom/pdf/2026q4strategicupdate.pdf
  - https://www.reuters.com/business/world-at-work/santander-reduces-proposed-job-cuts-tech-unit-below-2000-union-says-2026-12-15/
  - https://www.mckinsey.com/~/media/mckinsey/industries/financial%20services/our%20insights/global%20banking%20annual%20review%202026%20part%202/global-banking-annual-review-2026-the-ai-disruption-dividend.pdf
draft: false
---

## The savings everyone is chasing

Start with the number that spoiled everyone's December: McKinsey's banking annual review models banks running twenty to thirty AI agents per employee and cutting total costs 20 to 25 percent, and then concludes that competition will hand most of it to customers, shrinking profit pools 9 to 10 percent. The savings are real, but temporary for whoever captures them first, and the window is short. I argued in [my essay on the inattention dividend](/blog/the-inattention-dividend-ends/) that the same arithmetic reprices deposits; here it reprices something more delicate. When everyone is automating, the question is not who cuts costs. It is who cuts *what*.

December supplied the answer twice, in public, with apologies attached.

## The reversal season

Commonwealth Bank of Australia, a dominant incumbent not famous for public self-criticism, rescinded 45 AI-driven call-centre layoffs and offered the staff their jobs back, apologizing for what it called an error, after the replacement voice bot left a surge of customer calls unmanaged. Ford had set the precedent; CBA proved banks are not exempt.

The same week, Klarna, the original "AI did the work of 700 agents" case study, was back in the press redeploying engineers and marketers into customer support because the chatbot could not hold the complaint load. Its CEO's verdict from earlier in the year still stands: cost "ended up lowering quality."

Bain's NPS Prism study of US banks explains the mechanism without needing a whistleblower. On simple tasks, digital channels score 49 to 72, comfortably beating the humans' 44 to 54. On complex issues, digital collapses to 31 while humans run 44 to 63. The bots are better than us at the easy things and dramatically worse at the hard ones, and loyalty is decided almost exclusively at the hard ones. Anyone who has tried to get a chatbot to understand a slightly unusual problem has run this study personally, at home, in the evening, in a rising voice.

## Why this matters if you are not a banker

The person on the other end of the phone is the product. When a bank deletes them to hit a cost target, the savings are not passed to you as lower fees; they are booked as efficiency, and you inherit the queue. The CBA reversal is the first time a major bank has put a public price on getting this wrong: severance, rehiring, churn, and an apology, all four at once, which is a lot of accounting for one voice bot.

```mermaid
flowchart LR
    C["Cost target<br/>delete the human"] --> B["Bot takes<br/>the complex channel"]
    B -->|"bots score 31 vs humans 44-63<br/>on complex issues (Bain NPS Prism)"| F["Containment fails<br/>calls surge, queue grows"]
    F --> R["Reversal<br/>severance + rehiring<br/>+ churn + apology"]
    R -.->|"the saving never happened"| C
    style C fill:#f4a460,stroke:#8b4513
    style F fill:#ffb6c1,stroke:#8b4513
    style R fill:#ffdab9,stroke:#8b4513
```

## The augmentation ledger

The banks getting it right are spending the same technology on the humans instead of instead of the humans. BMO published the first precise number: agentic AI in card servicing cut average call handle time by 25 percent, not by deleting bankers but by making each one faster where the cost actually lives, at the moment the case lands. Bankers now handle 13 percent more calls per day; about 40 percent of eligible refund requests auto-process the same day. RBC's OneRBC program went further: 87 million lines of AI-generated code, 1.2 million hours liberated, advisors on AI tools showing 10 to 20 percent productivity gains, and an all-bank efficiency ratio down 130 basis points to 53.6 percent, numbers [we published when the deck dropped](/radar/td-and-rbc-put-dollar-figures-on-ai-as-agent-governance-moves-into-the-gateway/).

Santander shows the other face of the same coin: model-serving costs collapsed from about €5 to about €0.03 per interaction on its own architecture, a 99 percent unit-cost fall, while 1,730 people at its Spanish technology unit lost their jobs. The technology is not the question. Both banks bought the same machines. What differs is where the displaced work went: in one case into the human's workflow, in the other out of the building.

The quiet warning sits inside RBC's own deck: it plans "agentic personal advisers" for clients next. That is automating advice, the highest-relationship channel, exactly the ground where CBA and Klarna just paid retail price for being wrong. The [trust question for external agents](/blog/blocked-by-default-then-what/) applies inside the bank too, just with a different door.

## Prove it with staff first

Here is the staging argument, and it is the essay's load-bearing claim: a bank that has not made its own staff demonstrably faster has no business putting an agent in front of a client. Preparation is not commitment. RBC's advisors gaining 10 to 20 percent is preparation; the moment a bank lets an agent act on a client's account, everything becomes commitment, with a liability profile and a headline risk.

What "prove it with staff first" actually requires is unglamorous: shared case state, so the human sees exactly what the agent did; deterministic tools for the routine work, so the agent cannot improvise; and escalation to humans that is instant and unapologetic, like a junior colleague who knows its limits. BMO's 25 percent came from exactly that shape. CBA's voice bot had none of it, and 45 people had to be un-fired to make the point.

```mermaid
flowchart TB
    subgraph "Preparation - inside the staff workflow"
        P1["Shared case state<br/>human sees what the agent did"] --> P2["Deterministic tools<br/>routine work, no improvisation"] --> P3["Instant escalation<br/>the agent knows its limits"]
    end
    subgraph "Commitment - agent acts on a client"
        C1["Agent in the client channel"] --> C2["Every action carries<br/>liability + headline risk"]
    end
    P3 -->|"only when the staff numbers<br/>have been published"| C1
    style P3 fill:#98fb98,stroke:#2e8b57
    style C2 fill:#ffb6c1,stroke:#8b4513
```

## The question that decides 2027

So here is the reader question, and I mean it as a test instrument rather than a rhetorical flourish: would you let a bank's agent act on your account if a named human at the bank signed for its work? If the answer is no, ask what would have to be true for it to become yes. My bet is the answer looks like the preparation column above, plus a signature, and the banks that can produce both will spend 2027 converting staff augmentation numbers into client-facing trust. The ones that cannot will keep publishing efficiency ratios and hoping nobody asks what happened to the queue.

The reversal season taught the industry one lesson in public: the automation that works removes the routine work around the human, not the human. The banks that skip that step are not early movers. They are CBA in October.
