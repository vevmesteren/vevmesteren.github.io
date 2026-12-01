---
title: "Agentic Commerce Infrastructure Takes Shape Outside Banking"
description: "Visa, AWS, and TrueLayer are building AI agent payment rails without waiting for banks. Moneris joins as Canadian participant. The control layer is where banks can still define their role."
date: 2026-11-30
domain: fintech
tags: [fintech-radar, fintech, ai-agents, payments, agentic-commerce]
sources:
  - https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-agentic-ready-expansion.html
  - https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-payments-agentic-e-commerce/
  - https://openbankingexpo.com/news/papa-johns-and-truelayer-partner-with-lloyds-to-complete-uks-first-agentic-pay-by-bank-payment
  - https://www.cnbc.com/2026/11/18/jpmorgan-hyundai-card-ai-agents-payments.html
  - https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/11/20261102-4/
  - https://paymentexpert.com/2026/11/12/ai-agents-approve-payments-deutsche/
  - https://openbankingexpo.com/news/salt-edge-and-neumetria-partner-to-give-financial-ai-agents-and-lenders-a-current-cross-bank-view-of-each-customer
  - https://www.fintechfutures.com/venture-capital-funding/model-ml-250m-series-b-funding-round-1-5bn-valuation
draft: false
---

Visa, AWS, and TrueLayer each shipped pieces of the payment infrastructure for AI agent-initiated commerce in late November 2026. None of the initiatives are bank-led. The architecture across all three follows the same pattern: an AI agent proposes a transaction, a control layer enforces limits and authorization, and payment rails execute.

Visa expanded its Agentic Ready program from card issuers to the acceptance ecosystem on November 17, bringing in 140-plus merchants, payment processors, and acquirers. Moneris, Canada's largest payment acquirer, is participating, testing how agent-initiated transactions can be processed for Canadian merchants. The program covers agent identity, tokenized payments, authentication, and fraud controls. B2B participants include Billtrust and HighRadius, testing agents that handle invoicing and corporate payments.

AWS introduced AgentCore payments on November 29 as part of Amazon Bedrock AgentCore. Developers can now add checkout to shopping agents connected to Stripe, PayPal, and Amazon Pay, letting buyers complete purchases without leaving the conversation. Every charge requires buyer approval of the exact items and total, with a signed record the agent cannot alter. Card details never reach the agent.

In the UK, TrueLayer and Lloyds Banking Group completed the first agentic Pay by Bank transaction on November 27 through the FCA's Supercharged Sandbox. An AI agent helped a customer order from Papa John's and paid directly from a linked bank account using Lloyds' variable recurring payment APIs. The customer sets a spending limit with their bank that the agent cannot exceed, and authorization happens inside the banking app.

JPMorgan and Hyundai Card completed a proof-of-concept where AI agents executed simulated foreign exchange transactions on JPMorgan's Kinexys blockchain platform, targeting agent-to-agent testing in 2027. The Hong Kong Monetary Authority launched Project SAGE, a regulatory framework for agentic finance covering agent identity, interoperability standards, and legal governance.

The infrastructure for AI agents to initiate payments is being built now, and it is being built by payment networks, hyperscalers, and fintech infrastructure providers rather than banks. The control layer that governs agent autonomy, spending limits, and transaction authorization is the piece where banks can still define their role. The window is narrowing as non-bank platforms establish the standards first.
