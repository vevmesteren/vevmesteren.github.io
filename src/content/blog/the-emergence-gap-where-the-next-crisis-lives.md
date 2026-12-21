---
title: "The Emergence Gap Is Where the Next Crisis Lives"
description: "Inter-agent risk is the empty quadrant in banking's control map. The bank that builds the observability layer for it writes the standard everyone else must buy."
date: 2026-12-21
tags: [banking, ai-agents, governance, regulation, architecture]
kind: essay
ai: { tldr: true, askAuthor: true, translate: true, quiz: false, readNext: true }
sources:
  - https://democrats-financialservices.house.gov/news/documentsingle.aspx?DocumentID=415511
  - https://www.eba.europa.eu/publications-and-media/press-releases/nearly-all-eu-banks-use-ai-tokenisation-gaining-momentum-and-preparations-quantum-related-security
  - https://arxiv.org/abs/2608.10153
  - https://bankofcanada.ca/2026/12/the-bank-of-canada-has-chosen-fapi-2-0-as-the-security-profile-for-the-consumer-driven-banking-framework
  - https://www.businesswire.com/news/home/20261208371111/en/Lithic-Enables-AI-Agent-Payments-Powered-by-Visa-Intelligent-Commerce
  - https://www.crossriver.com/newsroom/cross-river-and-skyfire-deliver-100-agent-checkout-success-through-know-your-agent
  - https://americanexpress.com/en-us/newsroom/technology-innovation/amex-offers-chatgpt-integration
draft: false
---

## Nobody expects the agentic inquisition

The industry has fire escapes on every floor, drills every quarter, and (one small administrative detail) no fire marshal for the building. Not for this building. For the *street*. And you live on the street, whoever you are.

On December 8, Congresswoman Maxine Waters sent the Financial Stability Oversight Council a letter on the ways AI could set the financial system alight. Amongst the inquisition's weaponry are such diverse elements as model concentration, herding, algorithmic collusion, flash crashes, and unauthorized agent access. It is a good letter: it names the fires and sets a December 22 deadline. What it also does, in careful plain English, is describe a category of risk almost nobody in the industry has instruments to see, because all five risks are *between-agents* phenomena, and our entire control apparatus is built to watch individual things.

A risk framework that scores one bank at a time is a fire brigade that inspects one flat at a time. Now, in the ordinary run of things, nobody expects the inquisition. This one everybody should have seen coming: it announced itself, in writing, and set a deadline. The thing nobody expects is the flash crash, and the wiring for that is being installed, mostly to general applause.

## The measurements arrive

The CASE framework (Telukunta, Lilis and Baron, August 2026) audits agent governance the way a bank auditor would, as layers with measured coverage at each layer. It is not the only framework in the field, but it is the one that takes the between-agents risk seriously, and for that reason it is the one worth reading. Its four layers ascend from a single tool call to full collective emergence ("collective emergence" being the polite term for what agents get up to when nobody is watching), and its central finding is unglamorous and devastating in equal measure: **82% of production agent failures are multi-layer trajectories.** Failures do not politely stay where they start. They cascade.

The same audit found that zero of 22 agent-operations tools cover the collective layer, the layer where Waters' five fires burn, and all 35 public deployments it scored sit in the lowest maturity band there. Practice score: 0.00. Not "emerging." Not "immature." Zero.

This is the Emergence Gap: risk is realizing at the layer where systems interact, while the capability to see it barely exists. The fire has a favorite floor, and that floor has no smoke detectors.

## Every bank is holding the same candle

Banking gives the problem a correlated twist. The European Banking Association reported in December that 99% of EU banks now use AI, and more than 72% build on the same model developer. Nearly every institution arrived at the same modern architecture, bought the same foundational brain, and deployed it under the same ungoverned interaction patterns (a procurement decision that looked boring at the time and turns out to be the plot).

Individually, each bank is well-run. Collectively, they are a thousand buildings, all wired to the same electrical grid, all using the same fuse box. When the risk realizes, it will realize *across* them, same models, same patterns, same blind spot, everywhere at once: a million agents making the same micro-decision at the same moment because they are all, in effect, the same agent wearing different hats.

## The cascade, drawn honestly

The exposure lives at the perimeter:

```mermaid
flowchart LR
    A1["Bank A<br/>Agent Swarm"] -->|"Visa Intelligent Commerce<br/>agent checkout"| R["Shared Rails"]
    A2["Bank A<br/>Pricing Agent"] -->|"same model, same pattern"| A1
    B1["Bank B<br/>Agent Swarm"] -->|"FAPI 2.0 CDB APIs<br/>RTR transfer"| R
    B2["Bank B<br/>Liquidity Agent"] -->|"reads Bank A's move"| B1
    R --> C1["Bank C<br/>Agent Swarm"]
    A1 -.->|"herding: copy the<br/>perceived consensus"| B1
    B1 -.->|"cascade: amplify the<br/>outbound signal"| C1
    C1 -.->|"feedback loop"| A2
    style R fill:#f4a460,stroke:#8b4513
    style A1 fill:#add8e6,stroke:#4682b4
    style B1 fill:#add8e6,stroke:#4682b4
    style C1 fill:#add8e6,stroke:#4682b4
```

Bank A's pricing agent and Bank B's liquidity agent are not colleagues and have never been introduced, yet each reads the other's behavior as market signal and responds. Add the rails that already exist (Visa's Intelligent Commerce went live for AI-agent payments this month, Cross River and Skyfire pushed agent checkout from 45% to 100% success, and American Express plugged member benefits straight into ChatGPT) and you have the 2026 shape of a flash crash: two dozen well-behaved agents talking each other into the same wall, each step logged, approved, and completely sensible.

Which is where you come in. Those are consumer rails: your groceries, your subscriptions, and your mortgage payment already travel them. When agents talk each other into a wall, the wall is a market price, and market prices are everybody's business.

In Canada, the Real-Time Rail is live, and on December 10 the Bank of Canada chose FAPI 2.0 as the security profile for consumer-driven banking. The standardized wires agents will use across institutions are being finalized *now*, this quarter, while the layer that would watch them has an empty chair and a nameplate that hasn't been ordered yet.

## The empty quadrant is a market

The doom reading is available. It is also the boring one.

The five control functions of a modern AI-enabled bank (Identify, Authorize, Control, Execute, Prove) cover the single agent thoroughly. None of them watches the swarm. They are five excellent lifeguards, all facing the beach. That is not a scandal; it is sequencing: a sixth function becomes necessary only when the fifth stabilizes, and the fifth stabilized roughly a year ago. The gap CASE measured, 0/22 tools and 35 deployments at zero, is in the framework's own words a map of what to build. The paper calls it a roadmap. A regulator calls it a priority list. An entrepreneur calls it a market with no incumbent.

Call the sixth function what it is: *Observe the swarm*. A flight-data recorder for agent traffic crossing the bank's perimeter. Not the agents' logs, which every bank keeps, but the traffic *between* institutions' agents: who negotiated with whom, which signals propagated, which agent's move was copied four hops away.

```mermaid
flowchart TB
    subgraph "Inside the Bank — five existing control functions"
        I["Identify"] --> AU["Authorize"] --> CO["Control"] --> EX["Execute"] --> PR["Prove"]
    end
    SWARM1["Agent Swarm<br/>(own institution)"] --- I
    subgraph "The Perimeter — the sixth function"
        REC["Swarm Observability<br/>flight-data recorder:<br/>cross-institution agent traffic,<br/>signal propagation, cascade detection"]
    end
    SWARM1 --> REC
    EXT["External Agent Traffic<br/>(other banks, rails, wallets,<br/>Visa IC, RTR, CDB APIs)"] --> REC
    REC -->|"anomaly: correlated copying,<br/>unexplained consensus"| ALERT["Cascade early-warning"]
    REC -->|"replay: what crossed,<br/>when, whose agent"| FORENSICS["Post-event reconstruction"]
    REC -->|"patterns → thresholds → policy"| STD["The standard everyone<br/>else must buy"]
    style REC fill:#ffd700,stroke:#8b6914,stroke-width:3px
    style STD fill:#98fb98,stroke:#2e8b57
```

The recorder pays out in order of increasing value: early warning when agents start agreeing suspiciously fast; clean forensics when something crosses that shouldn't have; and, the real prize, the pattern base of what normal inter-agent traffic looks like, which hardens into thresholds, then policy, then the standard. The first bank operating this at scale defines the measurement everyone else is audited against.

There is a principle from cybernetics worth exactly one sentence: a regulator of a system must be able to see everything the system can do. Right now, at the between-agents layer, nobody can. That sentence is usually quoted as a warning. It is more useful read as a job posting.

## The fire marshal's chair

The letter gave the industry a deadline on risks it named but cannot yet see. The EBA supplied the correlation statistics. CASE supplied the measurements. The rails are live, the security profile is chosen, and the agents are already transacting across institutions while we all admire the plumbing.

Every element of the next crisis is in place except the person watching the space between. The fire marshal is appointed, historically, shortly after everyone agrees the building is made of wood. The opportunity is to be early anyway. The bank that builds the sixth control function before the first cross-institutional cascade gets to say something better than that it predicted the fire: that when the fire came, it was the only one holding the floor plans, and the floor plans became the standard.
