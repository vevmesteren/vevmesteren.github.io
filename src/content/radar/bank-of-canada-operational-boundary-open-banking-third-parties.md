---
title: "Bank of Canada Defines the Operational Boundary for Open Banking Third Parties"
description: "BoC draft policies define who needs CDB accreditation; RPAA amendments pull digital wallets into supervision; PSD3 clears ECON; MCP open registration deprecated after takeover research."
date: 2026-12-08
domain: reference-models
tags: [reference-models-radar, open-banking, accreditation, psd3, mcp, security]
sources:
  - https://www.bankofcanada.ca/regulatory-oversight/consumer-driven-banking/resources/role-of-accredited-third-party-service-providers-under-the-consumer-driven-banking-act/
  - https://www.bankofcanada.ca/regulatory-oversight/consumer-driven-banking/resources/revocation-under-the-consumer-driven-banking-act/
  - https://www.bankofcanada.ca/2026/12/mobile-wallets-under-the-retail-payment-activities-act/
  - https://www.bankofcanada.ca/2026/12/the-government-of-canada-publishes-orders-in-council-bringing-into-force-amendments-related-to-the-retail-payment-activities-act/
  - https://www.regulationtomorrow.com/2026/12/econ-recommendations-for-second-reading-on-proposed-psd3-and-psr/
  - https://www.fintechweekly.com/magazine/articles/psd3-psr-final-vote-fraud-liability-timeline-2026
  - https://salt.security/press-releases/salt-labs-research-shows-how-ai-integrations-at-three-major-online-services-could-have-allowed-one-click-account-takeovers
  - https://consumerdrivenbanking.ca/weekly-updates/
draft: false
---

On December 3, 2026, the Bank of Canada published three draft supervisory policies that define who needs accreditation under Canada's Consumer-Driven Banking Act. The policies clarify which third-party services require accreditation before performing activities like consent management, consumer authentication, API operation, and data transmission on behalf of participating institutions. The Bank also released suspension and revocation mechanics requiring real-time participant-directory synchronization, with data flows ceasing immediately upon suspension. Separately, amendments to the Retail Payment Activities Act effective December 1 bring digital wallet providers handling tokenized payment instruments under retail payment supervision, with annual assessment fees beginning January 2027.

The European Parliament's ECON committee approved its second-reading recommendations for PSD3 and the Payment Services Regulation on December 1, 2026 (PSR: 45-2, PSD3: 43-2). The plenary vote is scheduled for December 14. The package applies 21 months after entry into force, landing between November 2028 and January 2029. Key changes include a fraud liability shift where the payer's PSP refunds first, and Verification of Payee for all credit transfers after 27 months.

On December 1, Salt Security disclosed that open client registration in Model Context Protocol (MCP) servers could have enabled one-click account takeovers at three major online services. The vulnerability exploited OAuth Dynamic Client Registration combined with permissive redirect validation. The MCP specification has since deprecated open registration in favor of Client ID Metadata Documents.

Canada's accreditation comment window closes December 8. The framework is moving from designation to operational supervision, with the Bank of Canada defining the compliance perimeter around activity rather than entity type.