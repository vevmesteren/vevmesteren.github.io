---
title: "EU Adopts Its Payment Rulebook as Canada Locks In FAPI 2.0 for Open Banking"
description: "European Parliament adopts PSD3/PSR on December 15 and Bank of Canada selects FAPI 2.0 as security profile for consumer-driven banking on December 11, as agent-access vulnerabilities reinforce the perimeter."
date: 2026-12-15
domain: reference-models
tags: [radar, reference-models, open-banking, fapi-2-0, regulation]
sources:
  - https://thepaypers.com/regulations/news/european-parliament-approves-psr-and-psd3-payment-services-rules
  - https://sofiaglobe.com/2026/12/15/european-parliament-approves-new-eu-payment-rules-for-better-protection-against-fraud-hidden-fees/
  - https://www.bankofcanada.ca/2026/12/the-bank-of-canada-has-chosen-fapi-2-0-as-the-security-profile-for-the-consumer-driven-banking-framework/
  - https://www.bankofcanada.ca/regulatory-oversight/consumer-driven-banking/consultation-on-draft-supervisory-guidelines-for-consumer-driven-banking-supervision/
  - https://magellansec.com/blog/mcp-reference-servers-need-patching
  - https://alcybr.com/blog/google-mcp-toolbox-flaw-bypasses-authentication-on-affected-tools
  - https://openfinance.id/regulation
  - https://www.swift.com/insights/news/swift-accepts-community-request-extend-structured-address-migration-iso-20022-payment-messages
draft: false
ai: { tldr: true, askAuthor: true, translate: true, quiz: false, readNext: true }
---

The European Parliament voted on December 15 to adopt the Payment Services Regulation and the third Payment Services Directive, completing the EU's overhaul of payment services rules. The package mandates FAPI 2.0 as the open banking security baseline, shifts fraud liability to payer payment service providers (the PSP refunds first unless it proves gross negligence), and makes online platforms liable under the Digital Services Act for failing to remove fraudulent content. The rules apply 21 months after entry into force, likely late 2028.

Four days earlier, on December 11, the Bank of Canada selected FAPI 2.0 as the security profile for its consumer-driven banking framework. The Bank will work with FDX, the recently designated technical standards body, to integrate FAPI 2.0 into the Canadian technical standard. The Bank's rationale: starting with a high-security standard protects data from day one and avoids a costly migration when the framework moves to Phase 2 (payment initiation). Canada joins the UAE as the second jurisdiction to mandate FAPI 2.0 from inception, putting it ahead of both the United States (CFPB Section 1033 on hold) and the United Kingdom (no published FAPI 2.0 plan).

On December 14, the Bank of Canada opened a second consultation on draft guidelines for complaint-handling procedures and data sharing under the Consumer-Driven Banking Act. The data-sharing guideline requires participating entities to share consumer data at the consumer's direction, in accordance with the FDX technical standard, with defined exceptions. Comments are due by January 31, 2027. Upcoming consultations will cover security safeguards and breach of security safeguards.

The agent-access security perimeter continued to surface vulnerabilities. On December 5, the MCP project patched 32 security advisories in its reference servers, five of them critical. On December 15, a critical authentication bypass in Google's MCP Toolbox (CVSS 9.5) allowed unauthenticated attackers to execute privileged tools. The pattern reinforces why scoped tokens, per-application consent, and centralized identity governance are the architectural response, not optional add-ons.

Australia's Consumer Data Right resumed expansion to non-bank lenders in November, with the Data Standards Body running FAPI 2.0 alignment consultations. The ACCC reported approximately 1.3 million CDR users, up 135 percent year on year, growing from a small base.

SWIFT's promised December update on structured address requirements has not appeared. The deferred Standards Release 2026 package goes live June 12, 2027 for non-payments changes. The structured address requirement remains on a separately managed timeline with no new deadline.
