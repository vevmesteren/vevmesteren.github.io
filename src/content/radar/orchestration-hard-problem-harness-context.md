---
title: 'Orchestration Becomes the Hard Problem as Harness Specs and Context Layers Mature'
description: 'IBM names the orchestration gap, OECD delivers the first empirical governance data, and the harness specification formalizes 12 mandatory controls mapped to every major AI standard.'
date: 2026-12-15
domain: harness
tags: [radar, harness, orchestration, ai-agents, governance]
sources:
  - https://siliconangle.com/2026/12/03/agent-orchestration-ibm-ties-ai-costs-workloads-agents-awsreinvent
  - https://drdavidreed.com/papers/agentic-harness-specification
  - https://oecd.ai/en/wonk/governing-agentic-ai-early-findings-from-the-haip-2.0-reporting-framework
  - https://www.infoq.com/presentations/linkedin-context-engineering
  - https://lenovopress.lenovo.com/lp2551-enterprise-context-layer-for-ai-agents
  - https://www.weforum.org/stories/artificial-intelligence/how-do-we-regulate-payments-when-its-ai-agents-spending-the-money
  - https://www.mastercard.com/global/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html
  - https://www.bbva.com/en/innovation/bbva-completes-its-first-ai-agent-initiated-transaction-together-with-visa
draft: false
---

IBM named the bottleneck at AWS re:Invent on December 3: "creation is outpacing orchestration." Employees build AI agents faster than IT teams can track, govern, or coordinate them. The cost, security, and accountability pressures converge on one question: who controls the agents once they reach production? Telia's production deployment on Bedrock AgentCore shows the pattern: start with one agent, add an orchestrator only when a second agent needs different data or access rights. Multi-agent systems use approximately 15x the tokens of a chat. Google Research found that splitting work across agents helps when parts are independent and hurts when steps depend on each other. Gartner predicts more than 40% of agentic AI projects will be cancelled by end of 2027.

The OECD provided the first empirical governance data on December 1. Of 31 reporting organisations in the HAIP 2.0 framework, 26 build or deploy AI agents. 77% have specific risk identification practices. But only 31% assess risk at the system level, and only 9 of 26 assess multi-agent interaction risks. Multi-agent governance is explicitly described as "still emerging." None describe agents operating with unrestricted autonomy. The gap between individual-agent controls and multi-agent orchestration is where strategic misalignment hides.

The harness layer responded with a formal specification. The Enterprise Agentic AI Harness Specification prescribes 12 mandatory controls: deny-ask-allow permissions, session preflight, pre-tool guards, unattended-run limits, claim auditors, immutable ledgers, observability, versioned skills, one-way distribution, trace correlation, OS-level isolation, and spend governance. Five lifecycle gates run from intent classification to continuous monitoring. Every control maps to NIST AI RMF, ISO/IEC 42001, the EU AI Act, OWASP, and MITRE ATLAS, with reference implementations across Claude Code, OpenAI, Google, Microsoft, and Databricks.

The context layer proved production-viable. LinkedIn's CAPT system serves 8,000 daily users through an MCP-based organizational context layer with 600+ playbooks encoding procedural memory. The system reports a 20% productivity boost with zero loss of reliability. A meta-tools architecture keeps context small even with thousands of tools. Lenovo formalized the pattern as an Enterprise Context Layer: a governed mediation layer that gives agents minimum authorized, task-relevant context with provenance, freshness, and policy enforcement.

The World Economic Forum extended financial trust from identity-based to intent-authority-context-based. Financial institutions must understand whether agent-initiated actions reflect genuine instructions, sit within permitted authority, and can be explained after the event. BBVA completed the first AI agent-initiated transaction with Visa using real card credentials and Strong Customer Authentication. Mastercard expanded Agent Pay with a probability score for AI-initiated transactions and a shared intelligence layer.

The pattern across all signals: the market has moved from building agents to building the orchestration, harness, and context infrastructure that makes agents coherent at scale. The organisations that close the multi-agent governance gap first build durable advantage.
