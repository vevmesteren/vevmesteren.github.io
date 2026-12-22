---
title: "TD and RBC Put Dollar Figures on AI as Agent Governance Moves Into the Gateway"
description: "Canada's banks attach hard numbers to AI value, Nubank opens an agentic banking team in Toronto, and policy-as-code lands in the API gateway. The agent layer is converging on infrastructure everyone already runs."
date: 2026-12-22
kind: radar
domain: architecture
public: true
tags: [architecture-radar, agentic-ai, api-governance, platform-engineering, canada]
sources:
  - https://www.theasianbanker.com/updates-and-articles/central-banks-press-for-post-quantum-cryptography-as-ai-cyber-risks-mount
  - https://minerva.studio/answers/canadian-banks-ai-agents
  - https://hiredaemon.com/jobs/engineering/nubank/senior-staff-software-engineer-agentic-banking-382462
  - https://konghq.com/blog/product-releases/policies-in-konnect
  - https://langfuse.com/changelog/2026-12-21-ai-gateway-mcp-gateway
  - https://www.okta.com/en-nl/blog/industry-insights/control-ai-agent-access-delegated-identity/
  - https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/
  - https://www.finextra.com/newsarticle/48902/inside-oaknorth-a-conversation-with-chief-product-and-technology-officer-tom-harris
---

Canadian banks stopped talking about AI as a vibe this month and started talking about it in dollars. TD reported C$334 million of AI-generated value in fiscal 2026, beating its own target by two-thirds. RBC reported C$330 million the same day, held a C$700 million to C$1 billion target for fiscal 2027, and mentioned in passing that its AI coding tools have produced 87 million lines of code, a number that will haunt anyone who has ever reviewed a pull request.

The disclosures are no longer the story by themselves. Bank-by-bank tracking now shows every Big Six institution running production agents: TD pre-adjudicates mortgages, RBC's capital markets staff build agents on the Aiden platform, CIBC pilots an agentic workspace, BMO automates card-dispute preparation, Scotiabank runs agents in payment operations. The pattern across all of it is convergence on shared internal agent platforms with governance built in, rather than scattered team-level experiments. Even National Australia Bank is rolling out its platform, Ruby, across roughly fifty delivery squads. Whatever your bank's posture on agents, the peer group has stopped debating and started publishing.

The interesting move of the week came from outside the incumbents. Nubank posted a senior staff engineering role in Toronto, of all places, to build agentic banking: what third-party agents can see, what they can do, how well they do it, with per-agent risk scoring, positioned explicitly as "an alternative to the app." That reframes agent access from a security problem into a channel strategy. The same gateway that safely exposes capabilities to outside agents is the product that reaches customers who never open the app at all. A Brazilian disruptor is building the agent-facing surface of banking on Canadian soil before Canadian banks publish theirs.

Meanwhile the governance layer is being commoditized from below. Kong shipped a policy engine built on Cedar that unifies AI access control, tool-call restrictions, budgets, token limits, and spend rules in one declarative layer enforced at the API gateway. Azure's AI Gateway went generally available the same month. Langfuse added MCP-gateway governance with per-team tool policies and call tracing. The bespoke agent control plane, last year's hot startup category, is being absorbed into infrastructure that most enterprises already run. If you were about to fund a custom one, a procurement conversation is now cheaper than a build.

Identity is converging too, and on a familiar family: Cross App Access, the OAuth-based delegation protocol adopted by MCP, is accumulating implementations, and it is the same hardened-OAuth toolkit as the FAPI 2.0 profile that the Bank of Canada chose for consumer-driven banking on December 10. One IAM modernization, two use cases: open banking traffic outside and agent delegation inside. Banks that design the consent and audit model once get the second capability almost free, and almost free is not a phrase architecture budgets hear often.

Further down the stack, Kubernetes 1.38 made dynamic resource allocation stable and moved gang scheduling, the all-pods-or-nothing primitive multi-agent orchestration needs, into beta. And a peer-reviewed study out this month measured what everyone suspected: decomposing a monolith into microservices added no p99 latency by itself, but the Istio sidecars added 37 to 41 percent, and the mesh, not the architecture, was the dominant overhead vector. The resilient option also turned out to be the measurable one: blast radius fell to roughly a third under decomposition. Evidence for sidecar-less meshes and quantified resilience arguments in one paper, which makes it a good month for anyone who has ever lost a mesh debate on vibes.

The through-line for the enterprise: the agent era is assembling itself from standards and infrastructure that already exist, gateways, OAuth, Kubernetes, the catalog. The institutions aligning their existing investments with those rails will spend the difference on the one thing none of the vendors sell: the delegation chain from a named human to a named agent acting on a named customer's account.
