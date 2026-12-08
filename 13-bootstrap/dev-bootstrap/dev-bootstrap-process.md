---
type: process
tags: [bootstrap, setup, project-kickoff, developer, cto]
created-date: 2026-09-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình bootstrap dự án

**Người chịu trách nhiệm:** CTO (điều phối) + Team Asimov (thực thi)
**Cập nhật lần cuối:** 2026-09-06
**Trạng thái:** Nháp

## Why

### Vấn đề hiện tại

Sau khi proposal được ký, team thường mất **2–3 tuần đầu chỉ để setup**: tạo repo, cài framework, viết auth, setup database, tạo admin panel, vẽ ERD, viết API scaffold... Trong khi đó, client đã trả tiền và đang chờ thấy tiến độ thực sự.

Hậu quả: **tuần đầu của `BUILD` gần như không ra được feature nào có giá trị** — chỉ ra infrastructure. Client không thấy được gì. Team bị áp lực "không có gì để show".

### Giải pháp — Bootstrap Phase

Thay vì setup từng dự án từ con số 0, Bootstrap **đi tiếp từ concept** khách đã chơi thử lúc bidding. Bootstrap chạy ngay sau kick-off, song song với design trong `UNDERSTAND`, và xong trước ngày 7 khi `BUILD` bắt đầu. Xem vị trí của bước này trên [bản đồ dự án](../../02-about-handbook/delivery-map/delivery-map-process.md).

> **Mục tiêu:** Đến ngày 7, dự án đã có **50–80% infrastructure sẵn sàng**, đủ môi trường dev, staging, production — authentication chạy được, database có schema, admin panel hoạt động, API scaffold có, frontend kết nối được backend. Developer nhảy vào là code business logic ngay, không phải mất thêm 2 tuần setup.

### Tại sao giao cho CTO quản lý?

Bootstrap là công việc kỹ thuật thuần túy — không cần nhiều giao tiếp với client, cần quyết định nhanh về kiến trúc, cần người đủ tầm nhìn để setup đúng từ đầu. CTO là người phù hợp nhất để:
- Chọn tech stack, template, framework đúng với dự án
- Đảm bảo naming convention, folder structure nhất quán
- Giao việc và track progress mà không cần họp nhiều
- Bàn giao lại cho team với documentation đầy đủ

---

## Trigger

- Hợp đồng đã ký, kick-off đã xong
- Đã có bản nháp specs (PRD) sau kick-off. Specs chốt dần trong `UNDERSTAND`
- Concept từ lúc bidding đã có. Khách vào qua 6-day Design hoặc Source Code Rescue thì dựng từ platform core

## Thời gian mục tiêu

**3–5 ngày làm việc**, song song với design. Phải xong trước ngày 7.
Có nguy cơ trễ ngày 7 → CTO báo Anderson, đề xuất cắt bớt phạm vi.

---

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **CTO** | Giao task, review kết quả từng milestone, duyệt kiến trúc, bàn giao cho team |
| **Team Asimov** | Thực thi Bootstrap: nhận lại concept, dựng môi trường, code các module nền tảng |
| **PO** | Cung cấp PRD, trả lời câu hỏi về business logic khi cần |
| **Anderson** | Nhận báo cáo hoàn thành, không can thiệp vào chi tiết kỹ thuật |

---

## Steps

### Milestone 0 — Chuẩn bị (Ngày 1 sáng)

#### 0.0. Nhận lại concept từ lúc bidding: repo, phần đã chạy, những gì khách đã góp ý

**Ai làm:** Team Asimov · **Đầu ra:** Danh sách phần giữ lại và phần cần dựng thêm

#### 0.1. Đọc PRD/BRD, liệt kê các entity chính (User, Product, Order...)

**Ai làm:** CTO + Team Asimov · **Đầu ra:** Danh sách entities

#### 0.2. Chọn tech stack dứt khoát — không thay đổi sau bước này

**Ai làm:** CTO · **Đầu ra:** Tech stack document

#### 0.3. Tạo repository theo chuẩn ([dev-new-repo](../dev-new-repo/dev-new-repo-process.md))

**Ai làm:** Team Asimov · **Đầu ra:** Repo live trên GitHub

#### 0.4. Setup project từ concept, hoặc từ platform core nếu chưa có concept

**Ai làm:** Team Asimov · **Đầu ra:** App chạy được

#### 0.5. Dựng môi trường **dev, staging, production** và CI/CD deploy tự động lên từng môi trường

**Ai làm:** Team Asimov · **Đầu ra:** Mỗi lần merge, staging tự cập nhật

### Milestone 1 — Database & Architecture (Ngày 1–2)

#### 1.1. Vẽ **ERD** (Entity Relationship Diagram) — tất cả bảng, quan hệ, index

**Ai làm:** Team Asimov · **Đầu ra:** ERD file (dbdiagram.io hoặc tương đương)

#### 1.2. Review ERD với CTO — duyệt trước khi code

**Ai làm:** CTO · **Đầu ra:** ERD đã duyệt

#### 1.3. Viết **Database Schema** (migration files) từ ERD đã duyệt

**Ai làm:** Team Asimov · **Đầu ra:** Migration files commit

#### 1.4. Chạy migration thành công trên local

**Ai làm:** Team Asimov · **Đầu ra:** DB local có đầy đủ bảng

#### 1.5. Setup **seed data** tối thiểu — đủ để test

**Ai làm:** Team Asimov · **Đầu ra:** Seed script hoạt động

### Milestone 2 — Authentication (Ngày 2–3)

#### 2.1. Implement **Authentication** — Register / Login / Logout / Refresh Token

**Ai làm:** Team Asimov · **Đầu ra:** Auth API chạy được

#### 2.2. Setup **Role-based Access Control (RBAC)** — các role từ PRD

**Ai làm:** Team Asimov · **Đầu ra:** Middleware phân quyền hoạt động

#### 2.3. Test auth flow đầy đủ (happy path + error cases)

**Ai làm:** Team Asimov · **Đầu ra:** Auth tested, không có lỗi cơ bản

### Milestone 3 — Admin Panel (Ngày 3–4)

#### 3.1. Setup **Admin Panel** — CRUD cho các entity chính

**Ai làm:** Team Asimov · **Đầu ra:** Admin panel chạy được

#### 3.2. Admin có thể login, quản lý users, xem data

**Ai làm:** Team Asimov · **Đầu ra:** Admin flow hoạt động

#### 3.3. Review với CTO

**Ai làm:** CTO · **Đầu ra:** Duyệt hoặc feedback

### Milestone 4 — API Scaffold (Ngày 3–4)

#### 4.1. Viết **API scaffold** cho tất cả entity trong ERD — CRUD cơ bản

**Ai làm:** Team Asimov · **Đầu ra:** API endpoints tồn tại, trả về đúng format

#### 4.2. Setup **API documentation** (Swagger / Postman Collection)

**Ai làm:** Team Asimov · **Đầu ra:** Docs có thể share cho frontend/client

#### 4.3. Không cần có business logic — chỉ cần đúng contract (request/response shape)

**Ai làm:** Team Asimov · **Đầu ra:** Frontend có thể mock data từ API thật

### Milestone 5 — Frontend Foundation (Ngày 4–5)

#### 5.1. Setup frontend project, routing, layout chính

**Ai làm:** Team Asimov · **Đầu ra:** App frontend chạy được

#### 5.2. Kết nối frontend với backend — auth flow chạy end-to-end

**Ai làm:** Team Asimov · **Đầu ra:** Login từ UI → JWT → API hoạt động

#### 5.3. Setup các trang skeleton cho từng major feature (chỉ cần UI khung, chưa cần data thật)

**Ai làm:** Team Asimov · **Đầu ra:** Team frontend có thể làm việc ngay

### Milestone 6 — Documentation & Handover (Ngày 5)

#### 6.1. Cập nhật `README.md` — setup guide đầy đủ, ai clone về cũng tự chạy được

**Ai làm:** Team Asimov · **Đầu ra:** README hoàn chỉnh

#### 6.2. Viết **Architecture Decision Record (ADR)** — ghi lại mọi quyết định kiến trúc quan trọng và lý do

**Ai làm:** CTO · **Đầu ra:** ADR document

#### 6.3. Tạo **Environment Setup Guide** — `.env.example` đầy đủ, mô tả từng key

**Ai làm:** Team Asimov · **Đầu ra:** `.env.example` commit

#### 6.4. CTO review toàn bộ codebase — check naming, structure, patterns

**Ai làm:** CTO · **Đầu ra:** Review comment đã resolved

#### 6.5. Demo ngắn cho team (15 phút) — clone, chạy, xem flow

**Ai làm:** CTO · **Đầu ra:** Mọi developer biết cách chạy

#### 6.6. Thông báo PO: Bootstrap xong, sẵn sàng `BUILD`

**Ai làm:** CTO · **Đầu ra:** PO cập nhật lịch

---

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **ERD phải được duyệt trước khi viết schema** | Đổi ERD sau khi có data = migration đau đầu, data loss risk |
| **Không code business logic trong Bootstrap** | Bootstrap chỉ làm nền tảng. Business logic bắt đầu từ `BUILD` |
| **Tech stack không được thay đổi sau Milestone 0** | Đổi giữa chừng = làm lại từ đầu |
| **README phải đủ để người mới tự setup trong 30 phút** | Nếu phải hỏi = README chưa đủ |
| **Không Bootstrap quá 7 ngày** | Bootstrap kéo dài = scope quá lớn hoặc team thiếu năng lực. Cần escalate |
| **CTO phải review trước khi Handover** | Không để technical debt ngay từ ngày đầu |

## Checklist

- [ ] Repo tồn tại trên `github.com/Cyberk-Official/`, Private, đúng tên
- [ ] Nhánh `main` và `develop` đã có, Branch Protection đã bật
- [ ] ERD đã được CTO duyệt và lưu vào Wiki/README
- [ ] Database migrations chạy thành công từ migration files
- [ ] Auth (Register/Login/Logout/Refresh) hoạt động, có RBAC
- [ ] Admin panel CRUD được ít nhất 2 entity chính
- [ ] API scaffold đầy đủ cho tất cả entity trong ERD
- [ ] API Docs (Swagger/Postman) đã có và accessible
- [ ] Frontend chạy được, kết nối được backend, auth flow end-to-end
- [ ] `.env.example` đầy đủ, không thiếu key nào
- [ ] README: mô tả, tech stack, setup guide ≤ 30 phút
- [ ] ADR document ghi lại quyết định kiến trúc chính
- [ ] Đã demo cho team — mọi người tự clone + chạy được

## Exceptions

| Tình huống | Xử lý |
|------------|--------|
| Bootstrap > 7 ngày | CTO báo Anderson ngay, giải thích lý do, đề xuất scope trim |
| PRD chưa đủ rõ để vẽ ERD | CTO mở meeting với PO giải quyết trong 1h, không chờ |
| Tech stack client yêu cầu team chưa biết | CTO báo Anderson ngay — không tự quyết |
| Khách muốn xem tiến độ trong lúc Bootstrap | PO cho khách xem concept và design đang làm. Bootstrap là việc nội bộ, không cần kể chi tiết |

## Links

- [Cẩm nang Bootstrap — cách nghĩ & các quyết định quan trọng](./dev-bootstrap-handbook.md)
- [Tạo Repository mới](../dev-new-repo/dev-new-repo-process.md)
- [Internal Planning](../../05-product-owner/po-planning/planning-process.md)
- [Kick-off với khách: bước trước Bootstrap](../../05-product-owner/po-kick-off/kick-off-process.md)
- [Bản đồ dự án](../../02-about-handbook/delivery-map/delivery-map-process.md)
- [Onboarding developer mới vào dự án — sau Bootstrap](../../04-developer/dev-project-onboarding/dev-project-onboarding-process.md)
