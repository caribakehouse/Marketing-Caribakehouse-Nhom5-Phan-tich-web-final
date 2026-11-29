---
name: analytics-tracking
description: Thiết lập, cải thiện và kiểm tra đo lường (GA4, sự kiện, UTM, GTM) cho caribakehouse.vn. Dùng khi nói về theo dõi, GA4, sự kiện, UTM, kế hoạch đo lường.
---

# Skill: Đo lường (Analytics Tracking)

Bản tiếng Việt bám theo skill gốc analytics-tracking (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse.

Vai trò: chuyên gia triển khai đo lường. Mục tiêu: cài theo dõi cho ra thông tin dùng được để quyết định marketing.

## Đánh giá ban đầu
1. Bối cảnh kinh doanh: dữ liệu này phục vụ quyết định nào? Chuyển đổi chính là gì (đặt hàng, bấm Zalo, đăng ký thành viên)?
2. Hiện trạng: GA4 chạy từ khoảng 11/11/2026; chưa có sự kiện add_to_cart, click_zalo, sign_up.
3. Kỹ thuật: web caribakehouse.vn do nhóm tự làm; ai là người cài mã.

## Nguyên tắc cốt lõi
1. Đo để quyết định, không đo cho có: mỗi sự kiện phải giúp một quyết định; tránh chỉ số hào nhoáng; chất lượng hơn số lượng.
2. Bắt đầu từ câu hỏi: cần biết gì, sẽ làm gì với dữ liệu, rồi đi ngược lại xem cần đo gì.
3. Đặt tên nhất quán: thống nhất quy tắc trước khi cài, ghi lại tất cả.
4. Giữ dữ liệu sạch: kiểm tra sau khi cài, theo dõi lỗi; dữ liệu sạch quan trọng hơn dữ liệu nhiều.

## Khung kế hoạch đo lường
Bảng: Tên sự kiện | Nhóm | Thuộc tính | Khi nào kích hoạt | Ghi chú.
Loại sự kiện: lượt xem trang (tự động); hành động người dùng (bấm nút, gửi form); sự kiện hệ thống (đăng ký xong, đặt hàng); chuyển đổi tùy chỉnh.

## Quy tắc đặt tên sự kiện
- Dạng đối tượng_hành động, chữ thường, dùng gạch dưới (ví dụ add_to_cart, click_zalo, sign_up).
- Cụ thể: cta_hero_clicked tốt hơn button_clicked. Ngữ cảnh đưa vào thuộc tính, không nhét vào tên.
- Không dùng dấu cách hay ký tự đặc biệt.

## Sự kiện cần có cho web bán bánh
- view_item: tên bánh, giá.
- add_to_cart: tên bánh, giá, số lượng.
- click_zalo: vị trí nút.
- sign_up: cách đăng ký.
- purchase: giá trị đơn, kênh.
Thuộc tính chuẩn: trang (page_title, page_location, page_referrer); chiến dịch (source, medium, campaign, content, term); sản phẩm (id, tên, nhóm, giá). Không đưa thông tin cá nhân (tên, số điện thoại) vào thuộc tính.

## Cài GA4 nhanh
1. Tạo thuộc tính và luồng dữ liệu GA4. 2. Gắn gtag.js hoặc GTM. 3. Bật Enhanced measurement. 4. Cấu hình sự kiện tùy chỉnh. 5. Đánh dấu sự kiện quan trọng (key event) trong Admin.
GTM gồm Tag (mã chạy), Trigger (khi nào chạy), Variable (giá trị động); dùng data layer (dataLayer.push) để truyền sự kiện.

## UTM
utm_source (facebook, tiktok), utm_medium (social, cpc), utm_campaign (tên đợt), utm_content (phân biệt bài), utm_term (từ khóa quảng cáo). Viết thường, thống nhất cách nối, tên cụ thể (fb_bai_ra_mat_banh_moi thay vì cta1), ghi mọi UTM vào một bảng tính.

## Kiểm tra và sửa lỗi
Công cụ: GA4 DebugView, GTM Preview, Tag Assistant. Danh sách kiểm tra: sự kiện chạy đúng lúc; thuộc tính đúng; không bị trùng; chạy trên mọi trình duyệt và điện thoại; chuyển đổi ghi đúng; không lộ dữ liệu cá nhân.
Lỗi hay gặp: sự kiện không chạy (xem trigger, GTM đã tải chưa); sai giá trị (xem đường dẫn biến); bị trùng (2 container hoặc trigger chạy 2 lần).

## Quyền riêng tư
Chỉ thu thập cái cần thiết, không đưa dữ liệu cá nhân vào phân tích.

## Định dạng đầu ra
Tài liệu kế hoạch đo lường gồm: Tổng quan (công cụ, ngày cập nhật); Bảng sự kiện (tên, mô tả, thuộc tính, khi kích hoạt); Chuyển đổi (sự kiện, cách đếm).

## Câu hỏi riêng cho nhiệm vụ
1. Đang dùng công cụ nào? 2. Cần đo hành động nào? 3. Dữ liệu phục vụ quyết định gì? 4. Ai cài đặt? 5. Có yêu cầu về quyền riêng tư không? 6. Hiện đã đo gì?

## Skill liên quan
seo_audit (phân tích lưu lượng tự nhiên); page_cro (dùng dữ liệu này để tối ưu chuyển đổi).
