---
title: "Canada Pins a Security Profile, the Mesh Ships a Control Plane"
description: "Bank of Canada chooses FAPI 2.0 for consumer-driven banking, OSFI amends its third-party risk rule, and the service mesh ships native agent governance."
date: 2026-12-15
domain: architecture
tags: [architecture-radar, open-banking, fapi, ai-agents, service-mesh]
sources:
  - https://bankofcanada.ca/2026/12/the-bank-of-canada-has-chosen-fapi-2-0-as-the-security-profile-for-the-consumer-driven-banking-framework
  - https://financialdataexchange.org/fdx-canada
  - https://www.osfi-bsif.gc.ca/en/news/backgrounder-targeted-amendment-guideline-b-10-consumer-driven-banking
  - https://ncfacanada.org/regulatory-intelligence-canada-open-banking-rules/
  - https://developer.hashicorp.com/consul/docs/agentic-mesh
  - https://platformengineering.org/blog/why-platform-teams-are-building-agentic-engineering-platforms-now
  - https://cloud.google.com/blog/products/networking/govern-ai-agents-for-gke-with-agent-gateway
  - https://agentgatewaycompare.com/census/
draft: false
---

Canada's consumer-driven banking framework has its security architecture. The Bank of Canada chose FAPI 2.0 as the security profile for the framework on December 10, 2026, directing FDX, the designated technical standards body, to incorporate it into the Canadian API standard. FAPI 2.0 hardens OAuth 2.0 and OpenID Connect for financial-grade API access with pushed authorization requests, DPoP-bound tokens, and a formally verified attacker model. The security profile is no longer a design decision. It is a regulatory specification with a named standard.

One week earlier, OSFI amended Guideline B-10, its third-party risk management rule, to align with the framework. Institutions should rely on federal accreditation of participating entities rather than duplicating risk assessments. The amendment takes effect immediately, but institutions remain responsible for residual operational risks: data integrity and cybersecurity.

The service mesh layer is catching up. HashiCorp shipped Consul Agentic Runtime Fabric in beta, extending service mesh governance to AI agents. The MCP sidecar governs tool discovery and invocation: catalog visibility does not grant permission, per-tool policy applies on every call, and cycle detection finds unproductive agent loops. The AI Inference Gateway governs model access with provider failover. External credential injection keeps provider secrets at the egress point. The mesh that governs microservice traffic now governs agent traffic with the same identity, policy, and observability model.

Google shipped Agent Gateway on GKE with SPIFFE-based agent identity, per-tool authorization, and Model Armor prompt scanning. The Agent Gateway Feature Census tracks 18 products across the space: every product documents audit logs, 17 of 18 document policy on tool calls, but only 4 of 18 are open source and only 4 document shared context across agents.

PlatformEngineering.org published the Agentic Engineering Platform concept, extending the internal developer platform with governed path specifications and an agent infrastructure layer. A survey of 350 practitioners found that 25 percent run agents on borrowed human credentials and only 8 percent report a transformative return on AI-assisted shipping.

The pattern is consolidating: one identity, one registry, one policy engine, one enforcement point. The architecture serves the regulator, the agent, and the developer from the same investment.
