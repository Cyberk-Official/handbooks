---
title: "CEX Q&A Playbook — sàn giao dịch spot quy mô nhỏ"
type: sales
tags: [sales, qa-playbook, example, cex]
domain: CEX
source: "Soạn sau buổi gặp MB, 11/2026"
created-date: 2026-11-25
updated-date: 2026-12-06
status: Đang dùng
---

> Playbook mẫu cho ngành sàn giao dịch. Soạn sau buổi gặp MB tháng 11/2026, khi khách thích demo nhưng không ký vì câu hỏi vận hành và pháp lý chưa có câu trả lời. Copy file này khi gặp khách ngành CEX, thêm phần câu hỏi riêng của khách theo [template](../template/qa-playbook-template.md).

# CEX Sales Playbook: Small-Scale Spot Exchange

*Version: 25 Nov 2026. For sales partners and brokers.*

## 1. Positioning

**Who we serve:** startups and small operators who want a licensed-ready spot exchange live quickly, on a limited budget, with a small team. We do not compete for "Binance clone on day one" projects.

**Opening line (use it early, in every first meeting):**

> "We'll be upfront: this would be our first live exchange. That's exactly why we don't build from scratch. We start from a proven open-source core (OpenCEX, Apache 2.0), harden it, and run it with a small team. You get a spot exchange sized for up to 5,000 orders per second, low running costs, and a clear, pre-planned path to scale when your volume justifies it."

**Why honesty wins:** professional buyers check references in due diligence. Saying "we've done this for clients under NDA" when we can't show anything costs more credibility than admitting this is our first. We earn trust with acceptance criteria instead: a load test, a disaster-recovery drill and an independent penetration test, all before go-live.

**Four selling points**

1. **Low cost:** no licence fee, one codebase, a few managed AWS services, warm (not hot) disaster recovery.
2. **Small team:** the client's own ops team of two or three can run day-to-day operations from the admin panel.
3. **Fast launch:** the core already handles accounts, KYC, wallets, spot trading, swap and admin.
4. **Ready to scale:** a documented upgrade path. More engine processes first, then a high-performance engine, paid for only when volume arrives.

## 2. How to answer

Every capability falls into one of three statuses. Always say which one.

| Status | Meaning |
| --- | --- |
| **Available today** | In the platform now; can be demonstrated |
| **In build plan** | Delivered as part of the project scope |
| **Integration** | Delivered by connecting a third-party provider the client contracts with |

Rules:

- Quote only numbers we have measured. 5,000 orders/second is our **design target**, proven by a load test before contract signature.
- If you don't know, say: "We'll follow up in writing by [date]." Never improvise technical answers.
- Route technical deep-dives (engine, liquidation, DR) to the technical lead.

## 3. Architecture at a glance

- **One active AWS region** runs everything: API (Django REST on ECS), WebSocket (Django Channels on ECS), matching engines (dedicated EC2, one process per group of pairs), background workers (wallets, KYC, prices, notifications), Redis and RabbitMQ, and Aurora PostgreSQL (Multi-AZ).
- **A warm secondary region** holds the same services at minimum capacity, an Aurora Global Database replica and S3 replicas. It scales up on failover.
- **Edge:** Route 53 (weighted, manual flip), CloudFront and WAF. The static frontend fails over automatically through CloudFront origin groups.
- **Outside AWS:** custody (Fireblocks or the client's custodian, plus node providers), KYC/KYT (Sumsub, Scorechain, or Chainalysis/Elliptic), and price feeds.

## 4. Matching engine, liquidity, market makers

**Q: Is it a CLOB or a broker model? How does the matching engine work?**
A: A pure central limit order book. Each trading pair has its own in-memory order book with strict price-time priority. The exchange never takes the other side of a trade. Orders are persisted to the database before they reach the book, so the book can always be rebuilt.
*Status: Available today.*

**Q: Which order types do you support?**
A: Limit, market and stop-limit on the spot book. Two extras: a one-click swap, which fills against the book at a pre-quoted price, and pegged OTC orders that track an external reference price plus or minus a percentage.
*Status: Available today. Post-only, IOC and FOK are in the build plan.*

**Q: Where does liquidity come from on day one?**
A: From market makers quoting real orders into the book. The platform ships with Hummingbot integration and a pegged-order engine, so the operator can run basic market making from day one at near-zero cost. External market makers connect through the same API with their own fee tier.
*Status: Available today (Hummingbot, pegged orders). Dedicated maker fee tiers are in the build plan.*

**Q: Can we aggregate liquidity from Binance, OKX and others into our order book?**
A: Yes, through a cross-exchange market-making setup. A maker account mirrors the reference venues' depth into our book with a configurable markup, and hedges each fill back on the source venue. We recommend starting with one venue and one maker account, then adding venues as volume grows.
*Status: In build plan.*

**Q: Where do we configure maker setup, LPs and fee tiers?**
A: In the admin panel. Pair settings, price sources, bot configurations and fees are there today. Per-account maker tiers, rebates and market-maker API rate limits are part of the build.
*Status: Partly available today; per-account tiers in build plan.*

**Q: How do you handle risk limits and hedging?**
A: Three layers. Order level: minimum and maximum size, and a price band against the reference price. Account level: KYC-tiered withdrawal limits and API rate limits. Platform level: inventory caps on maker accounts, auto-hedge thresholds, price-feed sanity checks and a per-pair kill switch.
*Status: Price deviation checks, withdrawal limits and pair/coin switches available today; inventory caps and auto-hedge in build plan.*

## 5. Performance and load testing

**Q: What is the exchange written in? Isn't Python slow for a matching engine?**
A: Python, deliberately. At up to 5,000 orders per second, matching itself isn't the bottleneck; database round-trips are, and we take them off the hot path. Python lets a small team ship fast and keeps running costs low. The engine sits behind a stable event interface, so it can later be replaced with a Rust engine without touching the API, wallets or admin.

**Q: Have you load tested it? How many orders and trades per second?**
A (before the report exists): Our design target is 5,000 order requests per second (new orders plus cancels) across all pairs. We will deliver a load-test report on the production configuration before contract signature, and we're happy to make it an acceptance criterion.
A (once the report exists): Here is the report: sustained orders per second, trades per second, p50/p99 latency, and the exact hardware used.

**Q: What happens when we outgrow 5,000 per second?**
A: There's a planned path. Step one: shard pairs across more engine processes, which gives roughly linear scaling with no code change. Step two: replace the matching core with a Rust engine behind the same interface. The second step is paid for only when volume justifies it.

**Q: What latency should our traders expect?**
A: We commit to a measured p99 order-acknowledgement latency from our load test, not a marketing number. Market data is pushed over WebSocket in real time.

**Q: What are your API rate limits?**
A: Per-user and per-IP limits enforced at the edge (WAF) and in the API, with higher configurable tiers for market makers.

## 6. Disaster recovery and infrastructure

**Failover runbook (for "walk us through your DR"):**

1. Confirm the incident and take a human decision to fail over (avoids a split-brain exchange). Show the maintenance page.
2. If the primary region is reachable, halt matching, deposits and withdrawals there.
3. Fail Aurora over to the secondary region (managed failover).
4. Scale up services in the secondary region. Engines rebuild their order books from open orders in the database.
5. Switch Route 53 to the secondary region.
6. Reconcile balances and pending withdrawals against the blockchain and the custodian. Rescan deposits.
7. Reopen in this order: login and balances, then trading, then deposits, and withdrawals last.

**Q: How do you fail over the order book? It lives in memory.**
A: The in-memory book is a cache, not the source of truth. Every order is persisted before it reaches the book, and on start-up each engine rebuilds its book from the open orders in the database. In a regional failover we promote the Aurora replica, start the engines in the secondary region, and they rebuild the books before trading reopens.

**Q: What are your RPO and RTO?**
A: Within a region, Multi-AZ gives near-zero data loss and failover in about a minute. For a full regional failover, our warm-standby design targets an RPO of a few seconds and an RTO under one hour. We confirm both in a DR drill before go-live.

**Q: How do you avoid double-paying withdrawals after a failover?**
A: Withdrawals are the last thing we reopen. After a failover we freeze them, reconcile every pending and recent withdrawal against the chain and the custodian, then resume. Every withdrawal also requires admin approval before it is signed, so nothing is sent automatically during recovery.

**Q: Is failover automatic?**
A: Deliberately not, for the money-moving parts. Static content fails over automatically through CloudFront. The database and trading fail over on a human decision, because an automatic regional flip on a false alarm risks a split-brain exchange.

**Q: Do you have an AWS architecture diagram? How are the binaries hosted?**
A: Yes (share the diagram). Containers on ECS, matching engines on dedicated instances, Aurora PostgreSQL Global Database, Redis, and a warm secondary region at minimum capacity.

**Q: How often do you test DR? What uptime do you commit to?**
A: A full DR drill before go-live, then every quarter, each with a written report. Our target is 99.9% monthly availability, excluding announced maintenance.

## 7. Wallets, custody, deposits and withdrawals

**Q: What is your custody model? Hot and cold?**
A: Each user gets their own deposit address per chain. Deposits are screened by KYT, then swept to cold addresses that the operator, not we, controls. A small hot wallet funds withdrawals; its key is encrypted and only unlocked by an admin password at payout time. If the client uses Fireblocks, it becomes the custody layer instead.
*Status: Available today; Fireblocks is an integration.*

**Q: Our custody is Fireblocks. How does that fit?**
A: Fireblocks replaces our wallet layer. Deposit addresses come from Fireblocks vaults, deposits arrive via webhook, and every withdrawal is submitted as a Fireblocks transaction governed by the client's Transaction Authorization Policy. Keys never touch our servers.
*Status: Integration.*

**Q: Which chains and tokens? How do we list a new token?**
A: BTC, Ethereum, BNB Chain, Tron and Polygon today, plus ERC-20, BEP-20 and TRC-20 tokens. An admin adds a token on a supported chain by contract address, with contract validation. New chains are a separate integration, scoped per chain.
*Status: Available today; new chains in build plan.*

**Q: What controls are on withdrawals?**
A: User confirmation by email code and 2FA, per-user limits tied to KYC level, KYT screening, and admin approval before anything is signed. Large withdrawals can require a second approver.
*Status: Available today; second approver in build plan.*

**Q: How are private keys stored?**
A: With Fireblocks, they aren't on our side at all. Without it, keys are encrypted at rest with a key held in AWS KMS, never in code or plain configuration.
*Status: In build plan (KMS hardening).*

**Q: Do you support proof of reserves?**
A: We can publish a Merkle-tree snapshot of user liabilities so each user can verify their own balance is included, alongside the exchange's on-chain addresses for an auditor to attest the assets.
*Status: In build plan.*

## 8. Security, compliance, surveillance

**Q: How do you secure the platform? Has it been pen-tested?**
A: We harden the open-source core before go-live: secrets in AWS Secrets Manager or KMS, current runtimes, strict CORS, outbound-request allow-listing, WAF in front of everything, and 2FA on every admin account. An independent penetration test is part of the launch checklist, and every high and critical finding is fixed before public launch.

**Q: Which KYC/KYT integrations do you have?**
A: Sumsub for KYC and Scorechain for KYT are built in. Chainalysis or Elliptic slot into the same KYT step, which screens every deposit before funds are swept, if the client already has a contract with them.
*Status: Sumsub and Scorechain available today; Chainalysis/Elliptic are integrations.*

**Q: Do you support the Travel Rule?**
A: Not out of the box. We integrate a Travel Rule provider such as Notabene or Sumsub Travel Rule into the deposit and withdrawal flow: originator and beneficiary data exchanged above the client's threshold, plus wallet-ownership proof for self-hosted wallets.
*Status: Integration.*

**Q: What surveillance do you have against wash trading, spoofing and front-running?**
A: Two layers. In the engine: self-trade prevention, price bands and cancel-to-trade limits. After the fact: alerts on trades between linked accounts (same KYC, IP or device), spoofing patterns and abnormal volume. Front-running is prevented structurally: strict price-time priority, no staff access to the order flow, and a full audit trail. For regulated markets we can plug in a specialist surveillance vendor.
*Status: In build plan.*

**Q: Do you keep a full audit trail?**
A: Yes. Every order, order change, fill, balance movement and wallet event is recorded with timestamps, and admin actions are logged.
*Status: Available today.*

**Q: Can you support our licence application?**
A: We provide the technical documentation regulators usually ask for: architecture, security controls, the DR plan and drill results, data flows and access control. The legal side stays with the client's counsel.

## 9. Futures and product roadmap

**Q: Do you support perpetual futures? Walk us through your liquidation engine.**
A: Not in the base platform, and we won't pretend otherwise. We recommend launching spot first, then perpetuals as a separate phase with its own risk engine. The design follows the industry standard: mark price from a multi-venue index, tiered maintenance margin, partial liquidation by tier, the engine taking over positions at bankruptcy price, an insurance fund to absorb losses, and auto-deleveraging as the last resort. We share the full specification with a worked numeric example before the client commits to that phase.
*Status: In build plan (separate phase).*

**Q: Why spot first? Competitors offer futures on day one.**
A: Derivatives multiply risk, licensing scope and the size of the ops team. Spot gets you live, licensed and earning sooner. Accounts, KYC, wallets and admin carry straight into the futures phase, so nothing is thrown away.

**Q: How do you compute mark price and funding?**
A: Index price is the median of three to five venues, dropping stale or outlier feeds. Mark price is the index plus a smoothed basis. Funding is a premium index plus an interest component, capped, paid every eight hours or hourly.

**Q: Do you have native mobile apps?**
A: Not yet. The full REST and WebSocket API is already exposed, so the app is a client build: biometric login, trading, wallet, KYC and push notifications. Timeline: [team to confirm].
*Status: In build plan.*

**Q: Referral, affiliate, staking, copy trading?**
A: Referral and an affiliate portal are early items in the growth phase. Staking and copy trading are later options. We scope each one against the client's launch date rather than promising everything up front.
*Status: In build plan.*

## 10. Cost, SLA, commercial

**Q: How many exchanges have you built? Can we talk to a reference?**
A: This would be our first live exchange, and we'd rather say so now than have it come out in due diligence. What de-risks it: we build on an open-source core that has run in production; a load test, a DR drill and an independent pen test are acceptance criteria; and the client owns all the code from day one.

**Q: Why is it cheaper than white-label vendors?**
A: No licence fee, because the core is Apache 2.0. One codebase and a few managed AWS services, so a small team can run it. A warm, not hot, DR region that idles at minimum capacity. A managed custodian and node providers instead of self-run blockchain nodes. The client pays for scale only when volume arrives.

**Q: How big is your team, and who runs the exchange after launch?**
A: A small dedicated team ([number] engineers plus a project lead) during the build, and an on-call rotation after launch. The platform is designed so the client's own ops team of two or three can run day-to-day: listings, fees, withdrawal approvals and KYC review, all from the admin panel.

**Q: What SLA do you commit to?**
A: A written SLA with severity levels (indicative, to be confirmed per contract):

| Severity | Example | Response | Fix or workaround |
| --- | --- | --- | --- |
| Sev 1 | Trading down, deposits or withdrawals broken | 15 minutes, 24/7 | 4 hours |
| Sev 2 | Major feature degraded, workaround exists | 1 hour | 1 business day |
| Sev 3 | Minor or cosmetic issue | 1 business day | Next release |

Warranty for the first [N] days after go-live, then a monthly operations contract.

**Q: Who owns the code and IP?**
A: The client. Everything is delivered into the client's repository. The open-source core remains under Apache 2.0, which permits commercial use and modification; its licence notices are kept as the licence requires.

**Q: Which legal entity are we contracting with?**
A: [Full legal name], registered in [country], registration number [number]. Incorporation documents and UBO details are in the data room.

## 11. Phrases to avoid

| Don't say | Say instead |
| --- | --- |
| "We take the order book from Binance" | "Pure CLOB; makers quote real orders using external reference prices" |
| "We handle 5,000 TPS" (before measuring) | "We size for 5,000 orders/s and prove it in a load test before signature" |
| "We clone another exchange's perps engine" | "Spot first; perps as a separate phase with a written risk-engine spec" |
| "99% uptime" / "we compensate users" | "99.9% target, warm-standby DR, quarterly drills" |
| "We have it for other clients under NDA" | State the status: available today, in build plan, or integration |
| "We wrote the core ourselves" | "Built on OpenCEX (Apache 2.0), hardened and extended by us" |
| "No surveillance, every exchange is different" | "Self-trade prevention and price bands in the engine; post-trade alerts; vendor option" |
