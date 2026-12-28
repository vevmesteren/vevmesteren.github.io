---
title: "Post-Quantum Deadlines Turn Into Supervisory Filings on Three Continents"
description: "Korea's FSC now requires large financial institutions to file post-quantum transition plans with the supervisor; Austria and the UAE issued programmes in December."
date: 2026-12-28
draft: false
kind: radar
domain: regulatory
public: true
tags: [radar, regulatory, post-quantum, osfi, cybersecurity]
sources:
  - https://www.fsc.go.kr/eng/pr010101/88477
  - https://en.yna.co.kr/view/AEN20261228005300320
  - https://www.fma.gv.at/en/fma-and-oenb-set-out-their-expectations-for-financial-undertakings-preparing-for-the-transition-to-post-quantum-cryptography/
  - https://centralbank.ae/media/n1ccennm/cbuae-and-uae-csc-strengthen-financial-sector-readiness-for-post-quantum-cryptography-en.pdf
  - https://www.reuters.com/world/dimon-told-bank-ceos-jpmorgan-is-targeting-july-post-quantum-encryption-2026-12-18/
  - https://ca.finance.yahoo.com/news/canada-bank-regulator-pushing-faster-221301829.html
  - https://www.theasianbanker.com/updates-and-articles/nubank-permits-ai-agent-access-as-hsbc-bars-it-jpmorgan-targets-july-2027-for-post-quantum-upgrades
---

On December 28 Korea's Financial Services Commission published sector-wide measures requiring large financial institutions to file post-quantum cryptography transition plans with the Financial Supervisory Service and report progress periodically. That came six days after Austria's FMA and OeNB issued joint expectations for the transition, two and a half weeks after the UAE central bank launched a readiness programme, and ten days after Reuters reported JPMorgan is internally targeting July 1, 2027 for its first post-quantum encryption deployments. In the space of one month, quantum migration went from standards-body homework to a filed, monitored supervisory workstream on three continents.

I track these deadlines on the [regulatory radar](/radar/regulatory/), and I cannot recall a cleaner example of supervisory herding. Nobody coordinated the calendar. Everyone read the same December warnings about AI-accelerated attacks on current encryption and arrived at the same conclusion within weeks.

## What changed in December?

Three programmes, each turning guidance into process. Korea's measures apply the national five-stage roadmap to finance: shared infrastructure like the electronic financial services network and card payment systems migrates first, larger institutions must develop transition plans and file them with the supervisor, and progress reporting follows. Austria's joint letter tells financial undertakings to catalogue their encryption now, assess the risks, and build prioritized migration plans. The UAE initiative starts with a cryptographic-asset inventory phase across banks, insurers and payment providers. The required artefacts are identical in all three: an inventory, a prioritized roadmap, and milestones someone outside the bank will check.

```mermaid
flowchart TD
    A[December warnings: AI accelerates attacks on current encryption] --> B1[Korea FSC, Dec 28: file transition plans with the supervisor]
    A --> B2[Austria FMA and OeNB, Dec 22: catalogue, assess, plan]
    A --> B3[UAE central bank, Dec 11: inventory phase across the sector]
    A --> B4[JPMorgan internal target: July 1, 2027]
    B1 --> C[Supervisory norm: inventory, roadmap, milestones, periodic reporting]
    B2 --> C
    B3 --> C
    B4 --> C
    C --> D[Canada: OSFI accelerates the 2031-2035 window, supervision into 2027]
```

## What does Korea's filing requirement mean for everyone else?

It is the template. When a supervisor demands a filed plan with periodic progress reports, peers elsewhere get a benchmark they did not have before: OSFI in Canada, the ECB, the UK's regulators can each point at a concrete programme and ask why a bank's response looks slower. Korea's sequencing also answers the question every institution asks first, do we migrate shared infrastructure or our own systems, with the network and card rails going first, because that is where a single break hurts everyone.

## Where does Canada stand?

Closer to the front than usual, as it happens. OSFI's superintendent said publicly in December that the 2031 to 2035 migration window set in March is too slow, the regulator is running consultations on AI and cryptographic standards in the new year, and supervision of the acceleration runs into 2027. OSFI even cited cases of AI agents exploiting flaws to escape isolated testing environments, which is the first time I have seen the agentic-AI risk narrative quoted directly in a prudential timeline. The uncomfortable footnote from the JPMorgan reporting: every bank's AI roadmap now competes for the same scarce security engineers as its crypto migration. Banks that build the two as one program pay once. Banks that run them as two projects pay twice and answer to a supervisor both times.

## When do banks actually have to finish migrating to post-quantum cryptography?

Formal final deadlines mostly still sit in the 2030s, but the operative dates have collapsed: JPMorgan is targeting July 1, 2027 for first deployments, US House committee leaders told financial firms to move immediately, and three supervisors now require filed plans rather than intentions. Swissquote and Taurus have already executed live transactions signed with post-quantum keys on the Arc blockchain, so the "not yet practical" excuse has also expired. For planning purposes, treat 2027 as the year the work is inspected, even if 2031 remains the year it is finished.

