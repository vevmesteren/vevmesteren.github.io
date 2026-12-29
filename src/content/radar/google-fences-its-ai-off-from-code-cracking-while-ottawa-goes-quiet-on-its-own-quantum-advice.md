---
title: "Google Fences Its AI Off From Code-Cracking While Ottawa Goes Quiet on Its Own Quantum Advice"
description: "Google DeepMind adds cryptanalysis guardrails to Gemini, a fourth HSM clears NIST post-quantum certification, and the federal government won't say whether its departments follow its own roadmap."
date: 2026-12-29
draft: false
kind: radar
domain: architecture
public: true
tags: [radar, post-quantum, cryptography, canada, ai-safety]
sources:
  - https://cyberscoop.com/google-gemini-carbon-neon-cryptography-guardrails-pqc/
  - https://www.ciol.com/generative-ai/google-adds-gemini-safeguards-as-ai-raises-encryption-risks-12960661
  - https://www.theglobeandmail.com/business/technology/article-federal-government-post-quantum-cryptography-ai-encryption/
  - https://investor.marvell.com/news-events/press-releases/detail/1048/marvell-liquidsecurity-2-hardware-security-module-receives-nist-certification-for-post-quantum-cryptography-algorithms
  - https://securityboulevard.com/2026/12/which-companies-support-post-quantum-cryptography-the-2026-tracker/
  - https://www.quantumcrypto.dev/news/2026-12-29-karagiannis-ecc-quantum-cost-audit-sub500k-gaps/
  - https://www.digitaljournal.com/article/ottawa-proposes-up-to-200-million-for-homegrown-quantum-computers/
---

Google DeepMind announced on December 27 that its latest Gemini models will refuse to help break or weaken widely used cryptographic schemes, and will amend its Prohibited Use Policy to bar cryptographic attacks outright. It is the third frontier lab to fence off AI-assisted cryptanalysis this month, after Anthropic and OpenAI disclosed on December 5 that their researchers had found undisclosed weaknesses in current schemes. The threat model that triggered every regulatory letter in December, AI accelerating code-cracking, is now being governed at the source by the three companies that own the frontier models.

## What did Google actually restrict?

The safeguards cover the Gemini Carbon and Neon models and target attempts to undermine hardness assumptions or collapse complexity-class gaps relevant to cryptography. Google attributes the move to recent progress in cryptanalysis and cites schemes "not as secure as previously thought against an attacker using AI or a quantum computer." The strategic read: the marginal risk shifts to open-weight models and state laboratories. And it buys time without changing the harvest-now-decrypt-later calculus, since any historical ciphertext already collected remains exposed to whatever exists later, which is exactly why regulators keep saying accelerate.

## Is the hardware finally ready?

The vendor layer keeps commoditizing. Marvell's LiquidSecurity 2 HSM earned NIST CMVP certification for ML-KEM and ML-DSA on December 22, making four HSM platforms with post-quantum algorithms inside FIPS 140-3 validations (Thales Luna T7, Crypto4A QASM, Kryptus kNET, now Marvell), with Entrust, Securosys and Utimaco validations in process. Hardware security modules were the identified stall point for enterprise migrations; with four certified options, HSM availability is exiting the critical path. What no vendor ships is the institutional part: the cryptographic inventory and the agility to swap algorithms in your own applications.

An honest-cost audit posted December 28 re-costed 20 elliptic-curve attack variants under one consistent surface-code model: single-run secp256k1 attacks need 529,000 to 769,000 physical qubits, and the "21-second fleet" scenario needs 7.3 million. No machine remotely near exists. The urgency is regulatory- and AI-driven, not hardware-driven, which paradoxically makes the regulators more credible, not less.

## Why is Ottawa's silence the Canadian signal?

The Globe and Mail reported December 23 that it asked the Treasury Board and 32 federal departments whether they had developed post-quantum plans per the Cyber Centre's June 2025 roadmap, and whether they were accelerating after the December warnings. The government would not say. No federal department claims a dated plan. The same month, ministers announced up to $200 million under Phase 2 of the Canadian Quantum Champions Program for fault-tolerant quantum computing. Capability spending ahead of migration transparency: Canada is buying future offense while declining to discuss its own defense. The same week, Canada's bank regulator told institutions to immediately accelerate and the Bank of Canada wrote payment providers expecting cryptographic agility. The asymmetry is the story.

```mermaid
flowchart TD
    A[Frontier labs fence off<br/>AI cryptanalysis] --> B[Residual risk moves to<br/>open-weight and state labs]
    C[Regulators: accelerate now] --> D[Canada: letters to industry,<br/>silence on own estate]
    B --> E[HNDL exposure remains:<br/>harvested ciphertext waits]
    D --> E
```

## FAQ: Does the frontier-lab self-restriction make post-quantum migration less urgent?

No. Guardrails on three labs narrow one attack channel; they do nothing about already-harvested ciphertext, open-weight models, or the withheld findings Anthropic and OpenAI disclosed but have not published. Regulators are pricing the undisclosed overhang, which is why the accelerate-now letters stand while the public attack record stays empty.

The architecture of the argument is tidy: the labs locked the front door, Ottawa locked its own diary, and the money flows to the party trick. More weekly on the [architecture radar](/radar/architecture/).
