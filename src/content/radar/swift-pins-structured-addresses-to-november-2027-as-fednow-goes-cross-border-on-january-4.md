---
title: "SWIFT Pins Structured Addresses to November 2027 as FedNow Goes Cross-Border on January 4"
description: "The CBPR+ roadmap sets a November 2027 textual rule for structured addresses, FedNow's cross-border rule goes live January 4, 2027, and Canada's registry sandbox opens mid-January."
date: 2026-12-29
draft: false
kind: radar
domain: reference-models
public: true
tags: [radar, reference-models, iso20022, swift, fednow, canada, open-banking]
sources:
  - https://www.swift.com/swift-resource/252463/download
  - https://www.swift.com/de/node/310530
  - https://clearingpost.com/insights/swift-roadmap-fixes-november-2027-for-the-cbpr-structured-address-requirement/
  - https://www.frbservices.org/news/press-releases/fednow-enables-cross-border-capabilities/
  - https://clearingpost.com/insights/fednow-cross-border-transfers-take-effect-on-january-4-2027-with-enrolment-optio/
  - https://www.bankofcanada.ca/regulatory-oversight/consumer-driven-banking/
  - https://www.bankofcanada.ca/wp-content/uploads/2026/08/CDB-AD-COM-Discussion-Note-July-21-2026.pdf
  - https://financialdataexchange.org/wp-content/uploads/2026/11/FDX_Agentic-AI_synthesis_Nov2026.pdf
---

The payments standards calendar re-anchored this month after a quarter of deferrals and silence. SWIFT's CBPR+ roadmap v2026.12, published December 18, fixes a November 2027 textual rule for structured and hybrid postal addresses, ending the indefinite postponement. Four days earlier the Federal Reserve finalized the rule opening FedNow to cross-border payments, live January 4, 2027 on enhanced ISO 20022 formats. And in Canada, the consumer-driven banking framework gets its first piece of touchable infrastructure when the Digital Registry Sandbox opens to industry testers in mid-January. Three dates, three continents, one direction: integration planning can resume against a real timeline.

## When do SWIFT structured addresses actually become mandatory?

November 2027, as a textual rule in the CBPR+ usage guidelines, with no hard network enforcement. Final 2027 usage guidelines are due February 19, 2027, and full removal details arrive in early 2027. The two-release 2027 plan (June and November) carries more than addresses: the pacs base-message upgrade from 2019 to 2025, mandatory RMA bootstrap for pain.001/002 from October 2027, and the deferred exceptions-and-investigation milestones. The Bank of England folded unstructured-address removal into the same November 2027 RTGS and CHAPS release window, aligning domestic and cross-border milestones.

Canada's domestic rails are already ISO 20022-native, with Lynx fully adopted and the real-time rail launched native in November, so the Canadian exposure is the cross-border CBPR+ leg: correspondent flows, compliance screening, and straight-through processing. The scarce resource is no longer message support; it is structured data quality at origination, and structured addresses are the canonical case.

## What changes when FedNow carries cross-border payments?

From January 4, 2027, US institutions can run the domestic leg of international payments over FedNow, with intermediary banks permitted under the finalized Regulation J amendments. Enhanced ISO 20022 remittance formats are what let that domestic leg connect cleanly to international counterparts, with payroll, treasury, insurance claims and property transfers as the named use cases. For Canadian banks with US operations, the corridor question between Canada's weeks-old real-time rail and FedNow is now live, and richer remittance data is the connective standard.

## What is Canada contributing to the calendar?

The Digital Registry Sandbox opens mid-January, the first testable infrastructure of the consumer-driven banking framework. Every transaction under the framework will check counterparties against this registry, including real-time suspension status, and the sandbox period is when testing is inexpensive. FDX, the designated standards body, has named its workstreams for agent tooling interfaces, API semantics and an agent-safe API profile, while the local Canadian profile of FDX 6.4 remains the last unpublished piece of the technical spec.

```mermaid
timeline
    title The payments calendar re-anchors
    Jan 2027 : Canada registry sandbox opens<br/>FedNow cross-border live Jan 4
    Feb 2027 : Final CBPR+ usage guidelines due Feb 19
    Jun 2027 : SR2027 first release window
    Nov 2027 : Structured-address textual rule<br/>pacs base-message upgrade
```

## FAQ: Should banks schedule structured-address remediation now?

Yes, against the fixed November 2027 textual rule rather than an open-ended promise. Book February 19, 2027 for the final usage guidelines and treat the June and November 2027 release windows as the integration-planning frame. No hard enforcement means data quality depends on each institution, which is exactly why the early movers win the straight-through-processing arithmetic.

A calendar is a boring thing to be grateful for. After a quarter of deferrals, I am grateful anyway. More weekly on the [reference models radar](/radar/reference-models/).
