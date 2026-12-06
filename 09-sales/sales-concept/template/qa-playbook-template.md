---
title: "[Ngành] Q&A Playbook — [Tên khách hoặc 'dùng chung']"
type: sales
tags: [templates, sales, qa-playbook, rehearsal]
domain: "[CEX / Launchpad / CRM / AI agent / ...]"
client: "[Tên khách, hoặc để trống nếu dùng chung cho cả ngành]"
author: "[Tên Sales]"
tech-reviewer: "[Principal dev]"
created-date: YYYY-MM-DD
updated-date: YYYY-MM-DD
status: Nháp
---

<!--
================================================================================
HƯỚNG DẪN SỬ DỤNG (XOÁ KHỐI NÀY KHI DÙNG)
================================================================================
1. Dùng ở bước REHEARSE của quy trình concept:
   handbook/09-sales/sales-concept/concept-process.md
2. Ngành đã có playbook trong ../example/ thì COPY bản đó, chỉ thêm Mục 7
   (câu hỏi riêng của khách). Ví dụ: ../example/cex-playbook.md.
3. Ngành chưa có: cho AI đóng vai CTO, compliance và nhà đầu tư của khách,
   đọc brief + client note, liệt kê câu hỏi họ sẽ hỏi. Team soạn câu trả lời.
4. Mỗi câu trả lời về tính năng phải ghi đúng một trạng thái:
   Có sẵn hôm nay / Trong kế hoạch build / Tích hợp.
5. Mục 3 (câu hỏi chung) giữ nguyên khi copy. Chỉ sửa khi có thông tin mới.
6. Chỉ ghi con số đã đo. Chưa đo thì ghi "mục tiêu thiết kế" và hứa đo trước khi ký.
7. Principal dev duyệt mọi câu trả lời kỹ thuật trước buổi tập.
8. Viết bằng tiếng Anh: đây là câu nói thẳng trong buổi gặp.
9. Không gửi playbook này cho khách. Playbook ngành có thể gửi broker
   sau khi bỏ Mục 7 và kiểm tra theo broker/AGENTS.md.
================================================================================
-->

# [Ngành] Q&A Playbook

*Version: [ngày]. For: [buổi gặp với khách X / dùng chung cho ngành].*

## 1. Positioning

**Who we serve:** [Khách nào hợp với Cyberk trong ngành này, và khách nào không]

**Opening line (use it early):**

> "[Một câu nói thẳng Cyberk là ai trong ngành này. Nếu đây là lần đầu Cyberk làm loại sản phẩm này, nói ra ngay, kèm lý do vì sao vẫn an toàn]"

**Selling points (3–4):**

1. **[Điểm 1]:** [một câu, có sự việc cụ thể]
2. **[Điểm 2]:** [...]
3. **[Điểm 3]:** [...]

## 2. How to answer

| Status | Meaning |
| --- | --- |
| **Available today** | In the platform now; can be demonstrated |
| **In build plan** | Delivered as part of the project scope |
| **Integration** | Delivered by connecting a third-party provider the client contracts with |

- Quote only numbers we have measured. Anything else is a design target, proven before signature.
- If you don't know: "We'll follow up in writing by [date]." Never improvise technical answers.
- Route technical deep-dives to the principal dev.

## 3. General questions

<!-- Câu mọi khách hay hỏi, tổng hợp từ các buổi gặp tháng 11/2026. Giữ nguyên khi copy.
     Giá luôn lấy từ marketing/services/, không ghi ở đây. -->

### About Cyberk

**Q: Tell me about Cyberk. What do you do?**
A: We're a product team in Vietnam. We take a product from idea to launch in about four weeks: design, build and go-live. Most of our work is Web3 (Solana, EVM), exchanges, trading bots and AI products.

**Q: Have you built something similar before?**
A: [Dự án gần nhất cùng loại, kèm số ngày làm. Kiểm tra NDA trước khi nêu tên. Chưa làm bao giờ thì dùng câu mở đầu ở Mục 1]

**Q: Who is the contracting entity?**
A: [Full legal name], registered in [country]. Other names you may see, such as ventures or joint ventures, are separate entities and not party to the contract.

**Q: How big is your team? Who would work on our project?**
A: [Số người và vai trò]. One product owner is your single point of contact from start to launch.

### Process and timeline

**Q: How long will it take?**
A: Our standard path is six days of design, three weeks of development, and launch on day 28. A mobile app usually adds one to two months. Larger scopes are split into phases.

**Q: How do you keep us updated?**
A: A written report and a live demo every day.

**Q: What happens if we change the scope?**
A: Every change goes through a feature request: we log it, assess the impact, quote it, and you approve before we build. Large changes move to the next phase.

**Q: What support do we get after launch?**
A: The team is on call for the first 24 hours after launch, and bugs are fixed free for 30 days. After that, we offer monthly support plans.

### Price and contract

**Q: How much will it cost?**
A: It depends on scope, so we don't quote in a first meeting. We'll send a written proposal after we agree on scope. Is there a budget range you're working with?

**Q: Fixed price or a monthly team?**
A: Fixed price when the scope is clear: faster and easier to control. A monthly team when the scope will keep changing.

**Q: Who owns the code and IP?**
A: You own all code, infrastructure and design files. We sign an NDA.

### Technical

**Q: What's your tech stack, and why?**
A: We pick the stack for your problem and your running costs at launch, with a clear upgrade path as you grow.

**Q: How does it perform under load?**
A: [Chỉ nói con số đã đo. Chưa đo: "That's our design target. We'll send a load-test report before signature."]

**Q: What's your disaster recovery plan?**
A: We'll share the failover runbook and the infrastructure diagram. RPO and RTO are design targets, confirmed in a DR drill before go-live.

**Q: How do you handle security?**
A: Security checks at every stage, no custody of private keys on our side, and an independent penetration test before launch.

**Q: Can you integrate with [provider]?**
A: Yes, any provider with an API. You contract with the provider directly; we build the integration.

**Q: You don't have [feature] yet, right?**
A: Correct, not today. It's [in our build plan / an integration], and we estimate [time].

### Closing

**Q: What do you need from us to get started?**
A: Your brief or PRD, access to any existing code, one contact on your side, and your target launch date.

**Q: Why should we pick you over a bigger company?**
A: Speed, design and development in one team, our AI agent system, and you work directly with the people building your product.

**Q: What are the next steps?**
A: [Ai làm gì, gửi gì, trước ngày nào. Luôn chốt lịch buổi proposal có ngày cụ thể]

## 4. Architecture at a glance

- [3–5 gạch đầu dòng: thành phần chính, hạ tầng, những gì nằm ngoài hệ thống (nhà cung cấp bên thứ ba)]

## 5. Q&A by topic

<!-- Mỗi chủ đề 3–8 câu. Chủ đề gợi ý: lõi sản phẩm · hiệu năng · DR và hạ tầng ·
     bảo mật và tuân thủ · tích hợp · roadmap · chi phí, SLA, hợp đồng -->

### 5.1 [Chủ đề]

**Q: [Câu khách sẽ hỏi, viết đúng giọng của khách]**
A: [Câu trả lời 2–4 câu, nói được trong 30 giây]
*Status: Available today / In build plan / Integration.*

**Q: [...]**
A: [...]
*Status: [...]*

### 5.2 [Chủ đề]

## 6. Phrases to avoid

| Don't say | Say instead |
| --- | --- |
| "We've done this for clients under NDA" (khi không chứng minh được) | State the status: available today, in build plan, or integration |
| "We handle [X] per second" (khi chưa đo) | "We size for [X] and prove it in a load test before signature" |
| [...] | [...] |

## 7. Questions specific to this client

<!-- Chỉ có trong bản dùng cho một khách. Lấy từ brief, client note (mục Chỗ còn trống)
     và câu hỏi AI mô phỏng theo vai của khách. -->

| Who asks | Question | Our answer | Status / owner |
| --- | --- | --- | --- |
| [CTO / compliance / investor / founder] | [...] | [...] | [Sales / principal dev] |

## 8. Facts to fill before the meeting

- Contracting entity: [full legal name], registered in [country], registration number [number]
- Team size for this project: [number] engineers plus a project lead
- Warranty and support after go-live: [lấy từ `marketing/services/`]
- Prices: chỉ lấy từ `marketing/services/`, không ghi vào playbook
