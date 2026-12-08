---
title: "The Regulator Set the Deadline. The Compute Arrived. The Gateway Is Open Source."
description: "CDB accreditation comments close Dec 8; sovereign AI compute materializes in Canada; agentgateway lands at the Linux Foundation; data contracts hit v3.2."
date: 2026-12-08
domain: architecture
tags: [architecture-radar, open-banking, sovereign-ai, agent-gateway, data-contracts]
sources:
  - https://www.dlapiper.com/en/insights/publications/2026/12/consumer-driven-banking-bank-of-canada-seeks-feedback-on-draft-accreditation-guidelines
  - https://consumerdrivenbanking.ca/weekly-updates/
  - https://budget.canada.ca/2026/report-rapport/chap5-en.html
  - https://www.canada.ca/en/innovation-science-economic-development/news/2026/11/government-of-canada-boosts-the-ai-compute-access-fund-with-700-million-expansion.html
  - https://www.bce.ca/news-and-media/newsroom?article=bell-ai-fabric-to-expand-nation-building-project-in-saskatchewan-with-up-to-900-mw-of-additional-pow
  - https://developer.microsoft.com/blog/introducing-the-agent-experience-ax-practitioner-playbook
  - https://agentgateway.dev/
  - https://bitol-io.github.io/open-data-contract-standard/v3.1.0/
draft: false
---

The Bank of Canada's draft accreditation guidelines for consumer-driven banking close for comment on December 8, 2026. The guidelines define what the framework demands of participating entities and third-party providers: independent security assessments, technical standard compliance, consent management, authentication, and audit trail infrastructure. On December 3, the Bank published additional policies specifying that any provider operating APIs transmitting consumer data requires accreditation, with real-time suspension verification requirements. The architecture the regulator wants, governed APIs with scoped tokens and immutable audit trails, is the same architecture AI agents need to operate safely inside a bank perimeter.

The supply side for sovereign AI compute in Canada is also materializing. Budget 2026, tabled November 5, pledges 500 MW of sovereign AI compute capacity through backstops and offtake agreements. On November 26, the AI Compute Access Fund expanded to C$1 billion, paying up to 80 percent of eligible compute costs from sovereign Canadian providers. Bell AI Fabric targets 1.2 GW across Saskatchewan and British Columbia. TELUS's Rimouski Sovereign AI Factory, Canada's fastest supercomputer, is fully sold out. For regulated financial institutions, domestic GPU capacity is becoming a real third option between hyperscaler and self-build, making OSFI B-10 substitution requirements exercisable rather than theoretical.

On the platform side, the agent governance layer gained an open-source implementation. agentgateway, hosted by the Linux Foundation's Agentic AI Foundation, provides a Rust data plane that routes MCP and A2A traffic with policy enforcement and audit logging. It joins the CNCF's Envoy AI Gateway as a vendor-neutral option for the tool gateway pattern. Data contracts reached version 3.2 in September 2026, adding a context block with machine-readable instructions and constraints for AI agents. Microsoft released the Agent Experience Practitioner Playbook, turning agent-readiness into a measurable discipline.

The pieces are assembling. The regulator set the deadline. The compute arrived. The gateway is open source. The same architecture investment serves all three.