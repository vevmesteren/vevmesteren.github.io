---
title: "Canada's Open Banking Accreditation Window Closes as Big Six Banks Lock Out AI Agents"
description: "Bank of Canada releases draft accreditation guidelines with a December 8 deadline, Big Six banks coordinate on blocking credential-based agent access, and FDX agent identity standards enter formal development."
date: 2026-12-01
domain: reference-models
tags: [reference-models-radar, open-banking, ai-agents, accreditation, fapi]
sources:
  - https://www.bankofcanada.ca/wp-content/uploads/2026/10/Participating-entity-accreditation-application-requirements-under-the-Consumer-Driven-Banking-Act.pdf
  - https://fasken.com/en/knowledge/2026/11/open-banking-milestone-draft-supervisory-guidelines-for-consumer-driven-banking-released
  - https://era.app/en-CA/articles/rbc-td-bmo-block-ai-agents/
  - https://financialdataexchange.org/front-door-or-side-door/
  - https://financialdataexchange.org/fdx-canada/
  - https://startwithidentity.com/reports/agent-identity-standards-map-2026
  - https://tomcn.uk/news/2026-11-19-fapi-2-0-vs-fapi-1-0-advanced-dpop-mtls-par-guide
  - https://mongodb.com/company/blog/innovation/composable-banking-canonical-payments-foundation-agentic-operations
draft: false
---

Canada's consumer-driven banking framework moved from designation to implementation this week, with two developments that will shape how financial data flows through the banking system for years.

The Bank of Canada released draft accreditation guidelines on November 2 for entities seeking to participate in the consumer-driven banking framework. The guidelines establish three pathways: a standard route for fintechs, a streamlined route for payment service providers registered under the Retail Payment Activities Act, and a streamlined route for federal and provincial financial institutions. Requirements include a Canadian place of business, independent third-party security assessments completed within the past 12 months, professional indemnity and cyber insurance, and integrity assessments for key personnel. The consultation window closes December 8, giving stakeholders one week to shape how the Bank interprets the framework's operational requirements before they are finalized.

Meanwhile, Canada's Big Six banks have coordinated on a defensive posture against AI agents accessing customer accounts. RBC, TD, BMO, CIBC, and Scotiabank all announced restrictions on third-party AI agents using customer credentials to log in, following similar moves by JPMorgan Chase, Citi, Bank of America, and Wells Fargo in the United States. The banks permit read-only access through approved open banking connectors while blocking credential-based agent login. The stance aligns with FDX's "Front Door or Side Door" position paper (November 18), which argues that AI agents should use purpose-built APIs rather than screen-scraping with customer passwords.

FDX, designated as Canada's technical standards body on November 13, is now transitioning its Agentic AI Task Force from exploration to formal standards development. The task force has identified 10 features for agent-aware data access, including agent identity (know-your-agent to know-your-customer mapping), bounded delegation with time and purpose constraints, third-hop data provenance, and finer-grained OAuth scopes. A global standards map published October 30 found that 7 of 11 agent identity problems have published standards, 3 have working-group drafts, and 1 (agent lifecycle registry) has no draft at all.

The security layer underneath all of this is converging on FAPI 2.0. The UAE is already live with the Financial-grade API 2.0 Security Profile. Chile enforces it by July 2027. Australia's Consumer Data Right framework proposes adoption by April 2028. Singapore's Singpass mandates compliance by December 31, 2026. FDX has designated FAPI 2.0 as its approved security profile. The UK Open Banking standard remains on FAPI 1.0 Advanced with no published migration plan.

The three-layer reference model stack is crystallizing: BIAN for business architecture, ISO 20022 for payment messaging, and FDX for consumer data access. A canonical data model serves as the semantic layer between them, giving AI agents the trusted context they need to operate reliably. The banks that build the API-based "front door" for agent access will define how agent-mediated banking works. The banks that only block the "side door" will follow.
