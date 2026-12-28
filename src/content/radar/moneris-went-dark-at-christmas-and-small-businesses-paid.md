---
title: "Moneris Went Dark at Christmas, and Small Businesses Paid"
description: "Moneris kept backend portals offline for weeks through the Christmas window that carries 25 to 40 percent of annual sales for many small businesses."
date: 2026-12-28
draft: false
kind: radar
domain: fintech
public: true
tags: [radar, fintech, small-business, payments, resilience]
sources:
  - https://www.theglobeandmail.com/business/article-moneris-outage-canadian-small-business-impact/
  - https://finance.yahoo.com/news/dozens-businesses-affected-moneris-data-220256275.html
  - https://qdaywatch.io/news/moneris-breach-small-businesses-online-keyed-in-payments-outage/
  - https://status.freshbooks.com/incidents/dt5v35rvyq3f
  - https://betakit.com/float-announces-85-million-series-c-round-to-support-ai-push
  - https://www.theglobeandmail.com/business/article-toronto-fintech-float-hits-548-million-value-with-new-funding-as-it/
---

Moneris, the RBC and BMO-owned processor that serves about 325,000 Canadian merchant locations and roughly a third of the country's card transactions, kept its backend merchant portals offline for weeks through the Christmas selling window, the period the Canadian Federation of Independent Business says carries 25 to 40 percent of annual sales for many small businesses. Refunds, phone and keyed-in orders, online transactions, US transactions and batch reconciliation were all blocked for stretches. One merchant's receivables piled up to about $30,000, roughly ten times normal, and the owner moved money from personal savings to cover payroll. The portals only partially returned on December 23, with new one-time-passcode logins.

I follow the money rails serving Canada's smallest businesses on the [fintech radar](/radar/fintech/), and this is the second single point of failure to fail within a month. A week earlier, FreshBooks, the invoicing platform hundreds of thousands of self-employed people run their cashflow through, went dark for 56 hours.

## What could merchants still do?

In-store tap and chip payments kept running the whole time, which is the part of the story that sounds fine until you hear the rest. What broke was everything around the sale: refunds, which is a lovely thing to owe customers in the week after Christmas, phone and keyed-in orders, online payments, settlement reconciliation. Merchants resorted to manual tracking and bank transfers. The incident began with unauthorized access detected around December 5 and disclosed December 14; merchant information and a limited amount of consumer card and contact data were confirmed accessed.

```mermaid
flowchart TD
    C[Customer taps card] --> T[Terminal accepts: in-store tap and chip kept working]
    T --> M[Moneris backend portals: refunds, phone and keyed-in orders, online payments, reconciliation]
    M -. offline for weeks .-> X[Merchant absorbs it: manual tracking, bank transfers, personal savings for payroll]
    R[325,000 merchant locations, about one third of Canadian card transactions, one processor] --> M
```

## Was the Moneris outage a cyberattack?

Yes, in the sense that matters here: unauthorized access was detected, data including merchant information and a limited amount of consumer card data was confirmed accessed, and the portals were taken offline in response. The in-store rails stayed up because core card acceptance runs separately from the compromised backend. The distinction between "attack" and "outage" is cold comfort to a shopkeeper who spent Boxing Week issuing IOUs.

## What does a small business actually do about single-processor risk?

Two things are already visible in the market. Processor diversity, a second terminal or rail from an independent provider, is becoming a buying criterion rather than paranoia, and every competitor with independent rails now has a live Canadian proof-point for switching campaigns this quarter. The structural hedge is the new real-time rail, whose account-to-account transfers bypass card acquiring altogether, and fintechs are building on it. The same week the Moneris story was developing, Toronto's Float closed an $85 million Series C at a $548 million valuation, with roughly 7,500 Canadian business clients, led by Inovia Capital, to build out an AI-first finance stack for small businesses. The segment's next switching decision is being made on operational-resilience evidence, not rate sheets. For a sector whose money moves through single points of failure that have now both failed within a month, that seems overdue. Boring and always up was the whole sales pitch. It has some explaining to do.

