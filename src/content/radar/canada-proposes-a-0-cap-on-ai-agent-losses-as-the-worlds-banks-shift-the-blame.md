---
title: "Canada Proposes a $0 Cap on AI Agent Losses as the World's Banks Shift the Blame"
description: "A federal Bank Act amendment would cap consumer liability at zero for unauthorized-access transactions while BBVA, HSBC and Schwab shift agent risk and insurers announce cover nobody can buy."
date: 2026-12-29
draft: false
kind: radar
domain: banking
public: true
tags: [radar, agent-liability, canada, insurance, banking]
sources:
  - https://www.fasken.com/en/knowledge/2026/12/banking-regulatory-2026-year-in-review-and-2027-outlook
  - https://aiweekly.co/alerts/bbva-bars-customers-from-sharing-passwords-with-ai-agents
  - https://www.thestreet.com/personal-finance/schwab-jpmorgan-citi-ai-agents
  - https://insideaipolicy.com/ai-daily-news/banking-group-issues-principles-ai-agents-and-customer-accounts
  - https://natlawreview.com/article/insurance-when-ai-agents-are-the-decision-makers
  - https://agentinsured.eu/policies/
  - https://www.fca.org.uk/news/press-releases/fca-urges-consumers-stay-control-ai-agents-invest-their-behalf/printable/print
  - https://www.suerf.org/wp-content/uploads/2026/12/SUERF-Policy-Brief-1635_Castelao-Lopez-Lagoa-Varela.pdf
---

Canada is proposing to cap consumer liability at $0 for transactions that result from unauthorized access to a bank account, absent gross negligence, by amending the Bank Act. Reported in Fasken's December 16 year-in-review, the amendment would make the American-style "you authorized the agent, you own the loss" clause legally dead on arrival in Canada and pin the residual on banks by statute rather than by contract. It arrives in the same month BBVA rewrites its retail contract to bar password-sharing with AI agents effective February 24, HSBC prohibits third-party agents outright, and Schwab blocks them from its platforms. Half the world is shifting blame; Canada is proposing to delete it.

## What would the $0 cap change?

Everything downstream of the loss. In the United States, banks including JPMorgan and Citi have updated terms to make customers liable for agent actions, including actions exceeding the authority the customer granted. If Canada's amendment passes, those clauses are unenforceable for unauthorized-access losses, and the residual becomes a defined, priced, transferable asset sitting on banks by statute. That converts agent-error risk from a contract dispute into an insurable object from day one, which is precisely what the insurance market says it wants and has not yet shipped.

## Who pays when an agent goes wrong, then?

The allocation stack is stabilizing layer by layer. The Bank Policy Institute published the first US bank-industry principles on December 9: banks acknowledge responsibility for safeguarding customer funds and data, while AI providers should face liability for what their agents do. Legal analysis points out a vendor's errors-and-omissions policy presumably does not exclude losses caused by AI, making vendor E&O the recovery route after the bank makes the customer whole. A SUERF policy brief proposes the same shape from the regulatory side: every agent payment names its operator and references a signed customer mandate, and when a purchase breaks the customer's instructions, the operator must fix or repay within 15 business days, backed by insurance. Consumer capped at zero, bank holding the residual, vendor E&O behind it, insurer behind that. The tower is visible from every window; nobody has moved in yet.

## Is the insurance actually available?

Announced, mostly, sold, rarely. A word-for-word audit of insurer wording dated December 24 records Munich Re's liability insurance for autonomous agents as announced but "not in use yet." Chubb's enhanced AI endorsement covers liability from a business's AI output but notes cover for an agent's own wrong transactions "still has to be built." Trackers count roughly 30 AI policies across 22 insurers, with three announced-not-sold. The exclusion wave shipped immediately; the affirmative cover is still in the post.

## Would consumers even hand agents money?

The UK's regulator published fieldwork on December 29: one in eight UK adults would let a personal AI agent invest on their behalf without approving every trade, 32 percent expect no protection at all if the agent makes a losing investment, and 18 percent do not know what protection applies. Demand is arriving ahead of the allocation standard, which is the politest way anyone has ever said the plumbing is missing.

```mermaid
flowchart TD
    A[Consumer<br/>capped at zero by statute] --> B[Bank<br/>residual by statute or contract]
    B --> C[Agent operator<br/>15-day fix-or-repay duty]
    C --> D[Vendor E&O insurance<br/>recovery route]
    D --> E[Insurer transfer<br/>announced, not yet sold]
```

## FAQ: Who ends up paying for AI agent mistakes in Canada?

If the Bank Act amendment passes, the bank does, by statute, for unauthorized-access losses absent gross negligence. The bank's recovery path runs through the agent operator and its vendor insurance, and a functioning market for that transfer does not exist yet, which makes the statutory residual a real cost of doing agent business.

The global pattern in one line: the US shifts the blame, Europe bans the visitor, Canada proposes to hold the bag. Only one of those creates something an underwriter can price. More weekly on the [banking radar](/radar/banking/).
