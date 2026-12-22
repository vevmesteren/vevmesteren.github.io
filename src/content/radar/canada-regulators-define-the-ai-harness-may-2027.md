---
title: "Canada's Regulators Define the AI Harness, and the Clock Starts May 2027"
description: "OSC exam findings, OSFI's agentic AI bulletin and the E-23 deadline, plus Big Six agentic disclosures, give Canadian banks a dated governance floor."
date: 2026-12-22
domain: harness
tags: [harness-radar, agentic-ai, ai-governance, regulation, canada]
sources:
  - https://www.legal500.com/intelligence/canada/corporate-commercial-law/ai-under-examination-insights-from-osc-staff-notice-33-763-on-registrants-use-of-artificial-intelligence
  - https://www.fruggr.io/en/osfi-agentic-ai-bulletin/
  - https://www.cybersecuritydatabase.org/en/documents/ca-osfi-technology-risk-bulletin-generative-agentic-ai-2026/
  - https://www.investmentexecutive.com/news/industry/big-five-banks-leaning-into-ai-while-reporting-higher-q4-profits/
  - https://futurumgroup.com/insights/perplexitys-risc-inspired-harness-targets-enterprise-agentic-orchestration/
  - https://dealroom.co/news/talk-KIvriU0LRIA-from-harness-to-multi-agent-swarms-factory-cto-eno-reyes-on-launching-wo/
  - https://environics.ca/insights/articles/part-2-ai-agents-open-banking-and-canadians-trust-ottawa-lays-news-rails/
  - https://aws.amazon.com/blogs/machine-learning/harness-engineering-in-practice-moving-deep-insight-from-development-to-production
draft: false
---

Canadian banking's agentic AI conversation moved past "whether" this month and landed on "how fast, under whose signature." Three things happened at once: the Ontario Securities Commission published its first examination of AI use at registered firms, OSFI's technology risk bulletin on generative and agentic AI gained a concrete reading, and Canada's largest banks used their Q4 earnings calls to disclose agentic deployments tied to efficiency targets.

The OSC's Staff Notice 33-763 reported that half of surveyed firms use AI systems, while many lack written AI policies, formal disclosure practices, and adequate vendor oversight. Staff expect documented purpose and scope for every AI use case, governance and approval trails, and data standards. Applied to agents, "purpose and scope" means a bank must be able to say what each agent is for, who approved it, and who owns it. Half the industry using AI without writing down why is the finding, and it is not a comfortable one.

OSFI's July 2026 bulletin defines the unit it supervises: the AI harness, a collection of software components, controls, guardrails, connectors, policies, and governance mechanisms placed around a model or agent. Its sound practices read like a spec sheet: unique non-human identities per agent, least-privilege access, short-lived credentials, tool allow-lists, logged and recertified agent activity, and approval checkpoints before high-impact actions. And the deadline math matters: Guideline E-23, which covers AI and machine learning explicitly, takes effect May 1, 2027 and requires every model and agent to have an owner, a risk rating, a review, and monitoring.

Meanwhile the banks themselves went public. RBC will roll out agentic personal advisors for personal banking clients. BMO said agentic AI credit card servicing is cutting call times. TD is scaling AI across credit journeys, from application submission through document review to decisioning. All positioned AI as the route to operating leverage, which is bank for "this one has a budget."

The rest of the industry kept building the layer those rules describe. AWS published an open-source production harness engineering series. Factory launched Workstreams for orchestrating swarms of agents, and its CTO named the gap that matters: enterprise permissions were designed for human identities. The AI control plane emerged as the governance category answering the question every supervisor will ask: which of your agents can do what, and who approved it.

For Canadian banks, the sequence is set: internal agents now, governed per OSFI's checklist, with May 2027 as the date the harness stops being optional. Worth noting for everyone else: "which of your agents can do what, and who approved it" is about to become a standard supervisory question, and most permission systems in production today would struggle to answer it for humans, let alone software.
