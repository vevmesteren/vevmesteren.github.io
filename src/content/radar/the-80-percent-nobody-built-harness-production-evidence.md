---
title: "The 80% Nobody Built: Production Evidence Shows the Harness Eats the Agent"
description: "Three production deployments confirm the same ratio: the agent is 20% of the work. The harness, context architecture, and governance runtime are where durable advantage compounds."
date: 2026-12-01
domain: harness
tags: [enterprise-harness-radar, ai-agents, harness, context-engineering, governance]
sources:
  - https://ey.com/en_dk/insights/financial-services/how-banks-can-move-ai-agents-into-production
  - https://aws.amazon.com/blogs/machine-learning/how-duco-transforms-financial-data-automation-with-amazon-bedrock-agentcore
  - https://openai.com/index/harness-engineering/
  - https://www.langchain.com/blog/building-governed-agents-a-framework-for-cost-control-and-compliance
  - https://www.forrester.com/blogs/context-engineering-and-contextops-the-missing-foundation-for-scaling-agentic-ai
  - https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ai-agent-standards-initiative-complia/
  - https://osfi-bsif.gc.ca/en/risks/technology-cyber-risk-management/technology-risk-bulletin/generative-agentic-artificial-intelligence-implications-technology-cyber-security-operational
  - https://aiagentinterviews.com/blog/agent-protocol-stack-late-2026-mcp-a2a-acp-ag-ui
draft: false
---

Three production deployments in financial services and software engineering independently confirm the same ratio: building the agent is 20% of the work. The 80% surrounding it, the harness, context architecture, governance runtime, and operating model, is where regulated enterprises build durable advantage or quietly fail.

EY deployed a transaction monitoring agent at a Nordic bank. Investigation rejections fell by two-thirds, quality approval rates rose, and case time was cut by up to half. The decisive factor was not the model. Building the agent itself was "about 20% of the effort." The other 80% was defining what a defensible investigation looks like, encoding analyst expertise, building explainable reasoning anchored to facts, redesigning the investigation process around the agent, and keeping the decision to close with the human investigator.

Duco processes 20 billion transactions monthly for 200-plus financial institutions including 7 of the top 20 global banks. When 300 to 400 tools were exposed per tenant, approximately 200,000 tokens of tool descriptions loaded into context before work began. Response quality degraded as conversations lengthened. The fix was an MCP skills architecture that moved tool descriptions out of static context and into skills loaded on demand, cutting context by 90% from 200,000 to 20,000 tokens. Reconciliation deployments went 10x faster. One global bank cut onboarding costs by 70% and increased straight-through processing by over 20%.

OpenAI built a million-line software product with zero lines of manually-written code. Three engineers drove 1,500 pull requests in five months. The job shifted from writing code to designing environments, specifying intent, and building feedback loops. The repository knowledge base became the system of record, not a monolithic instruction file. Enforcement happened through architecture: strict layer dependencies, custom lints, and structural tests that applied everywhere once encoded.

LangChain positions the LLM gateway as the runtime control plane for enterprise AI, where identity, policy, cost, data residency, and audit trails become enforceable per-call decisions. Forrester formalizes ContextOps as the operational discipline for managing context assets across their full lifecycle, arguing that "the winners will not simply deploy more agents; they will build better context platforms."

The Cloud Security Alliance warns that only 38% of organizations monitor AI traffic end-to-end and only 17% monitor agent-to-agent interactions, making enterprises broadly non-compliant with existing logging requirements. OSFI, Canada's prudential regulator, directed federally regulated financial institutions in July 2026 to "implement AI harnessing alongside human oversight" and endorsed the FSB's 12 Sound Practices for Responsible AI Adoption in October 2026.

The pattern is structural. The agent is the easy part. The harness, context platform, and governance runtime are the hard part, and they are where competitive advantage compounds.
