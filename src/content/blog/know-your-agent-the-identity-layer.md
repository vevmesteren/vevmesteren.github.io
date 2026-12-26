
---
title: "Know Your Agent: The Identity Layer Forming Under Bank AI Access"
description: "KYA is becoming the KYC of the agentic era: who vouches for an AI agent, what scope it gets, and how the first registries and protocols are settling it."
date: 2026-12-28
tags: [reference, banking, ai-agents, identity, agentic]
kind: essay
sources:
  - https://www.mas.gov.sg/news/media-releases/2026/mas-partners-industry-to-develop-safeguards-for-ai-agents-in-finance
  - https://www.fca.org.uk/publications/good-and-poor-practice/personal-ai-agents
  - https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai
  - https://www.chinafintech.com/2026/12/23/unionpay-agentic-payment-open-cooperation-kya/
  - https://www.visa.com/en-ua/newsroom/agentic-ready-program-to-acceptance-ecosystem
draft: false
---

## What is Know-Your-Agent (KYA), and why do banks suddenly need it?

Know-Your-Agent is the emerging practice of verifying who an AI agent is, who it acts for, and what it is allowed to do, before it touches money. Singapore's central bank gave the name its regulatory debut at the Singapore FinTech Festival with the MAS Know-Your-Agent protocol, designed to verify agent identities and mandates in banking transactions. It is the same shape as Know-Your-Customer: before the relationship, prove the counterparty.

The reason it arrived now: agents started asking. Personal assistants began handling payments and comparison shopping at scale, and every bank that received an agent at its door had to answer the same three questions with no existing machinery: is this agent who it claims to be, is its mandate real, and who pays when it errs. KYA is the collective name for the machinery being built to answer those questions before the agent is let in, rather than after something goes missing.

## Who is building KYA, and where are the live implementations?

Three implementations define the current design space, and they disagree productively:

**The central-bank protocol.** Singapore's MAS KYA protocol sets the top-down model: a proposed regulatory identity standard for agents in banking transactions, with verification of agent identity and mandate, positioned as the first of its kind in a major financial hub.

**The card-network registry.** UnionPay went the institutional route in December 2026: a Know-Your-Agent registry inside an open cooperation framework, agents identified and accountable before they transact. Visa's Agentic Ready program, now 140+ participants including the acceptance ecosystem, performs the same function from the network side: recognized, authenticated, processed.

**The bank-run permission layer.** The FCA's guidance for personal AI agents requires firms that let agents in to verify identity and authority, define permitted scope, and handle complaints when agents misbehave, with agents routed through secure regulated channels rather than customer credentials. Nubank's customer-facing template (agents may read accounts and prepare Pix payments, with daily caps, per-payment in-app review, full logs, instant revocation) is this doctrine shipped as a product.

```mermaid
flowchart TB
    subgraph anchors ["Three KYA trust anchors (who vouches for the agent)"]
        R["The registry<br/>UnionPay KYA registry,<br/>Mastercard credential directory"]
        W["The network<br/>Visa Agentic Ready<br/>authenticated tokens"]
        P["The bank's own consent layer<br/>Nubank template: caps,<br/>per-payment review, kill switch"]
    end
    AG["AI agent<br/>identity + mandate"] --> R
    AG --> W
    AG --> P
    R -->|"issues a credential"| TX["Banking transaction<br/>scope: what, up to how much,<br/>until when, revocable by whom"]
    W -->|"authenticates the token"| TX
    P -->|"defines permitted scope"| TX
    style AG fill:#1e3a5f,color:#fff
    style TX fill:#b45309,color:#fff
```

## How does KYA compare to KYC?

Same skeleton, different joints:

- **KYC verifies a person. KYA verifies a delegate.** The subject is an acting agent with a mandate, so scope is a first-class field: what the agent may do, up to how much, until when, revocable by whom.
- **Identity is delegated, not self-asserted.** A KYC subject presents a document; a KYA subject presents a token whose authority comes from a registry, a network directory, or a bank's own consent system. Trust is anchored one level up.
- **Lifecycles are short.** A customer is verified once a decade. An agent's mandate should be revocable in seconds and re-scoped per relationship, which is why the registry designs (UnionPay, Mastercard's credential directory) put revocation at the center.

## FAQ: Know-Your-Agent

**Is KYA a legal requirement yet?**
Not universally. Singapore's protocol is the first regulatory-grade standard; the FCA requires identity and authority verification in practice through its personal-agents guidance; elsewhere KYA is becoming table stakes commercially before it becomes law. Treat it as KYC in 2001: arriving through practice ahead of statute.

**Who vouches for an agent under KYA?**
One of three anchors: a registry (UnionPay's KYA registry, Mastercard's credential directory), a network's authentication (Visa Agentic Ready tokens), or the bank's own consent layer (the Nubank template). The unresolved question is cross-recognition, whether a KYA credential issued by one anchor is honored by the others, the single-issuer passport problem KYC took decades to solve.

**Does KYA exist because agents are dangerous?**
It exists because agents are delegates. Dangerous is optional; delegation is inherent. An assistant shopping for groceries on your mandate needs scope, caps, logs and a kill switch for the same reason a bank teller does, and KYA is the name for the paperwork that makes that true.

## Where this goes next

Watch three seams: whether liability clauses (banks pricing agent errors onto customers) survive contact with KYA registries, since an authenticated, scoped agent undermines the your-agent-your-fault argument; whether cross-anchor recognition emerges the way card networks interoperated; and whether the regulated-route doctrine (agents through secure channels, never customer credentials) hardens into a global norm the way KYC did after it stopped being optional. The banks that treat KYA as a product feature rather than a compliance chore will be the ones holding the registry keys when the traffic arrives.
