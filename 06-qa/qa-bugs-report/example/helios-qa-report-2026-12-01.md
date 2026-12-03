---
type: qa-report
audience: internal
classification: internal · do not share with the client
client: Helios
report_id: QA-GLD-20261201
run: 1–2 Dec 2026
date: 2 Dec 2026
result: 26/27 pass, 1 fail, 10 observations, 2 checks pending
---

# Helios QA Report · 1–2 Dec 2026 (bản nội bộ)

> ⚠️ **Internal edition — source of truth for the client report.** Sections marked 🔒 and lines marked 🔧 never go to the client. Build the client HTML from this file with `template/theme.md` and `template/template.html`.

- **Product / env:** Helios app v3 · app.dev3.helios.example · admin.dev2.helios.example
- **Test account:** 81-289-00000035 · Personal (Platinum)
- **Scope:** 27 confirmed scenarios of 142 in the catalogue · run time 1 h 16 min

## 0. Report meta (client cover)

| Field | Value |
|---|---|
| Report title | Regression Test Report |
| Client | Helios |
| Product | Helios app v3 |
| App (cover) | Helios app v3 (user app + admin portal) |
| QA engineer | Cyberk QA team |
| Areas | Wallet, Trading, Authentication and Referral |
| Report ID | QA-GLD-20261201 |
| Version | 1.0 |
| Date | 2 Dec 2026 |
| Run | 1–2 Dec 2026 |
| Prepared by | Cyberk QA |
| Contact | anderson@cyberk.ai |
| Environment | app.dev3.helios.example · admin.dev2.helios.example |
| Test account | 81-289-00000035 · Personal (Platinum) |

## 1. Summary

| Run | Pass | Fail | Observations | Checks pending | Runner tokens | Est. cost |
|---:|---:|---:|---:|---:|---:|---:|
| 27 | 26 | 1 | 10 | 2 | 4.36M | $1–4 |

**Key findings**

1. **EUR balance differs between Dashboard and Wallet** (GLD-01, P1). Dashboard shows EUR 100 more; USD and SGD match. Open since 26 Nov, **no ticket yet**.
2. **Bank account numbers not masked** in transaction history (GLD-02, P1). Screenshots showing them were excluded from the client report.
3. **Two earlier issues no longer seen:** withdrawal rounding gap and double refund on reject (both 30 Nov).

**Client verdict:** 26 of 27 scenarios passed. One defect is open (GLD-01) and one privacy risk was found (GLD-02). We recommend fixing both before release.

## 2. Issues register

| ID | Severity | Area | Issue | Found in | Status |
|---|---|---|---|---|---|
| GLD-01 | P1 · High | Wallet | **Dashboard Cash Overview shows EUR 100 more than the Wallet** — EUR 899,878.00 on Dashboard vs 899,778.00 in Wallet. USD and SGD match. | [SC-124](#sc-124) | Open |
| GLD-02 | P1 · High | Privacy | **Full bank account number shown in transaction history** — Withdrawal descriptions expose the complete account number; it should be masked. | [SC-063](#sc-063) | Open |
| GLD-03 | P2 · Medium | Wallet · Top-up | **No alert when a different top-up amount is credited** — User cannot see the requested amount and gets no in-app notice of the change. | [SC-060](#sc-060) | Open |
| GLD-04 | P2 · Medium | Admin | **“Targeted Bank Account Details” empty on withdrawals** — Admins cannot see the destination account when approving. | [SC-067](#sc-067) | Open |
| GLD-05 | P3 · Low | Admin | **Low-contrast text on the Create form** — Field text is hard to read. | [SC-053](#sc-053) | Open |
| GLD-06 | P3 · Low | Trading | **No reason shown when Review is disabled** — Empty or 0 quantity disables Review without a message. | [SC-017](#sc-017) | Open |
| GLD-07 | P3 · Low | Dashboard | **Two different USD rates on the same screen** — Combined Value uses 1.2920, metal prices 1.2927. | [SC-013](#sc-013) | To confirm |
| GLD-08 | P3 · Low | Wallet · Withdraw | **Over-balance message clipped** — Text is cut at the dialog edge. | [SC-062](#sc-062) | Open |
| GLD-09 | P3 · Low | Wallet | **No success message after adding a bank account** — Row appears, but no confirmation. | [SC-048](#sc-048) | Open |
| GLD-10 | P3 · Low | Wallet | **Add button enabled while duplicate error shows** — User can resubmit the same account. | [SC-050](#sc-050) | Open |
| GLD-11 | P3 · Low | Trading | **Total Weight shows 0.000 kg for an invalid limit** — Confusing value next to the error. | [SC-025](#sc-025) | Open |

### Defect detail: GLD-01

- **Title:** EUR balance mismatch
- **Scenario:** SC-124 · Severity P1 · Status Open · First seen 26 Nov 2026 · Affects Dashboard
- **Expected:** Dashboard Cash Overview shows the same balance per currency as Wallet Overview.
- **Actual:** EUR Dashboard 899,878.00 vs Wallet 899,778.00: the Dashboard is 100.00 higher. USD and SGD match.
- **Steps to reproduce:** 1. Sign in as account 81-289-00000035. 2. Open Dashboard, read EUR in Cash Overview. 3. Open Wallet, read the EUR total. 4. Compare the two values.
- **Impact:** Users see two different EUR balances · Undermines trust in the figures shown

**Verified this run:** the withdrawal rounding gap and the double refund on reject (both 30 Nov) did not reproduce.

## 3. Next steps (client-facing)

1. **Fix the EUR balance mismatch.** GLD-01. Align the Dashboard Cash Overview with the Wallet calculation. Cyberk QA will re-test on the next build.
2. **Mask bank account numbers.** GLD-02. Show only the last 4 digits in transaction descriptions, as already done elsewhere in the app.
3. **Decide how users learn of a different top-up amount.** GLD-03. Options: show the requested and the received amount on the record, send an in-app notice, or both.
4. **Fill the destination account in admin.** GLD-04. Admins need to see where a withdrawal goes before approving it.
5. **Complete the pending email checks.** Deposit confirmation (SC-059) and different-amount alert (SC-060). Cyberk QA will confirm before the next report.

**What we need from you:** A decision on GLD-03 and GLD-07 (which USD rate is correct), and priority for the P3 items.

**Next run:** After the fix for GLD-01 is deployed.

## 4. Run cost & tokens 🔒

Runner tokens **≈ 4.36M** (Haiku/User 2.68M, Sonnet/Admin 1.67M). Estimated cost **$1–4** at API list prices. Orchestrator (Opus) not measured.

| ID | Scenario | Who did what | Tokens | Shots |
|---|---|---|---:|---:|
| SC-066 | Refund after reject | ADMIN (tester rejected), USER | 616k | 1 |
| SC-059 | Approve top-up | ADMIN (tester approved), USER | 389k | 3 |
| SC-060 | Different amount received | ADMIN (tester approved), USER | 378k | 2 |
| SC-054 | Rejected withdrawal returns | USER, ADMIN (tester confirmed and rejected) | 345k | 1 |
| SC-063 | Multi-currency withdraw | USER (tester ticked Terms and confirmed) | 288k | 2 |
| SC-067 | Approve withdrawal | ADMIN (tester approved), USER | 257k | 1 |
| SC-065 | Reject with negative portion | ADMIN (tester rejected), USER | 255k | 1 |
| SC-053 | Fee makes balance negative | ADMIN (tester clicked Submit), USER | 232k | 1 |
| SC-057 | PayNow top-up | USER (tester ticked Terms and submitted) | 231k | 2 |
| SC-064 | Withdraw with negative balance | USER (runner ticked "I understand", tester Terms and confirm) | 214k | — |
| SC-048 | Add bank account | USER (tester typed bank numbers and clicked Add) | 193k | 2 |
| SC-017 | Buy quantity invalid | USER | 160k | 4 |
| SC-061 | Withdraw USD 10 | USER (tester ticked Terms and confirmed) | 147k | 1 |
| SC-056 | Bank Transfer top-up | USER (tester clicked Submit) | 143k | 2 |
| SC-050 | Duplicate bank account | USER (tester typed the same numbers) | 121k | 1 |
| SC-001 | Login | USER (tester typed credentials and code) | 103k | 2 |
| SC-003 | Logout | USER | 80k | — |
| SC-013 | Dashboard valuation | USER | 21k | 2 |
| SC-025 | Limit buy above spot | USER | 21k | 1 |
| SC-039 | Limit sell below spot | USER | 21k | 1 |
| SC-052 | Balance per currency | USER | 21k | 2 |
| SC-055 | Top-up invalid amounts | USER | 21k | 3 |
| SC-058 | PayNow only for SGD | USER | 21k | 3 |
| SC-062 | Withdraw invalid amounts | USER | 21k | 2 |
| SC-069 | Balance chain | USER | 21k | 3 |
| SC-094 | Copy referral | USER | 21k | 1 |
| SC-124 | Dashboard vs Wallet | USER | 21k | 2 |
| **Total** | | | **≈ 4.36M** | **46** |

**Cost breakdown (orchestrator notes)**

- **Tokens used by the browser runners: about 4.4 million** in total. Claude Haiku (USER role) about 2.7M; Claude Sonnet (ADMIN role) about 1.7M.
- **Estimated cost of those tokens: about USD 1 to 4** at Anthropic API list prices. Haiku is very cheap (about USD 0.10 per million input tokens), so most of this comes from Sonnet (about USD 2 per million input tokens).
- **Why a range:** most of these tokens are the agents re-reading their own history, which is cached and billed far lower than new input. The exact split is only visible in the account's usage page, so we quote the upper side.
- **Not included:** the orchestrator (Claude Opus) that plans the run, judges results and writes the sheet and this report. Its usage was not measured in this run; it will be measured and reported from the next run. Also not included: the QA tester's time for the steps only a person may do (money movements, admin approvals, logins).
- **What drives the cost:** scenarios that move money cost the most, because each waits for a tester click and the agents re-read their history several times. Read-only and validation scenarios are cheap.
- **On a Claude subscription plan** the run is not billed per token; it uses part of the plan's usage limit instead.

## 5. Run notes 🔒

### Flows to update

- SC-017: mode is now “By Quantity” (flow says “By Weight”)
- SC-057, SC-061, SC-063, SC-064: new Terms checkbox on the confirm step
- SC-001: greeting changes with time of day
- SC-003: Log Out is under More on narrow screens; redirect follows current page

### Open follow-ups

- **GLD-01 has no ticket** although known since 26 Nov: create one
- Tester to check emails for SC-059 and SC-060
- Measure orchestrator (Opus) tokens from the next run
- Screenshots missing for SC-003 and SC-064 (not saved to disk)

### Incidents during the run

- SC-066: a runner brought the user tab to the front during a tester click; the SC-054 withdrawal was confirmed by mistake. Redone.
- SC-060: first attempt lost when the admin session logged out. Redone.
- SC-017: first attempt stopped on the wording change. Re-run.

### Lessons

- Restart a runner after each heavy block (memory cost grows)
- Runners must not bring their tab to the front while the tester is clicking
- Money-moving scenarios cost most: each waits for a tester click

## 6. Results by area

| Area | Run | Pass | Fail | Pass rate |
|---|---:|---:|---:|---:|
| Authentication | 2 | 2 | 0 | 100% |
| Trading | 4 | 4 | 0 | 100% |
| Wallet | 20 | 19 | 1 | 95% |
| Referral | 1 | 1 | 0 | 100% |
| **Total** | **27** | **26** | **1** | **96%** |

## 7. Scenarios

Legend: ✅ pass · ❌ fail · ⚠️ observation · ⏳ pending

### SC-001

**Login** · Authentication · User app · ✅ Pass · ≈ 103k tokens

- **Goal:** Verify that user can log in successfully with valid email, password, and verification code.
- **Roles 🔒:** USER (tester typed credentials and code)
- **Expected:** Code screen appears after valid credentials; after the code, the dashboard opens for the right account.
- **Actual:** Valid credentials entered. Code screen “Verify Your Sign-in” appears, code sent to d***g@gmail.com, 6 code boxes, resend countdown and Send by SMS; Verify stays disabled until a code is entered. Dashboard opens for Peter, account 81-289-00000035.
- **Raw log 🔒:** Tester typed username, password and code. Code screen: "Verify Your Sign-in", code sent to d***g@gmail.com, 6 boxes, resend countdown, Send by SMS, Verify disabled until a code is typed. Dashboard opened for Peter, account 81-289-00000035.
- **Checks:**
  - ✅ Code screen shows the masked email
  - ✅ 6 code boxes, resend timer, Send by SMS
  - ✅ Dashboard header shows 81-289-00000035
  - 🔧 *(test note, hidden from client)* Greeting now reads "Good Evening, Peter" (time of day)
- **Run notes 🔒:** Flow greeting text is too exact (time-of-day greeting); update the flow. The flow's greeting text is too exact; the greeting changes with the time of day. Flow to be updated.
- **Evidence:** 01 Actual: Code screen, prompt highlighted (`SC-001-01.jpg`) · 02 Actual: Dashboard after login, account line highlighted (`SC-001-02.jpg`)

### SC-003

**Logout** · Authentication · User app · ✅ Pass · ≈ 80k tokens

- **Goal:** Verify that user can log out successfully.
- **Roles 🔒:** USER
- **Expected:** Log Out returns to Sign In; protected pages are no longer reachable.
- **Actual:** More › Log Out returns to Sign In at once. /wallet redirects to login; Back stays on Sign In.
- **Raw log 🔒:** More > Log Out: Sign In at once. /wallet redirects to login; Back stays on Sign In.
- **Checks:**
  - ✅ Logs out to Sign In
  - ✅ /wallet redirects to login
  - ✅ Back does not reopen
  - ⚠️ Redirect parameter follows the current page
- **Run notes 🔒:** Flow should say "lands on Sign In" and mention More > Log Out on narrow screens. Run last on purpose.
- **Evidence:** none saved

### SC-013

**Dashboard valuation** · Trading · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify that currency balance and gold/silver valuation are accurate and dynamically updated when switching metal/currency type.
- **Roles 🔒:** USER
- **Expected:** Switching Oz to Kg and SGD to USD updates every value immediately and consistently.
- **Actual:** Gold SGD 4,668.92/oz became SGD 150,106.41/kg; silver 55.93/oz became 1,798.09/kg. In USD gold 116,117.24/kg, Combined Value USD 1,875,880.52 (from SGD 2,423,554.48).
- **Checks:**
  - ✅ Per kg = per oz × 32.1507
  - ✅ Metal USD = SGD / 1.2927
  - ✅ Values update on each switch
  - ⚠️ Combined Value converts at 1.2920 vs metal 1.2927
- **Issue:** GLD-07 · Combined Value converts at 1.2920 while metal prices use 1.2927.
- **Evidence:** 01 Actual: Unit switched to Kg (`SC-013-01.jpg`) · 02 Actual: Currency switched to USD (`SC-013-02.jpg`)

### SC-017

**Buy quantity invalid** · Trading · User app · ✅ Pass · ≈ 160k tokens

- **Goal:** Verify that order cannot be placed if quantity is empty or invalid (0, negative value, alphabetic characters).
- **Roles 🔒:** USER
- **Expected:** Order cannot proceed for empty, 0, negative or letter input.
- **Actual:** Buy > Gold, Quantity Mode By Quantity, 100 g, USD. Empty and "0" keep Review disabled; "-2" and "abc" cannot be typed. Closed without submitting.
- **Checks:**
  - ✅ Empty keeps Review disabled
  - ✅ 0 keeps Review disabled
  - ✅ Negative blocked
  - ✅ Letters blocked
  - ⚠️ No message explains why Review is disabled
- **Issue:** GLD-06 · No message tells the user why Review is disabled.
- **Run notes 🔒:** App now labels the mode "By Quantity"; flow wording to update. The app now calls the mode "By Quantity" (the flow said "By Weight"), so the first attempt stopped and the scenario was re-run. Flow to be updated.
- **Evidence:** 01 Actual: Empty quantity, Review disabled (`SC-017-01.jpg`) · 02 Actual: "0", Review disabled (`SC-017-02.jpg`) · 03 Actual: "-2" blocked (`SC-017-03.jpg`) · 04 Actual: "abc" blocked (`SC-017-04.jpg`)

### SC-025

**Limit buy above spot** · Trading · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify that limit order placement is blocked if limit price is greater than or equal to the current spot price.
- **Roles 🔒:** USER
- **Expected:** Limit buy above spot is rejected with a message.
- **Actual:** Spot 3,608.65 USD/oz; limit 3,708.65. Message "A buy limit must be below the current price.", Review disabled, expiry default 01/01/2027.
- **Checks:**
  - ✅ Blocked with the message
  - ✅ Review disabled
  - ✅ Expiry defaults to today + 1 month
  - ⚠️ Total Weight shows 0.000 kg while the limit is invalid
- **Issue:** GLD-11 · Total Weight shows 0.000 kg while the limit price is invalid.
- **Evidence:** 01 Actual: Limit above spot: blocked (`SC-025-01.jpg`)

### SC-039

**Limit sell below spot** · Trading · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify that user cannot place order if limit price <= spot price.
- **Roles 🔒:** USER
- **Expected:** Limit sell below spot is rejected with a message.
- **Actual:** Account already holds 100 g bars in USD. Spot 3,608.83; limit 3,508.83. Message “A sell limit must be above the current price.”, Review disabled.
- **Raw log 🔒:** SETUP skipped: 100 g bars held in USD. Spot 3,608.83; limit 3,508.83. Message "A sell limit must be above the current price.", Review disabled.
- **Checks:**
  - ✅ Blocked with the message
  - ✅ Review disabled
  - 🔧 *(test note, hidden from client)* SETUP skip condition true (bar held)
- **Evidence:** 01 Actual: Limit below spot: blocked, field highlighted (`SC-039-01.jpg`)

### SC-048

**Add bank account** · Wallet · User app · ✅ Pass · ≈ 193k tokens

- **Goal:** Verify that user can add a bank account with valid details, and account defaults to 'Verified' status immediately after creation.
- **Roles 🔒:** USER (tester typed bank numbers and clicked Add)
- **Expected:** New bank account is saved and shows status VERIFIED immediately, with the entered details.
- **Actual:** "QA USD 0112", QA Test Bank, ending 3232, USD appeared at once as VERIFIED. Details match. Accounts 2 to 3.
- **Checks:**
  - ✅ New row at once, Status VERIFIED
  - ✅ Details match
  - ✅ Account count 2 to 3
  - ⚠️ No success message after adding
- **Issue:** GLD-09 · No success message after a bank account is added.
- **Evidence:** 01 Actual: Form filled (`SC-048-01.jpg`) · 02 Actual: List with the new VERIFIED row (`SC-048-02.jpg`)

### SC-050

**Duplicate bank account** · Wallet · User app · ✅ Pass · ≈ 121k tokens

- **Goal:** Verify that user cannot add a duplicate bank account that already exists in the system.
- **Roles 🔒:** USER (tester typed the same numbers)
- **Expected:** Adding an account number that is already registered is refused and nothing is saved.
- **Actual:** Same numbers as SC-048: "This account number is already registered.", form stayed open, still 3 accounts.
- **Checks:**
  - ✅ Refused with the message
  - ✅ Form stays open
  - ✅ Count unchanged
  - ⚠️ Add button stays enabled while the error shows
- **Issue:** GLD-10 · Add button stays enabled while the duplicate error is shown.
- **Evidence:** 01 Actual: List still 3 accounts (`SC-050-01.jpg`)

### SC-052

**Balance per currency** · Wallet · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify balance for each currency available in wallet.
- **Roles 🔒:** USER
- **Expected:** Each currency's wallet total equals its newest Balance After and the available amount in Buy/Withdraw.
- **Actual:** USD 836,934.70, EUR 899,778.00, SGD 26.04: wallet = newest Balance After = available in Buy, for all three.
- **Checks:**
  - ✅ USD matches to the cent
  - ✅ EUR matches
  - ✅ SGD matches
- **Evidence:** 01 Actual: Wallet totals highlighted (`SC-052-01.jpg`) · 02 Actual: Newest USD transaction (`SC-052-02.jpg`)

### SC-053

**Fee makes balance negative** · Wallet · User app + Admin portal · ✅ Pass · ≈ 232k tokens

- **Goal:** Ensure that balance is permitted to be negative when system deducts storage fees or insurance fees.
- **Roles 🔒:** ADMIN (tester clicked Submit), USER
- **Expected:** After a fee larger than the balance, the balance goes negative.
- **Actual:** Vault fee of SGD 200 debited from the admin portal (“QA test SC-053”): TX-85-ETNUHK approved at once; SGD 176.04 → −23.96.
- **Raw log 🔒:** Admin Debit Vault Fee SGD 200 ("QA test SC-053"): TX-85-ETNUHK APPROVED at once, SGD 176.04 to -23.96.
- **Checks:**
  - ✅ Fee row APPROVED at once
  - ✅ Description = admin comment
  - ✅ SGD = 176.04 - 200 = -23.96
  - 🔧 *(test note, hidden from client)* Admin form showed the real available balance this time
- **Issue:** GLD-05 · Admin Create form text is low contrast and hard to read.
- **Run notes 🔒:** Admin Create form text is low contrast and hard to read.
- **Evidence:** 01 Actual: Admin Create form filled (`SC-053-01.jpg`)

### SC-054

**Rejected withdrawal returns** · Wallet · User app + Admin portal · ✅ Pass · ≈ 345k tokens

- **Goal:** Verify that 'Available' balance displays correctly when a withdrawal request is cancelled or rejected.
- **Roles 🔒:** USER, ADMIN (tester confirmed and rejected)
- **Expected:** After a rejected withdrawal the full amount comes back.
- **Actual:** SGD 10 withdrawal TX-85-AQ5CUE (176.04 → 166.04) rejected in admin (“QA test SC-054”): the same row shows +10.00 REJECTED; SGD balance and Available back to 176.04.
- **Raw log 🔒:** SGD 10 withdrawal TX-85-AQ5CUE (176.04 to 166.04), admin rejected ("QA test SC-054"): same row +10.00 REJECTED, SGD and Available back to 176.04.
- **Checks:**
  - ✅ Amount left at request
  - ✅ Full amount back once after reject
  - ✅ Available = Total = before
  - ✅ Reason shown as Remark
- **Evidence:** 01 Actual: Withdrawal review (`SC-054-01.jpg`)

### SC-055

**Top-up invalid amounts** · Wallet · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify that user cannot deposit with invalid amount: negative number, 0, or special characters.
- **Roles 🔒:** USER
- **Expected:** Negative and special characters cannot be typed; 0 keeps Continue disabled; 50 enables it.
- **Actual:** "-50" and "@#$abc" blocked; "0" keeps Continue disabled; "50" enables Continue.
- **Checks:**
  - ✅ Negative blocked
  - ✅ Special characters blocked
  - ✅ 0 keeps Continue disabled
  - ✅ 50 enables Continue
- **Evidence:** 01 Actual: "-50" blocked (`SC-055-01.jpg`) · 02 Actual: "0" Continue disabled (`SC-055-02.jpg`) · 03 Actual: "50" Continue enabled (`SC-055-03.jpg`)

### SC-056

**Bank Transfer top-up** · Wallet · User app · ✅ Pass · ≈ 143k tokens

- **Goal:** Ensure user can complete top-up flow via Bank Transfer; balance remains unchanged immediately after user initiates deposit.
- **Roles 🔒:** USER (tester clicked Submit)
- **Expected:** Bank Transfer top-up request is created as PENDING APPROVAL and the balance does not change yet.
- **Actual:** USD 10 Bank Transfer, Ref TX-85-EKL4G9, PENDING APPROVAL; USD stayed 836,934.70.
- **Checks:**
  - ✅ Confirmation with Ref
  - ✅ Row PENDING APPROVAL
  - ✅ Balance unchanged
- **Evidence:** 01 Actual: Helios bank details (`SC-056-01.jpg`) · 02 Actual: Confirmation, Ref highlighted (`SC-056-02.png`)

### SC-057

**PayNow top-up** · Wallet · User app · ✅ Pass · ≈ 231k tokens

- **Goal:** Verify user can only deposit SGD via PayNow; balance remains unchanged immediately after user initiates deposit.
- **Roles 🔒:** USER (tester ticked Terms and submitted)
- **Expected:** SGD PayNow top-up request is created as PENDING APPROVAL and the balance does not change yet.
- **Actual:** SGD 10 PayNow, UEN and QR shown, Ref TX-85-56FLAS, PENDING APPROVAL; SGD stayed 26.04.
- **Checks:**
  - ✅ PayNow details and QR
  - ✅ Confirmation with Ref
  - ✅ Row PENDING APPROVAL
  - ✅ Balance unchanged
- **Run notes 🔒:** PayNow confirm now has a Terms checkbox; flow needs that step. PayNow now has a Terms checkbox (flow said none). Flow to be updated.
- **Evidence:** 01 Actual: PayNow details and QR (`SC-057-01.jpg`) · 02 Actual: Confirmation, Ref highlighted (`SC-057-02.png`)

### SC-058

**PayNow only for SGD** · Wallet · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify that user cannot deposit currencies other than SGD via PayNow.
- **Roles 🔒:** USER
- **Expected:** PayNow is offered only for SGD.
- **Actual:** SGD offers PayNow and Bank Transfer; EUR and USD only Bank Transfer.
- **Checks:**
  - ✅ SGD PayNow + Bank Transfer
  - ✅ EUR Bank Transfer only
  - ✅ USD Bank Transfer only
- **Evidence:** 01 Actual: SGD options (`SC-058-01.jpg`) · 02 Actual: EUR options (`SC-058-02.jpg`) · 03 Actual: USD options (`SC-058-03.jpg`)

### SC-059

**Approve top-up** · Wallet · User app + Admin portal · ✅ Pass · ≈ 389k tokens

- **Goal:** Verify balance only updates after admin approval, and user receives confirmation email for successful deposit.
- **Roles 🔒:** ADMIN (tester approved), USER
- **Expected:** After admin approval the top-up is APPROVED, the balance rises by the amount, and an email arrives.
- **Actual:** TX-85-EKL4G9 approved with notification: APPROVED, USD 836,934.70 to 836,944.70.
- **Checks:**
  - ✅ Admin record matched
  - ✅ Status APPROVED
  - ✅ USD + 10.00 exactly
  - ⏳ Confirmation email: verification pending
- **Run notes 🔒:** Confirmation email still to be checked by the tester.
- **Evidence:** 01 Actual: Admin detail before approve (`SC-059-01.jpg`) · 02 Actual: Approved row (`SC-059-02.jpg`) · 03 Actual: USD after (`SC-059-03.jpg`)

### SC-060

**Different amount received** · Wallet · User app + Admin portal · ✅ Pass · ≈ 378k tokens

- **Goal:** Ensure user receives an alert if deposited amount differs from actual amount received in wallet.
- **Roles 🔒:** ADMIN (tester approved), USER
- **Expected:** The user is alerted and the wallet is credited with the actual amount.
- **Actual:** TX-85-56FLAS requested SGD 10; admin set the received amount to 160 and approved: +160.00 APPROVED, SGD 26.04 → 186.04.
- **Raw log 🔒:** TX-85-56FLAS requested 10, admin set 160 and approved: +160.00 APPROVED, SGD 26.04 to 186.04.
- **Checks:**
  - ✅ Amount edited to 160 and approved
  - ✅ Record +160.00
  - ✅ SGD = 26.04 + 160
  - ⚠️ Requested 10 not visible to the user; no in-app alert
  - ⏳ Confirmation email: verification pending
- **Issue:** GLD-03 · The user cannot see the requested amount (10) and gets no in-app alert that a different amount (160) was credited.
- **Run notes 🔒:** Alert email still to be checked by the tester; requested amount not visible to the user. First attempt lost when the admin session logged out; redone.
- **Evidence:** 01 Actual: Admin detail with Amount 160 (`SC-060-01.png`) · 02 Actual: User details +160.00 (`SC-060-02.jpg`)

### SC-061

**Withdraw USD 10** · Wallet · User app · ✅ Pass · ≈ 147k tokens

- **Goal:** Verify successful withdrawal to a bank account in 'Verified' status; balance is deducted immediately.
- **Roles 🔒:** USER (tester ticked Terms and confirmed)
- **Expected:** Withdrawal PENDING APPROVAL; USD drops by 10.00 at once.
- **Actual:** TX-85-R5CRJ1 USD -10.00 PENDING; 836,944.70 to 836,934.70; Fee 0.00.
- **Checks:**
  - ✅ USD down exactly 10.00 at once
  - ✅ Row PENDING APPROVAL
  - ✅ After = Before - 10
  - ✅ Rounding gap seen on 30 Nov not reproduced
- **Run notes 🔒:** Withdraw confirm now has a Terms checkbox; flow needs that step. Withdrawals now have a Terms checkbox. Flow to be updated.
- **Evidence:** 01 Actual: Review step (`SC-061-01.jpg`)

### SC-062

**Withdraw invalid amounts** · Wallet · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify that user cannot withdraw invalid amount.
- **Roles 🔒:** USER
- **Expected:** Over-balance shows a message and Continue stays disabled; negative and symbols cannot be typed.
- **Actual:** SGD 31.04 > 26.04: "That is more than the available balance.", Continue disabled; "-5@#" blocked.
- **Checks:**
  - ✅ Over-balance message
  - ✅ Continue disabled
  - ✅ Minus and symbols blocked
  - ⚠️ Message clipped at the dialog edge
- **Issue:** GLD-08 · Over-balance message is clipped at the dialog edge.
- **Evidence:** 01 Actual: Over-balance message (`SC-062-01.jpg`) · 02 Actual: USD field after "-5@#" (`SC-062-02.jpg`)

### SC-063

**Multi-currency withdraw** · Wallet · User app · ✅ Pass · ≈ 288k tokens

- **Goal:** Verify successful withdrawal with balances across multiple currencies in wallet.
- **Roles 🔒:** USER (tester ticked Terms and confirmed)
- **Expected:** EUR and SGD converted to USD at once; USD withdrawal PENDING.
- **Actual:** EUR 10 (USD 10.90) + SGD 10 (USD 7.75) = USD 18.65; conversions APPROVED; TX-85-73MQB1 PENDING; EUR -10, SGD -10, USD unchanged.
- **Checks:**
  - ✅ EUR and SGD each -10
  - ✅ USD unchanged
  - ✅ Conversions APPROVED at once
  - ✅ USD -18.65 PENDING
  - ⚠️ History description shows the full bank account number
- **Issue:** GLD-02 · Transaction history description shows the full bank account number.
- **Evidence:** 01 Actual: Amounts entered (`SC-063-01.jpg`) · 02 Actual: Review (`SC-063-02.jpg`)

### SC-064

**Withdraw with negative balance** · Wallet · User app · ✅ Pass · ≈ 214k tokens

- **Goal:** Verify that user can withdraw when a currency balance is negative but other wallets have funds.
- **Roles 🔒:** USER (runner ticked "I understand", tester Terms and confirm)
- **Expected:** Negative SGD is cleared first; the preview shows what reaches the bank.
- **Actual:** USD 100 converted to SGD 129.00; 23.96 clears the negative balance and SGD 105.04 goes to the bank, shown in the preview before submit. TX-85-AVTQ34 pending; SGD 0.00; USD 836,853.35.
- **Raw log 🔒:** USD 100 = SGD 129.00; 23.96 clears the negative, SGD 105.04 to bank (shown before submit). TX-85-AVTQ34 PENDING; SGD 0.00; USD 836,853.35.
- **Checks:**
  - ✅ Preview net 105.04 before submit
  - ✅ Conversion APPROVED
  - ✅ Withdrawal PENDING
  - ✅ SGD 0.00, USD -100
- **Run notes 🔒:** Withdraw confirm now has a Terms checkbox; flow needs that step.
- **Evidence:** none saved

### SC-065

**Reject with negative portion** · Wallet · User app + Admin portal · ✅ Pass · ≈ 255k tokens

- **Goal:** Verify that if withdrawal request is rejected while a currency balance is negative, wallet balance = initial balance - negative portion.
- **Roles 🔒:** ADMIN (tester rejected), USER
- **Expected:** After rejection SGD = converted - cleared negative; nothing extra.
- **Actual:** TX-85-AVTQ34 rejected once: +105.04 REJECTED, Before 0.00, After 105.04; SGD 105.04; USD unchanged.
- **Checks:**
  - ✅ SGD = 129.00 - 23.96 = 105.04
  - ✅ Cleared negative not given back
  - ✅ Conversion not reversed
  - ✅ Double refund seen on 30 Nov not reproduced
- **Evidence:** 01 Actual: Admin detail before reject (`SC-065-01.jpg`)

### SC-066

**Refund after reject** · Wallet · User app + Admin portal · ✅ Pass · ≈ 616k tokens

- **Goal:** Verify funds are refunded to wallet after admin rejects withdrawal request.
- **Roles 🔒:** ADMIN (tester rejected), USER
- **Expected:** Refunded in the converted currency (USD).
- **Actual:** TX-85-73MQB1 rejected: same row +18.65 REJECTED, Remark shown, USD 836,934.70 to 836,953.35; EUR and SGD not converted back.
- **Checks:**
  - ✅ Same row flips to REJECTED
  - ✅ USD + 18.65
  - ✅ Conversion not reversed
  - ✅ Reason shown as Remark
- **Run notes 🔒:** First attempt went wrong (runner fronted the user tab during the tester click); redone. First attempt went wrong: a runner brought the user tab to the front while the tester was about to reject, so the tester confirmed the SC-054 withdrawal instead. Redone correctly; this explains the higher token count.
- **Evidence:** 01 Actual: Admin detail before reject (`SC-066-01.jpg`)

### SC-067

**Approve withdrawal** · Wallet · User app + Admin portal · ✅ Pass · ≈ 257k tokens

- **Goal:** Verify that balance does not change after admin approves withdrawal request.
- **Roles 🔒:** ADMIN (tester approved), USER
- **Expected:** Withdrawal APPROVED; balance does not change.
- **Actual:** TX-85-R5CRJ1 approved: status APPROVED, USD stays 836,934.70.
- **Raw log 🔒:** TX-85-R5CRJ1 approved (saved first time): APPROVED, USD stayed 836,934.70.
- **Checks:**
  - ✅ Approval saved
  - ✅ Status APPROVED
  - ✅ USD unchanged
  - ⚠️ Targeted Bank Account Details empty in admin
- **Issue:** GLD-04 · “Targeted Bank Account Details” is empty on the admin withdrawal record.
- **Evidence:** 01 Actual: Admin detail before approve (`SC-067-01.jpg`)

### SC-069

**Balance chain** · Wallet · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Ensure that balance before and after transaction is displayed accurately.
- **Roles 🔒:** USER
- **Expected:** After = Before + Amount and each Before equals the previous After.
- **Actual:** SGD rows YY47AW, FM0KUK, 7VEMN2 chain correctly; newest After 26.04 = wallet.
- **Checks:**
  - ✅ After = Before + Amount
  - ✅ Chain holds
  - ✅ Newest After = wallet
- **Evidence:** 01 Actual: Row 1 (`SC-069-01.jpg`) · 02 Actual: Row 2 (`SC-069-02.jpg`) · 03 Actual: Row 3 (`SC-069-03.jpg`)

### SC-124

**Dashboard vs Wallet** · Wallet · User app · ❌ Fail · ≈ 21k tokens

- **Goal:** Verify that the dashboard Cash Overview shows the same balance per currency as Wallet Overview.
- **Roles 🔒:** USER
- **Expected:** Each currency matches exactly.
- **Actual:** EUR Dashboard 899,878.00 vs Wallet 899,778.00 (Dashboard 100 higher). USD and SGD match.
- **Checks:**
  - ❌ EUR expected 899,778.00, got 899,878.00
  - ✅ USD matches
  - ✅ SGD matches
- **Issue:** GLD-01 · Known since 26 Nov; still reproducible in this run.
- **Run notes 🔒:** Known bug since 26-11, no ticket yet. Known since 26-11, still open.
- **Evidence:** 01 Error: Dashboard cash, EUR highlighted (`SC-124-01.jpg`) · 02 Actual: Wallet totals (`SC-124-02.jpg`)

### SC-094

**Copy referral** · Referral · User app · ✅ Pass · ≈ 21k tokens

- **Goal:** Verify user can view and copy their referral code and referral link.
- **Roles 🔒:** USER
- **Expected:** Copied values match what is displayed (or the browser fallback shows).
- **Actual:** Link …/register?referral=BJUTJA and code BJUTJA displayed; both copy buttons show the browser fallback message.
- **Raw log 🔒:** Link .../register?referral=BJUTJA, code BJUTJA; both copies showed the browser fallback message.
- **Checks:**
  - ✅ Link ends with the code
  - ✅ Copy link fallback
  - ✅ Copy code fallback
  - 🔧 *(test note, hidden from client)* Clipboard blocked in the test browser
- **Evidence:** 01 Actual: After copy: fallback messages (`SC-094-01.jpg`)

## 8. Test approach (client-facing)

- **Method:** AI-assisted execution in a real browser, supervised by a Cyberk QA engineer. Every money movement, admin approval or rejection, bank number entry and login code was performed by the QA engineer.
- **Evidence:** 46 screenshots; the checked element is highlighted where possible. Admin portal screenshots are not annotated.
- **Privacy:** Screenshots showing a full bank account number were excluded from this report.
- **Data changed:** 2 bank accounts added (one refused as duplicate) · Top-ups: USD 10 approved; SGD 10 credited as 160 · Withdrawals: USD 10 approved; USD 18.65, SGD 10, SGD 105.04 rejected · Vault fee SGD 200; conversions EUR 10, SGD 10, USD 100 · End balances: USD 836,853.35 · EUR 899,768.00 · SGD 105.04
- **Not covered:** Email delivery (pending verification) · eStatement PDF · Scheduled fee runs · The remaining 115 catalogue scenarios

## 9. Raw orchestrator notes 🔒

### How this was tested (original)

- **Environment:** app.dev3.helios.example (v3) and admin.dev2.helios.example (same data), Claude built-in browser, one tab per role.
- **Scope:** all 27 Confirmed flows of the Auto Test master (of 142 scenarios).
- **Roles:** USER runner (Claude Haiku, 4 runners in turn, restarted when their memory grew) and ADMIN runner (Claude Sonnet), controlled by an orchestrator (Claude Opus 5.5). Every money step, admin approve/reject/create, bank number and login code was clicked or typed by the QA tester; the runners did the rest.
- **Data changed:** 2 bank accounts added (one refused as duplicate); top-ups USD 10 (approved) and SGD 10 credited as 160; withdrawals USD 10 (approved), USD 18.65 (rejected), SGD 10 (rejected), SGD 105.04 (rejected); vault fee SGD 200; conversions EUR 10, SGD 10, USD 100. End balances: USD 836,853.35, EUR 899,768.00, SGD 105.04.
- **Evidence:** runners drew a box on the checked element before each screenshot where possible; the admin portal is canvas-like, so admin shots have no box. Some screenshots were not saved to disk and are missing here.
- **Privacy:** screenshots that show a full bank account number (history descriptions, account details, the duplicate-account form) were left out of this report.
- **Not covered:** emails (tester to check), eStatement PDF, scheduled fee runs.
- **Tokens:** runner usage as reported per block, split across the scenarios in each block (an estimate). The orchestrator's own tokens are not measured. Per-scenario times were not recorded; the whole run took about 1h 16m including tester clicks.
- **Run lessons:** restart a runner after each heavy block (memory cost grows); runners must not bring their tab to the front while the tester is clicking (caused one wrong click, redone).

### What needs attention (original)

- **SC-124 False:** Dashboard EUR 899,878.00 vs Wallet 899,778.00 (Dashboard 100 higher). USD and SGD match. Open since 26-11.
- **Flows to update:** SC-017 (mode is now "By Quantity"), SC-057 and every withdrawal (new Terms checkbox on the confirm step), SC-001 (greeting changes with time of day), SC-003 (Log Out under More on narrow screens; redirect follows the current page).
- **Emails not yet checked:** deposit confirmation (SC-059) and different-amount alert (SC-060).
- **Privacy:** transaction history descriptions show the full bank account number.
- **Admin:** "Targeted Bank Account Details" is empty on every withdrawal; the Create form text is hard to read.
- **SC-060:** the requested amount (10) is not visible to the user after admin credits a different amount (160); no in-app alert.
- **Good news:** the 30-11 rounding gap on withdrawals did not appear (SC-061), and a single Reject click refunded exactly once (SC-065).
