---
title: "Composable Core Banking Benchmarks at 16,385 TPS as Agent Gateways Get Reference Builds"
description: "Temenos and Microsoft put production numbers on progressive core modernization at 50 million customers, WEX publishes a shared MCP gateway build, and post-quantum runbooks arrive."
date: 2026-12-29
draft: false
kind: radar
domain: architecture
public: true
tags: [radar, architecture, core-banking, mcp, agents, post-quantum]
sources:
  - https://www.temenos.com/press_release/temenos-and-microsoft-demonstrate-performance-at-scale-for-composable-banking-modernization/
  - https://www.temenos.com/wp-content/uploads/2026/10/Performance-Benchmark-Report-2026_V03.pdf
  - https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/
  - https://apis.io/2026/12/18/island-governs-every-agent-tool-call-and-publishes-no-api-an-agent-can-call/
  - https://www.ietf.org/archive/id/draft-ayoub-agis-agent-identity-system-01.txt
  - https://www.osfi-bsif.gc.ca/en/guidance/guidance-library/osfi-expects-institutions-accelerate-post-quantum-cryptography-pqc-migration
  - https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF
  - https://arxiv.org/html/2612.35590
---

The "replace the core or wrap the core" debate just acquired a benchmarked middle option: Temenos and Microsoft demonstrated a composable banking architecture sustaining 16,385 transactions per second at 50 million customer scale on Azure, with AI copilot workloads (252 TPS) running inside the same transaction mix. The December 15 release makes the incremental, product-by-product migration path a measured claim rather than a vendor's personality trait. Meanwhile the agent gateway pattern consolidated into documented reference builds, and post-quantum migration moved from directive to runbook.

## How fast is composable core banking now, and at what scale?

The benchmark ran composable deposits (2,109 TPS), a payments hub, and lending capabilities beside the integrated core on Azure AKS and Container Apps. The thesis is product-by-product migration rather than big-bang replacement: composability lets products move at different speeds while a common core keeps coherence. Raiffeisen RBI is cited as a design partner exploring the incremental path. For any bank weighing a multi-year core program, the question shifts from "when do we replace" to "which products migrate first, and what contract terms make a composable exit path credible."

## What does a production agent gateway look like?

WEX published the most complete reference architecture for a shared MCP gateway: OAuth discovery at the edge, Cedar policy evaluation, per-caller scoped credentials issued from an identity service, and targets spanning FastMCP, OpenAPI and private services. The design rule that matters: agents never hold long-lived secrets, and every call is attributed and policy-bound. Island added the sharpest axiom of the week, "the agent gets results, never secrets," with credentials vaulted and injected only on the upstream call. Langfuse added MCP governance to its AI gateway the same month. Three consecutive weeks of convergence means the gateway is no longer an emerging pattern; it is the default answer to how agents reach tools. The open choice that remains is the policy engine, Cedar versus OPA versus vendor-native, and that is a lock-in decision to make deliberately.

On identity, an IETF draft (AgIS) proposes a DNS-backed verification profile for agent identity, while the documented gap remains verifying a peer's delegated authority as opposed to its identity. Every draft fills a different slice; the durable core is the OAuth-family token exchange.

```mermaid
flowchart LR
    A[Agent] --> B[Shared MCP gateway<br/>OAuth discovery]
    B --> C[Policy engine<br/>Cedar or OPA]
    C --> D[Credential vault<br/>scoped per caller]
    D --> E[Target: FastMCP, OpenAPI,<br/>private services]
    E --> F[Results return to agent<br/>secrets never do]
```

## What is the post-quantum runbook this month?

The migration conversation moved from "when" to "how, in what order." The NSA's immediate-actions advisory sets the sequence: visibility first, hybrid TLS 1.3 at public endpoints second, replace P-256 certificate chains, and contain what cannot yet be remediated. Red Hat published accelerated migration guidance for its platforms. OSFI's December letter telling federally regulated institutions to immediately accelerate remains the Canadian clock behind all of it, with progress assessed through ongoing supervision.

The honest warning of the week: an arXiv testbed for post-quantum readiness tools found assessment scanners disagree with ground truth in measurable ways on hybrid and pure-ML-KEM configurations. Inventory results need spot verification, not just scanner output. I covered the supervisory cascade itself, including Korea's first binding filing requirement, in [a companion piece](/radar/post-quantum-deadlines-turn-into-supervisory-filings/).

## FAQ: Is incremental core modernization now safer than big-bang replacement?

The evidence says yes. A vendor-benchmarked composable path at 50 million customer scale, with AI workloads in the transaction mix, gives architecture teams a measured middle option: migrate products at different speeds, keep a common core, and write contract terms that keep the exit path credible.

The pattern underneath all three beats is the same: the architecture questions of 2026 closed the year with numbers attached. More weekly on the [architecture radar](/radar/architecture/).
