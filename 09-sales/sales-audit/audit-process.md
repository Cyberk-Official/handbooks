---
type: sales
tags: [sales, process, client-audit, broker, lead]
created-date: 2026-12-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình audit khách mới

**Người chịu trách nhiệm:** Sales
**Cập nhật lần cuối:** 2026-12-06
**Trạng thái:** Nháp

## Why

Mỗi concept Cyberk làm cho khách tốn khoảng $450 token và 24 giờ của một principal dev. Audit giúp biết khách có thật, có tiền và thật sự muốn build trước khi bỏ công đó, quyết định buổi gặp đầu tiên có demo hay không, và chỉ ra những gì còn phải hỏi khách.

Đây là bước đầu tiên của [Quy trình bán hàng](../sales-process/sales-process.md).

## Trigger

- Broker giới thiệu một khách mới.
- Khách tự liên hệ Cyberk qua website, Telegram hoặc người quen.

---

## Flow

```mermaid
flowchart LR
    A["SEARCH"] --> B["ASK"]
    B --> C["RATE"]

    style A fill:#4dabf7,stroke:#333,color:#fff
    style B fill:#ffa94d,stroke:#333,color:#fff
    style C fill:#69db7c,stroke:#333,color:#000
```

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **Sales** | Chạy cả 3 bước. Ghi kết quả vào tab Audit và client note |
| **AI (deep research)** | Tra thông tin công khai theo prompt mẫu, đọc brief của khách, trả về kèm link nguồn. Dựng bản nháp client note |
| **Broker** | Cho biết cảm nhận về khách và những điều không có trên mạng |
| **Anderson** | Duyệt hạng A (trước khi làm concept) và hạng C (trước khi từ chối khách) |

---

## Steps

### 1. SEARCH — Tra thông tin công khai

**Ai làm:** Sales, AI · **Đầu ra:** Ghi chú 4 nhóm, mỗi kết luận kèm link nguồn · **Timeline:** 20 phút

- cho AI chạy deep research với tên công ty, tên người liên hệ, website. Sales đọc lại và kiểm tra 4 nhóm: pháp nhân, tiền, ý định build, lịch sử với Cyberk (`clients/`, `invoices/`)

### 2. ASK — Xin brief và hỏi người biết khách

**Ai làm:** Sales, Broker · **Đầu ra:** Brief của khách. Ý kiến của broker hoặc câu trả lời của khách · **Timeline:** Trong ngày

- xin project brief hoặc PRD trong nhóm chat chung với khách, để làm đầu vào cho research. Khách từ broker thì hỏi riêng broker cảm nhận và có nên làm demo không. Khách tự đến thì hỏi khách 2–3 câu về timeline, người ra quyết định và ngân sách dự kiến

### 3. RATE — Chấm MEDDIC, xếp hạng và quyết định demo

**Ai làm:** Sales, Anderson duyệt · **Đầu ra:** Một dòng trong tab Audit của sheet [Cyberk Overviews](https://docs.google.com/spreadsheets/d/1LltPRDfQwDAtt2BiXZrYwWxB_6GJZ9I6Fkrd2fqynZ4/edit). Client note trong `clients/<Tên>.md` · **Timeline:** Trong ngày nhận lead

- chấm MEDDIC sơ bộ, mỗi ô ghi Biết / Đoán / Chưa biết. Xếp hạng A/B/C, xếp nhóm khách, chọn demo: build mới, dùng bản dựng sẵn, hoặc không demo. Gửi Anderson duyệt nếu là hạng A hoặc C

Các cột của tab Audit: Ngày · Lead · Nguồn (broker nào) · Pháp nhân · Tiền · Ý định build · Lịch sử với Cyberk · Ý kiến broker · Nhóm khách · MEDDIC (số ô đã Biết / 6) · Hạng · Demo · Người audit · Link client note.

Client note là báo cáo audit lưu trong hồ sơ khách ở `clients/<Tên>.md`, gồm: kết luận, thông tin công khai kèm nguồn, brief, ý kiến broker, bảng MEDDIC, danh sách chỗ còn trống. Chỗ trống là đầu vào để soạn câu hỏi SPIN ở bước CONCEPT. Mẫu: [Client audit report template](./template/client-audit-report-template.md).

📝 TODO: Anderson tạo tab Audit với các cột trên, hoặc chỉnh lại danh sách cột.

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| Chỉ dùng thông tin công khai, về công ty và vai trò kinh doanh của người liên hệ. Không tra đời tư | Audit để quyết định có đầu tư công sức không, không phải để điều tra con người |
| Mỗi kết luận trong tab Audit kèm link nguồn | Người khác đọc lại phải kiểm chứng được. Kết luận không có nguồn thì coi như chưa biết |
| Giới hạn 30 phút cho SEARCH và RATE | Audit để lọc, không phải để viết báo cáo. Quá 30 phút mà vẫn không rõ thì xếp hạng B và hỏi thêm ở buổi gặp |
| Không gửi kết quả audit cho broker hay khách | Tab Audit chứa nhận định về khách. Lộ ra thì mất lòng cả khách lẫn broker |
| Lead bị loại vẫn ghi vào tab Audit | Biết được vì sao loại, và broker nào thường gửi lead tốt |
| Không làm concept khi chưa có hạng A được Anderson duyệt | Concept là khoản đầu tư thật. Một người quyết thì không bị làm trùng hay làm thừa |
| Ô MEDDIC nào không có nguồn thì ghi Chưa biết, không đoán thành Biết | Ô Chưa biết là câu hỏi cho buổi gặp. Đoán thành Biết thì câu hỏi đó biến mất, và Cyberk bước vào PROPOSE mà không biết ai quyết |
| Xin brief với lý do thật, không hứa demo | Concept là bất ngờ của buổi gặp đầu tiên. Xin brief để chuẩn bị là lý do đủ thật |

---

## Exceptions

| Tình huống | Hành động |
|-----------|----------|
| Founder ẩn danh, phổ biến với dự án Web3 | Kiểm tra dấu vết on-chain (ví treasury, lịch sử dự án trước), hỏi broker. Không đủ thì xếp hạng B, hỏi thêm ở buổi gặp |
| Khách đã từng làm với Cyberk | Xem lịch sử thanh toán trong `invoices/` và hồ sơ trong `clients/`. Bỏ qua bước SEARCH nếu thông tin đã có |
| Khách cần gặp ngay trong ngày | Làm SEARCH rút gọn 10 phút (pháp nhân và tiền). Không làm concept, buổi gặp đi theo nhánh không demo |
| Khách chưa có brief | Hỏi khách 4–5 câu ngắn trong nhóm chat. AI dựng brief nháp từ câu trả lời, khách xác nhận lại |
| Chưa có nhóm chat chung với khách | Xin brief qua broker, hoặc nhắn trực tiếp người liên hệ |
| Broker không muốn nhận xét về khách | Ghi lại, dựa vào SEARCH. Không ép broker |
| Thông tin công khai mâu thuẫn nhau | Ghi cả hai nguồn vào tab Audit, hỏi lại broker hoặc hỏi khách ở buổi gặp |
| Yêu cầu nằm ngoài dịch vụ của Cyberk | Xếp hạng C, cảm ơn và dừng. Nếu biết, giới thiệu khách sang đơn vị phù hợp |

---

## Checklist

- [ ] **SEARCH:** đã kiểm tra pháp nhân, tiền, ý định build, lịch sử với Cyberk. Mỗi kết luận có link nguồn
- [ ] **ASK:** đã có brief của khách. Đã có ý kiến broker về khách và về việc làm demo, hoặc câu trả lời của khách
- [ ] **RATE:** đã chấm MEDDIC, có hạng, nhóm khách và quyết định demo trong tab Audit. Client note đã có trong `clients/`. Hạng A hoặc C đã được Anderson duyệt

---

## Links

- Cách tra, cách xin brief, cách chấm MEDDIC, cách xếp hạng: [Sổ tay audit khách mới](./audit-handbook.md)
- Mẫu báo cáo: [Client audit report template](./template/client-audit-report-template.md)
- Cấu trúc hồ sơ khách: `clients/metadata.md`
- Bước tiếp theo: [Quy trình làm concept cho khách](../sales-concept/concept-process.md)
