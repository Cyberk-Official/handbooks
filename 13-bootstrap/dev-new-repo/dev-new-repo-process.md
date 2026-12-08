---
type: process
tags: [github, repository, setup, developer]
created-date: 2026-09-06
updated-date: 2026-12-08
author: anderson
status: Nháp
---

# Quy trình tạo repository mới

**Người chịu trách nhiệm:** PO dự án (tạo repo) + Developer (setup local)
**Cập nhật lần cuối:** 2026-09-06
**Trạng thái:** Nháp

## Why

Mỗi dự án tại Cyberk bắt đầu bằng một repository. Tạo sai cấu trúc từ đầu — tên không chuẩn, thiếu nhánh `develop`, thiếu `.gitignore` — gây lộn xộn về sau rất khó sửa. Trang này chuẩn hóa quy trình để mọi repo của Cyberk nhất quán ngay từ ngày đầu.

## Trigger

- Dự án mới ký hợp đồng và cần khởi động
- Tách module lớn thành repo riêng
- Tạo repo phục vụ internal tool / automation

## Roles

| Vai trò | Chịu trách nhiệm gì |
|---------|---------------------|
| **PO / Tech Lead** | Quyết định tên repo, visibility, team permission |
| **Developer (người tạo)** | Thực hiện các bước tạo và cấu hình trên GitHub |
| **Mọi Developer** | Clone, setup local, chạy được trên máy mình |

## Steps

### Phần A — Tạo Repository trên GitHub

#### 1. Đặt tên repo

**Ai làm:** PO / Tech Lead · **Đầu ra:** Tên repo đã chốt

- theo quy ước `[client]-[project]` (VD: `orion-backend`, `helios-mobile`). Dùng kebab-case, không dùng camelCase hay underscore.

#### 2. Tạo repo

**Ai làm:** Developer · **Đầu ra:** Repo tồn tại trên GitHub

- Tạo repo trên GitHub tại `github.com/Cyberk-Official/` — **Private** mặc định. Không tạo repo Public trừ khi đã được Anderson duyệt.

#### 3. Cấu hình Repository Settings

**Ai làm:** Developer · **Đầu ra:** Settings đã đúng chuẩn

- (xem chi tiết ở Bước 3 của handbook)

#### 4. Khởi tạo nhánh chuẩn

**Ai làm:** Developer · **Đầu ra:** 2 nhánh đã tồn tại

- tạo `main` (production) và `develop` (integration). Set `develop` làm default branch.

#### 5. Thêm `.gitignore`

**Ai làm:** Developer · **Đầu ra:** `.gitignore` commit đầu tiên

- chọn đúng ngôn ngữ/framework. Bổ sung thêm các entry đặc thù dự án.

#### 6. Tạo `README.md` khởi đầu

**Ai làm:** Developer · **Đầu ra:** README commit đầu tiên

- theo template chuẩn (xem example). Tối thiểu: mô tả dự án, tech stack, hướng dẫn setup local.

#### 7. Thêm `AGENTS.md`

**Ai làm:** Developer · **Đầu ra:** AGENTS.md commit đầu tiên

- (nếu dự án có AI agent làm việc) — quy tắc cho AI agents trong repo này.

#### 8. Cấu hình Branch Protection Rules

**Ai làm:** Developer · **Đầu ra:** Không ai push thẳng được vào main

- Cấu hình Branch Protection Rules cho nhánh `main` và `develop`

#### 9. Add team members

**Ai làm:** PO / Tech Lead · **Đầu ra:** Mọi người vào được

- thêm đúng nhân sự vào repo với đúng permission level

#### 10. Thông báo team

**Ai làm:** PO · **Đầu ra:** Team nhận thông báo

- Thông báo team qua Telegram — gửi link repo, mô tả ngắn, ai làm gì

### Phần B — Setup Local (mỗi Developer)

#### 1. `git clone [repo-url]` và `cd [project-name]`

**Ai làm:** Developer · **Đầu ra:** Code về máy

#### 2. Copy `.env.example` → `.env`, điền giá trị thật (lấy từ PO hoặc 1Password)

**Ai làm:** Developer · **Đầu ra:** `.env` đã đủ key

#### 3. Cài dependencies (`npm install` / `bun install` / `pip install`...)

**Ai làm:** Developer · **Đầu ra:** Dependencies installed

#### 4. Chạy dự án lần đầu, xác nhận không có lỗi

**Ai làm:** Developer · **Đầu ra:** App chạy được trên local

#### 5. Tạo nhánh cá nhân đầu tiên từ `develop`, commit nhỏ để test flow

**Ai làm:** Developer · **Đầu ra:** Đã biết workflow Git

## Rules

| Quy tắc | Lý do |
|---------|-------|
| **Tên repo dùng kebab-case** (`orion-backend`, không phải `RelmoBackend`) | Nhất quán, dễ tìm kiếm, tránh lỗi case-sensitive trên Linux server |
| **Mặc định Private** — không Public trừ khi có lệnh | Bảo vệ code và thông tin client |
| **Không push thẳng vào `main`** — mọi thay đổi qua PR | Đảm bảo code review, tránh bug lên production |
| **`develop` là default branch** | Developer clone về mặc định ở nhánh đúng, không phải main |
| **`.env` không bao giờ commit** — phải trong `.gitignore` từ ngày đầu | Tránh lộ secrets lên GitHub |
| **README tối thiểu phải có setup guide** | Người mới vào dự án tự setup được mà không cần hỏi |

## Checklist

**Sau khi tạo xong, kiểm tra:**
- [ ] Tên repo đúng quy ước `[client]-[project]`, kebab-case
- [ ] Repo để **Private**
- [ ] Có nhánh `main` và `develop`, `develop` là default
- [ ] `.gitignore` đã có và commit
- [ ] `.env` **không** có trong git (phải có `.env.example` thay thế)
- [ ] `README.md` có đủ: mô tả, tech stack, setup guide
- [ ] Branch Protection bật cho `main` (ít nhất require PR)
- [ ] Team members đã được add với đúng permission
- [ ] Team đã nhận thông báo qua Telegram

## Exceptions

| Tình huống | Xử lý |
|------------|--------|
| Client yêu cầu repo Public | Hỏi Anderson trước khi tạo. Không tự quyết |
| Tech Lead muốn dùng org khác (không phải `Cyberk-Official`) | Thảo luận với Anderson |
| Không có `.env.example` từ template cũ | Tự tạo, liệt kê tất cả key cần thiết (để trống giá trị) |

## Links

- [Cẩm nang tạo repo — cách nghĩ & tốt/tồi](./dev-new-repo-handbook.md)
- [Quy chuẩn quản lý source code và Git](../../04-developer/dev-source-code-git/dev-source-code-git-policy.md) — nguồn chính thức cho tên branch, commit message, quy tắc PR và tag release
- [Ví dụ tốt — mẫu README, .gitignore, cấu trúc folder](./dev-new-repo-example.md)
- [Onboarding dự án cho Developer](../../04-developer/dev-project-onboarding/dev-project-onboarding-process.md)
- [Board Create — PO khởi tạo board sau khi có repo](../../05-product-owner/po-board-create/board-create-process.md)
