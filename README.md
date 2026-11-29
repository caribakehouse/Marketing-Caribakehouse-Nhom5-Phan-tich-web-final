# Cari Bakehouse – Báo cáo KPI và AI Agent phân tích (n8n)

Bài tập lớn môn Internet Marketing. Dự án marketing cho tiệm bánh **Cari Bakehouse**, chạy từ 26/10/2026, trên 3 kênh: website caribakehouse.vn, Facebook Cari Bakehouse, TikTok cari.bakehouse.hn.

## Link nộp bài

| Nội dung | Link |
|---|---|
| Báo cáo Looker Studio (dữ liệu cập nhật tự động) | https://datastudio.google.com/reporting/d417b5d0-ae8d-4cba-a271-09b16a4fe2e4 |
| Google Sheets dữ liệu KPI | https://docs.google.com/spreadsheets/d/1-fp7YVqdpuy8x3F447lUHJ5C6pMRhuKD6bqLmsEWaFM/edit?usp=sharing |
| Workflow n8n (2 agent: tư vấn khách và phân tích, đề xuất) | `cari-bakehouse-agent.json` trong repo này |

## Gồm những gì

| Thư mục / file | Nội dung |
|---|---|
| `skills-goc/` | 10 skill marketing nguyên bản từ [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (giấy phép MIT, kèm `LICENSE`) |
| `skills/` | 10 skill đã dịch và rút gọn sang tiếng Việt, bám theo cấu trúc bản gốc, chỉnh cho Cari Bakehouse; đây là bản agent dùng thật |
| `prompts/system-message.md` | Prompt (System Message) của AI Agent |
| `n8n-code-tool/` | Công cụ `tra_cuu_skill` gồm toàn bộ 10 skill, và script tạo ra nó |
| `cari-bakehouse-agent.json` | File workflow n8n đã xuất (không chứa mật khẩu hay API key) |
| `data-mau/kpi.csv` | Mẫu dữ liệu KPI xuất từ tab KPI trong Google Sheets |

## Cách hoạt động

1. Dữ liệu từ GA4, Search Console (tự động) và Facebook, TikTok, đơn hàng (nhập vào Google Sheets) được gom vào bảng KPI (19 KPI, có mục tiêu và thực tế). Looker Studio đọc bảng này để hiển thị báo cáo.
2. Workflow n8n: kích hoạt (chat hoặc theo lịch) → đọc tab KPI trong Google Sheets → gom thành một danh sách → AI Agent.
3. AI Agent so từng KPI với mục tiêu, chọn skill phù hợp cho KPI chưa đạt, gọi công cụ `tra_cuu_skill` để lấy hướng dẫn, rồi trả lời 4 mục: **Đánh giá chung; So với mục tiêu; Nguyên nhân; Biện pháp**. Mỗi nguyên nhân và biện pháp ghi rõ dựa trên skill nào.
4. Kết quả được ghi vào tab PhanTich trong Google Sheets và hiển thị trong báo cáo Looker Studio.

## 10 skill đang dùng và gắn với KPI nào

| Skill | Dùng để phân tích | KPI liên quan |
|---|---|---|
| `analytics-tracking` | Cài và kiểm tra đo lường (GA4, UTM) | T1, T6, M1, M4 |
| `seo-audit` | Lưu lượng tìm kiếm tự nhiên, tìm kiếm thương hiệu | T7, M6 |
| `social-content` | Nội dung và lịch đăng Facebook, TikTok | T2, T3, T4, T5, M2, M5 |
| `copywriting` | Tiêu đề, caption, lời kêu gọi | T8, B1, B4 |
| `content-strategy` | Trụ cột và chủ đề nội dung | T3, T4, M3 |
| `page-cro` | Chuyển đổi trên website | B1, B4, M1 |
| `marketing-psychology` | Tâm lý mua hàng, bằng chứng xã hội | B1, B6 |
| `pricing-strategy` | Giá, combo, khuyến mãi | B2, B3 |
| `launch-strategy` | Ra mắt bánh mới, chiến dịch | T5, B1 |
| `paid-ads` | Quảng cáo trả phí | T8, B1, B2 |

Nguồn: bản gốc tiếng Anh để nguyên trong `skills-goc/`, tác giả Corey Haines, giấy phép MIT. Bản trong `skills/` là bản dịch và rút gọn từ bản gốc, bỏ phần dành riêng cho SaaS và gắn với KPI của tiệm. Khung 4 mục của báo cáo nằm trong `prompts/system-message.md`.

## Cách chạy lại agent trong n8n

1. Tạo workflow, nhập file `n8n/workflow.json` (Import from file), hoặc tự dựng: Chat Trigger → Google Sheets (đọc tab KPI) → Aggregate → AI Agent.
2. Trong AI Agent: dán `prompts/system-message.md` vào Options → System Message; gắn Chat Model.
3. Thêm Code Tool tên `tra_cuu_skill`, ngôn ngữ JavaScript, dán nội dung `n8n-code-tool/TRA_CUU_SKILL.js`; Description lấy trong `n8n-code-tool/DANH-SACH.md`.
4. Gắn tài khoản Google Sheets và API của mô hình AI của bạn (file workflow không chứa thông tin đăng nhập).
5. Bấm chat, gõ "Phân tích KPI" để chạy.
6. Muốn sửa skill: sửa `skills/<tên>/SKILL.md` rồi chạy `python3 n8n-code-tool/tao_tra_cuu_skill.py`, dán lại vào Code Tool.
