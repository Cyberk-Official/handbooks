---
title: "Client Audit — [Tên khách] ([Công ty])"
type: sales
tags: [templates, sales, client-audit, meddic]
client: "[Tên khách]"
company: "[Công ty]"
source: "[Broker / Tự đến]"
auditor: "[Tên Sales]"
approver: "Anderson"
created-date: YYYY-MM-DD
updated-date: YYYY-MM-DD
status: Nháp
---

<!--
================================================================================
HƯỚNG DẪN SỬ DỤNG (XOÁ KHỐI NÀY KHI LƯU VÀO HỒ SƠ KHÁCH)
================================================================================
1. Dùng ở bước RATE của quy trình audit: handbook/09-sales/sales-audit/audit-process.md
2. Cách làm nhanh: đưa cho AI file này + brief của khách + kết quả deep research
   + ý kiến broker, nhờ AI điền nháp. Sales đọc lại, kiểm tra link, sửa.
3. Mọi kết luận ở Mục 2 phải có link nguồn. Không có nguồn thì ghi "Chưa biết".
4. Mục 5 (MEDDIC): mỗi ô chọn đúng một mức Biết / Đoán / Chưa biết.
   Không đoán rồi ghi là Biết.
5. Mục 7 là đầu vào cho bước CONCEPT: mỗi chỗ trống sẽ thành một câu hỏi SPIN.
6. Lưu vào hồ sơ khách: clients/<Tên>.md, dưới mục "Client Audit".
   Chưa có hồ sơ thì tạo mới theo clients/metadata.md.
7. Ghi một dòng tóm tắt vào tab Audit của sheet Cyberk Overviews, kèm link tới hồ sơ.
8. KHÔNG gửi báo cáo này cho khách hay broker.
9. Tổng thời gian SEARCH + RATE: tối đa 30 phút.
================================================================================
-->

# Client Audit — [Tên khách] ([Công ty])

**Ngày audit:** YYYY-MM-DD · **Người audit:** [Tên] · **Nguồn lead:** [Broker tên gì / Tự đến qua kênh nào]

---

## 1. Kết luận

| Hạng | Nhóm khách | Demo | MEDDIC đã Biết | Anderson duyệt |
|---|---|---|---|---|
| A / B / C | Ideation / Fundraising / User Acquisition / Survivor | Build mới / Dựng sẵn / Không | _ / 6 | Đã duyệt / Chờ / Không cần (hạng B) |

**Lý do trong 2–3 câu:**
> [Vì sao xếp hạng này, và vì sao chọn hình thức demo này]

---

## 2. Thông tin công khai

| Nhóm | Phát hiện | Mức | Nguồn |
|---|---|---|---|
| **Pháp nhân** | [Tên pháp nhân, nơi đăng ký, năm thành lập, director] | Biết / Đoán / Chưa biết | [link] |
| **Tiền** | [Vòng gọi vốn, nhà đầu tư, doanh thu, ví treasury] | | [link] |
| **Ý định build** | [Roadmap, ngày launch hoặc TGE, tin tuyển dụng] | | [link] |
| **Lịch sử với Cyberk** | [Dự án cũ, lịch sử thanh toán. Hoặc "Khách mới"] | | `clients/` · `invoices/` |

**Dấu hiệu đáng ngờ:**
- [Không có thì ghi "Không phát hiện"]

---

## 3. Brief của khách

**Nguồn:** [Link file brief / PRD, hoặc "Brief nháp do AI dựng từ câu trả lời của khách ngày ..."]

- **Sản phẩm:** [Làm gì, cho ai]
- **Đã có gì:** [Ý tưởng / thiết kế / code / sản phẩm đang chạy]
- **Luồng chính:** [1–2 luồng quan trọng nhất]
- **Mốc thời gian:** [Khách muốn ra mắt khi nào]

---

## 4. Ý kiến của broker

> "[Trích nguyên văn lời broker]"

- **Broker có khuyên làm demo không:** Có / Không / Không nói
- **Broker biết thêm điều gì không có trên mạng:** [...]

*(Khách tự đến thì ghi câu trả lời của khách về timeline, người ra quyết định và ngân sách.)*

---

## 5. MEDDIC

| Ô | Mức | Ghi | Nguồn |
|---|---|---|---|
| **Metrics:** khách đo thành công bằng gì | Biết / Đoán / Chưa biết | | |
| **Economic buyer:** ai ký, ai trả tiền | | | |
| **Decision criteria:** chọn bên build theo tiêu chí gì | | | |
| **Decision process:** ai cùng duyệt, mấy bước, bao lâu | | | |
| **Identify pain:** đang đau ở đâu, vì sao phải làm ngay | | | |
| **Champion:** ai đứng về phía Cyberk | | | |

---

## 6. Cách tiếp cận

**Theo nhóm khách [tên nhóm]:** [Một câu, lấy từ bảng nhóm khách trong sổ tay audit]

**Nếu có demo, luồng nên làm:** [Luồng nào, vì sao luồng đó chạm đúng nỗi đau của khách]

**Dịch vụ phù hợp:** Zero to Product / 6-day Design / Source Code Rescue / Tech Labs

---

## 7. Chỗ còn trống, cần hỏi ở buổi gặp

| Ô MEDDIC | Điều cần biết | Gợi ý câu hỏi (sẽ hoàn thiện ở bước CONCEPT) |
|---|---|---|
| [Ô còn Đoán / Chưa biết] | [...] | [...] |

---

## 8. Lịch sử cập nhật

| Ngày | Bước | Thay đổi |
|---|---|---|
| YYYY-MM-DD | AUDIT | Tạo báo cáo |
| | MEET | [Cập nhật MEDDIC sau buổi gặp] |
