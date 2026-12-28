---
title: "Five US Banks Put Agent Liability in Writing, With January Effective Dates"
description: "Truist and Capital One join JPMorgan, Citi and Wells Fargo in rewriting account terms so customers carry losses from AI-agent activity, effective January 14 and 23, 2027."
date: 2026-12-28
draft: false
kind: radar
domain: banking
public: true
tags: [radar, banking, ai-agents, liability, terms-of-service]
sources:
  - https://www.pbs.org/newshour/economy/ai-can-help-manage-your-finances-banks-have-concerns
  - https://www.newser.com/story/402208/before-you-let-ai-access-your-accounts-heed-bank-warnings.html
  - https://www.bankingnewsai.com/agentic-banking/agent-access/any-third-party-agent.md
  - https://ceobrief.io/bank-ai-agent-terms-compared/
  - https://noerong.com/news/banks-ai-agent-passwords-bbva-hsbc-us-banks
  - https://www.bankingnewsai.com/issues/2026-12-23/bbva-wells-fargo-hsbc-set-terms-third
  - https://reuters.com/legal/transactional/us-banks-face-pushback-efforts-shift-liability-ai-agents-consumers-2026-12-07/
---

Five of the largest US banks now carry contract language making customers responsible for losses arising from their own AI agents. Truist added a dedicated "Customer AI Agents" section to its service agreement effective January 14, 2027, and Capital One's clause, effective January 23, 2027, makes customers responsible for what their agentic AI does "even if they do not follow instructions." JPMorgan, Citi and Wells Fargo updated their terms in recent weeks along the same lines, and Schwab went the other way entirely and blocked third-party agents outright. The industry has found its first coherent answer to "who pays when the agent goes wrong," and the answer is: you do, in writing, with a two-quarter lead time.

I have been tracking who blocks agents and who lets them in on the [banking radar](/radar/banking/), and what changed this month is not the posture but the paperwork. Blocking was a policy you could reverse quietly. A liability clause printed in a deposit agreement is a product decision with a January date on it.

## What did the banks actually change in their terms?

The pattern is now procedural rather than bespoke. Wells Fargo tells customers who share credentials with agents that they act at their own risk. Citi cautions against outside agents and treats leaked credentials as authorized access, which is a polite way of saying the fraud department will not be riding to the rescue. Chase prohibits external agents from using login credentials but leaves approved-API data access open, a distinction that matters more than it sounds. Bank of America took the gentler route and published guidance telling agent users to reset their credentials. Then Truist and Capital One turned guidance into contract.

## Which banks block, which restrict, and which enable?

The posture ladder is settling into something you could print on a beermat. Block, at the top: Schwab, HSBC and the Canadian Big Six. Block-with-terms in the middle: JPMorgan, Citi, Wells, Truist, Capital One, Bank of America. Read-only and partial enablement at the bottom, where Nubank lets named assistants prepare Pix payments inside its app and Estonia's LHV does the same for SEPA.

```mermaid
flowchart TD
    A[Customer wants to use an AI agent] --> B{{Bank posture}}
    B -->|Block| C[Agent locked out entirely: Schwab, HSBC, Big Six]
    B -->|Block with terms| D[Agent tolerated but losses shift to customer: JPM, Citi, Wells, Truist, Capital One]
    B -->|Read only| E[Agent sees data, moves nothing]
    B -->|Partial enablement| F[Agent prepares payment, human approves in bank app: Nubank, LHV]
    D --> G[Risk transferred, not resolved]
    F --> H[Verification and consent built into the product]
```

The tell is in the ladder's middle rung. Transferring risk to the customer is cheap, fast and legally tidy. Resolving it, by verifying who the agent is and scoping what it may do, is none of those things. Banks are choosing the clause because the clause is due in January and the architecture is not.

## Will the liability shift survive contact with regulators?

Not without a fight. Reuters reported on December 7 that California is examining the liability-shifting wave under its consumer-protection authority, and the obvious collision is with Regulation E, the US rule governing unauthorized electronic transfers. If an agent acting within its instructions drains an account, "authorized" is doing a lot of load-bearing work in these new clauses, and a regulator will eventually have to decide how much. The two-quarter lead time before the effective dates is presumably when that argument happens.

## Can my bank make me liable for what my AI agent does?

In the United States, yes, if you gave the agent access and the terms say so. The five banks above now do exactly that, with effective dates in January 2027. The practical reading for anyone running an assistant over their finances is blunt: the agent acts, you sign, and the bank has already decided whose money is at risk. Which is, when you think about it, the oldest product feature in banking, wearing a new hat.

