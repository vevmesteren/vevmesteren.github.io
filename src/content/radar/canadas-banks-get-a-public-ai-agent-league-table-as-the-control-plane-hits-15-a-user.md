---
title: "Canada's Banks Get a Public AI Agent League Table as the Control Plane Hits $15 a User"
description: "MINERVA's bank-by-bank comparison makes Canadian agents legible, Microsoft's Agent 365 prices the governance layer at $15 per user, and agent identity standards pass a 32-implementation interop."
date: 2026-12-29
draft: false
kind: radar
domain: harness
public: true
tags: [radar, harness, agentic, governance, canada, microsoft]
sources:
  - https://www.fintech.ca/2026/12/28/year-ai-agents-learned-move-money/
  - https://minerva.studio/answers/canadian-banks-ai-agents
  - https://minerva.studio/answers/canadian-banks-ai-annual-reports
  - https://www.microsoft.com/en-us/microsoft-agent-365
  - https://www.capgemini.com/wp-content/uploads/2026/08/Agentic-Governance-One-Pager-2026_Final.pdf
  - https://www.theasianbanker.com/updates-and-articles/standard-chartered-positions-ai-factory-and-sc-gpt-as-enterprise-reuse-engines
  - https://openid.net/securing-ai-agents-mcp-interoperability-results-at-gartner/
  - https://apievangelist.com/2026/12/22/agent-identity-in-the-wild-the-scoreboard/
---

For the first time there is a public league table for AI agents at Canada's Big Six, and separately a shelf price for the machinery that governs them: MINERVA Studio published a bank-by-bank comparison on December 23 built from the banks' own disclosures, and Microsoft's Agent 365 reached general availability as a priced product at $15 per user with a unified registry that covers non-Microsoft agents too. The bank agent market has moved from slideware to a scoreboard, and the governance layer that everyone said they would build later now has a vendor quote attached.

## What does the Canadian bank-by-bank agent map actually show?

The comparison table makes each bank's posture inspectable. RBC's Aiden lets capital markets staff build their own agents, with AidenBanker preparing meeting prep and pitchbooks since May 2026. TD runs an agent that pre-adjudicates mortgages and says agents now support every new mortgage application at scale, the only bank to claim that. CIBC is piloting CAI 2.0, an agentic workspace that gathers research and prepares reports during client meetings. BMO's AI Agent Assist prepares card-dispute requests, and Scotiabank runs agents in payment operations.

The companion analysis of the banks' annual reports adds the awkward half: agents appear mostly as a named risk in the disclosures, while RBC's chief executive says he starts his day with custom-built agents. The pattern across every bank is intent-first-by-necessity: agents deploy where a human reviewer stays in the loop, and customer-facing surfaces keep simple chat assistants. Proliferation is real, but it is proliferating behind each bank's own intent boundary.

Fintech.ca's year-end review consolidates the rest of the Canadian picture: Visa ran live cards and real merchants through its Agentic Ready program with BMO, CIBC, RBC, Scotiabank and TD during 2026, and in October RBC confirmed it would block third-party AI agents from authenticated online banking, with TD, BMO and CIBC restrictions following.

## How much does governing an agent fleet cost now?

Agent 365's general availability puts a number on the question banks kept deferring. At $15 per user it offers a unified registry of Microsoft and non-Microsoft agents covering ownership, permissions, activity, and relationship and dependency maps, with flags for ownerless or risky agents, lifecycle governance with controlled onboarding and audit trails, and integration with Entra ID, Purview, Defender and Sentinel. Capgemini wraps it as the HR department for the digital workforce: every agent registered, owned, permissioned and monitored.

Standard Chartered published the build-your-own version of the same operating model on December 29: a centralized AI Factory launched in July 2025 with reusable components, a global AI inventory that tracks approval status as a working tool rather than a compliance artifact, an AI safety team, and SC GPT rolled out to 80,000 employees. Thirty-plus generative AI applications are in production there. The buy-versus-build question at the governance layer is now concrete: a priced SKU on one side, a reference operating model on the other.

```mermaid
flowchart LR
    A[Agent fleet<br/>human and non-Microsoft] --> B[Unified registry<br/>ownership and permissions]
    B --> C[Lifecycle governance<br/>onboarding and audit trails]
    C --> D[Flags: ownerless or<br/>risky agents]
    D --> E[HR department for the<br/>digital workforce]
```

## Did the agent identity standards clear their first test?

Yes, and with a public scoreboard. Thirty-two implementations interoperated at a Gartner-hosted OpenID Foundation event, with participants from Anthropic, AWS, Okta, OpenAI and SailPoint, and 16 passed all three flows. An independent census of providers advertising draft agent-identity specs counts 3,945 advertising CIMD and 142 advertising ID-JAG. A second interop round is open for registration until January 11, with results due in London on March 8 and 9. The standards are drafts, but the interoperability question has an answer you can check, which is more than most standards achieve at this age.

## FAQ: Can outsiders now compare Canadian banks on AI agents?

Yes. The MINERVA tables are built from the banks' own releases and annual reports, so value-stream coverage, human-in-loop posture and risk disclosure are now publicly comparable dimensions of Canadian bank strategy. A bank's agent portfolio no longer lives entirely in investor-day theatre.

The uncomfortable summary: 2026 was the year Canadian agents learned to move money, and the year the rest of us learned to read the league table. More on the [enterprise harness radar](/radar/harness/).
