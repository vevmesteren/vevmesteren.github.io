---
title: "Australia Writes FAPI 2.0 Into Its Data Standards and Swaps the Human-Presence Header"
description: "Australia's Decision #210 makes it the first full national FAPI 2.0 implementation, replacing the customer IP header with an explicit end-user-present flag that Canada will have to consider."
date: 2026-12-29
draft: false
kind: radar
domain: reference-models
public: true
tags: [radar, fapi, open-banking, australia, cdb, canada, consent]
sources:
  - https://consumerdatastandardsaustralia.github.io/standards-staging/includes/releasenotes/releasenotes.1.37.0.html
  - https://github.com/ConsumerDataStandardsAustralia/standards/issues/210
  - https://openid.net/both-parts-of-fapi-1-0-published-as-iso-iec-international-standards/
  - https://www.iso.org/standard/92541.html
  - https://arxiv.org/html/2612.31188
  - https://krishnakky.com/blog/open-banking-ai-agents-uk-obl-interim-guidance-agent-headers-consent-liability-spring-boot
  - https://docs.developer.singpass.gov.sg/docs/more-information/documentation-changelog
---

Australia just became the first country to write FAPI 2.0 into a national data standard. The Consumer Data Right's standards release v1.37.0, incorporating Decision #210, replaces every FAPI 1.0 normative reference with FAPI 2.0, removes the deprecated hybrid flow entirely, and quietly makes a design choice every open-banking regime now has to face: the `x-fapi-customer-ip-address` header is gone, replaced by a boolean `x-fapi-end-user-present` flag across every banking, energy and data-holder endpoint. The UK kept the IP-address header as its presence signal. Two FAPI 2.0 regimes, two conventions, and Canada's standards body will have to pick.

## Why does a boolean presence flag matter for agents?

A yes-or-no "is a human present" signal composes cleanly with agent traffic. An IP address pretends to prove more than it does and breaks the moment an AI agent, a VPN, or a shared household is involved. Australia's choice means a data holder can ask, on every regulated API call, whether the end user is present, and answer the question an agent era actually asks: who is driving right now. The UK's Open Banking Limited interim guidance from December 18 retains the IP header for now while adding two agent headers of its own. When the Canadian profile is drafted inside the FDX framework, this fork is on its desk.

## Is FAPI becoming an ISO standard too?

Yes. The OpenID Foundation announced December 27 that both parts of FAPI 1.0 are published as ISO/IEC 25791-1 and 25791-2, explicitly so governments and procurement teams can cite FAPI in policy documents. FAPI 2.0's Security Profile and Attacker Model completed Draft International Standard balloting as ISO/IEC DIS 26083-1 and 26083-2. The Bank of Canada chose FAPI 2.0 on December 11 as the security profile for consumer-driven banking; its progression to an ISO catalogue number hardens that choice, because the profile Canadian banks build against will be citable in procurement instruments and accreditation evidence. Singapore, meanwhile, force-migrates its national identity platform to FAPI 2.0 on December 31, automatically migrating apps that have shown compliant traffic for the past seven days.

## What is new in agent consent design?

Two implementable patterns surfaced this month. First, the sub-consent grant: an agent's authorization hangs underneath the customer's open banking consent as a separate, narrower, independently revocable record that can only ever subtract from the parent consent. Second, a research proposal for a consent gateway with graded disclosure levels, full records down to category totals, where consent names data categories, purposes, period and one disclosure level, and over-scope requests return an approval-required result instead of data. Both reconcile purpose-limited consent with the unpredictability of agents without per-request human approval, which is the exact tension Canada's consent consultation will inherit.

```mermaid
sequenceDiagram
    participant C as Customer
    participant A as AI agent
    participant G as Consent gateway
    participant B as Bank API
    C->>G: Parent consent (scope, period)
    A->>G: Request data category
    G->>G: Match to disclosure level
    alt Within consent level
        G->>B: Fetch, agent gets results
    else Over scope
        G->>A: Approval required, no data
    end
```

## FAQ: Has any country fully implemented FAPI 2.0 before?

Australia, as of standards release v1.37.0 this month. Singapore force-migrates December 31, the UK assumes it in draft guidance, and Canada selected it December 11 for consumer-driven banking. The remaining question is not whether but which options and header conventions each national profile mandates.

The lesson travels well: standards converge, then the interesting fights move one layer down, into a single boolean header and who gets to set it. More weekly on the [reference models radar](/radar/reference-models/).
