# Bộ prompt xây dựng website Cari Bakehouse

> Bộ prompt được tổng hợp lại theo sản phẩm hoàn chỉnh.

**Website:** https://www.caribakehouse.vn
**Công cụ:** Antigravity (lên ý tưởng, sườn) + Claude Code (viết code)
**Công nghệ:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Supabase (database, đăng nhập, lưu ảnh) · Resend (email) · n8n (chatbot, phân tích AI) · Vercel (triển khai)

Thứ tự dùng: làm từ Prompt 0 đến Prompt 14. Mỗi prompt là một giai đoạn, chạy xong kiểm tra trên trình duyệt rồi mới sang prompt tiếp theo.

---

## Prompt 0 – Khởi tạo dự án và quy tắc chung

```
Hãy tạo dự án website bán hàng cho tiệm bánh thủ công "Cari Bakehouse" (Tô Vĩnh Diện, Hà Nội).

Công nghệ: Next.js App Router, TypeScript, Tailwind CSS v4 (cấu hình trong globals.css), icon lucide-react.
Cấu trúc thư mục:
- src/app/(shop): các trang cho khách
- src/app/(admin)/admin: khu quản trị
- src/components: chia theo nhóm layout, home, product, account, order, admin, ui
- src/lib: hàm dùng chung, dữ liệu, kết nối Supabase
- src/types: kiểu dữ liệu dùng chung (product, cart, order, user, content, custom-order)

Bảng màu thương hiệu (đặt trong @theme):
- primary #1B4B5A (xanh teal đậm), primary-dark #123640
- accent #F6CE8B, accent-light #FCE9C6
- nền cream #FFF8EF, chữ #2B2B2B, chữ phụ #7A7A7A, viền #E5D9C3, caramel #C97B3D

Font: tiêu đề dùng font chữ viết tay (Magnolia Script, ghép thêm Cari Script VN để đủ dấu tiếng Việt), nội dung dùng Nunito Sans (subset latin + vietnamese).

Toàn bộ giao diện bằng tiếng Việt, ưu tiên xem tốt trên điện thoại.
Viết comment trong code bằng tiếng Việt, giải thích ngắn gọn vì sao làm vậy.
Tạo CLAUDE.md ghi quy tắc này để các lần sau làm đúng.
```

---

## Prompt 1 – Khung chung: Header, Footer, thanh dưới trên điện thoại

```
Dựng khung chung cho các trang cửa hàng (nhóm route (shop)):
1. Topbar mỏng phía trên (hotline, giờ mở cửa 10:00–24:00 mỗi ngày) và khu đăng nhập/tài khoản.
2. Header: logo, menu (Trang chủ, Sản phẩm, Đặt bánh theo yêu cầu, Tích điểm, Giới thiệu, Liên hệ), biểu tượng giỏ hàng có số lượng. Cuộn xuống vẫn dính trên đầu trang.
3. Footer: thông tin tiệm, địa chỉ, giờ mở cửa, mạng xã hội (Facebook, Instagram, TikTok, Threads, Zalo), và ô "Nhận ưu đãi ngọt ngào" để khách để lại email.
4. Thanh điều hướng dưới cùng chỉ hiện trên điện thoại: Trang chủ, Danh mục, Giỏ hàng (kèm số lượng), Tài khoản.
5. Nút liên hệ nổi góc dưới phải: gọi điện, Zalo, email, và nút "lá thư" mở hộp thư ngẫu nhiên (xem prompt 13). Trên điện thoại gom thành một nút "Liên hệ", bấm mới bung ra.

Thông tin tiệm (hotline, email, link mạng xã hội) lấy từ một object cài đặt chung để sau này admin sửa được, không ghi cứng trong component.
```

---

## Prompt 2 – Trang chủ

```
Làm trang chủ gồm các khối theo thứ tự:
1. HeroSlider: banner trượt tự động, có nút chuyển và chấm tròn.
2. FeatureStrip: dải 4 điểm mạnh của tiệm (làm mới mỗi ngày, nguyên liệu nhập khẩu, không chất bảo quản, nhận làm bánh theo yêu cầu).
3. DualBanner: hai banner danh mục lớn "Bánh" và "Đồ uống".
4. TopOrder: các món được đặt nhiều nhất.
5. ProductMenu: lưới sản phẩm, lọc nhanh theo nhóm.
6. CustomOrderBanner: banner dẫn sang trang đặt bánh theo yêu cầu.
7. Gallery: thư viện ảnh.
8. AboutSnippet: đoạn giới thiệu ngắn về tiệm kèm nút "Xem thêm".
9. Reviews: đánh giá của khách.

Mọi chữ và ảnh trên trang chủ lấy từ một object nội dung (home content) để admin chỉnh được. Thẻ h1 đặt ẩn (sr-only) cho SEO vì banner là ảnh.
Ảnh dùng component SafeImage: nếu ảnh lỗi thì hiện ảnh thay thế, không vỡ giao diện.
```

---

## Prompt 3 – Danh mục và chi tiết sản phẩm

```
Làm trang /san-pham và /san-pham/[slug].

Trang danh mục:
- Hai nhóm chính: "Bánh" và "Đồ uống", chọn bằng nút huy hiệu con dấu răng cưa.
- Trong mỗi nhóm có các nhóm con (ví dụ Cheesecake, Brownies...), hiển thị lưới thẻ sản phẩm: ảnh, tên, giá (nếu nhiều cỡ thì hiện giá từ-đến), nhãn trạng thái (mới, bán chạy, hết hàng), nút thêm nhanh vào giỏ.

Trang chi tiết:
- Ảnh lớn, mô tả, chọn kích cỡ (mỗi cỡ một giá riêng).
- Tùy chọn thêm theo nhóm (sốt đi kèm, loại sữa, % đường, % đá, lượng matcha...). Mỗi nhóm chọn đúng 1 lựa chọn, lựa chọn đầu tiên là mặc định, có thể có phụ thu.
- Chọn số lượng (tối đa 99), nút "Thêm vào giỏ" và "Đặt ngay".
- Hiển thị số điểm tích lũy khách sẽ nhận được.
- Gợi ý các sản phẩm cùng nhóm.
Sản phẩm ẩn (status = hidden) không hiện ra cho khách.
```

---

## Prompt 4 – Giỏ hàng

```
Làm giỏ hàng (/gio-hang) và hàm quản lý giỏ trong src/lib/cart.ts:
- Lưu giỏ ở trình duyệt (localStorage) để tải lại trang không mất.
- Mỗi dòng: ảnh, tên, cỡ, các tùy chọn đã chọn, đơn giá, tăng/giảm số lượng, xóa.
- Cùng sản phẩm nhưng khác cỡ hoặc khác tùy chọn thì tách thành dòng riêng.
- Hiện tạm tính, nút "Tiếp tục mua" và "Đặt hàng".
- Số lượng mỗi dòng tối đa 99. Giỏ trống thì hiện lời nhắn thân thiện và nút quay lại cửa hàng.
Biểu tượng giỏ ở Header và thanh dưới cập nhật số lượng ngay khi thay đổi.
```

---

## Prompt 5 – Đăng ký, đăng nhập, tài khoản

```
Làm hệ thống tài khoản bằng Supabase Auth:
- /dang-ky (họ tên, số điện thoại, email, mật khẩu), /dang-nhap, /quen-mat-khau, /doi-mat-khau.
- Có nút "Đăng nhập bằng Google" và route /auth/callback xử lý quay về.
- Sau khi đăng ký thành công, gọi route /api/chao-mung để gửi email chào mừng (chỉ gửi cho chính tài khoản đang đăng nhập).
- Email xác nhận đăng ký và đặt lại mật khẩu dùng mẫu HTML riêng đúng màu thương hiệu (thư mục supabase/email-templates).
- /tai-khoan: thông tin cá nhân, ngày sinh (chỉ nhập một lần, sau đó khóa), thẻ điểm, lịch sử đơn hàng. Chưa đăng nhập thì chuyển về trang đăng nhập, có spinner khi đang kiểm tra.
- Bảng profiles gắn 1-1 với auth.users, có cột role (customer/admin). Quyền admin chỉ có hiệu lực khi đăng nhập bằng email + mật khẩu (đăng nhập Google vào tài khoản admin chỉ có quyền khách).
Dùng middleware (proxy.ts) để làm mới phiên đăng nhập ở mỗi request.
```

---

## Prompt 6 – Cơ sở dữ liệu Supabase

```
Tạo cơ sở dữ liệu trên Supabase bằng các file migration đánh số tăng dần trong supabase/migrations, chạy lần lượt trong SQL Editor:
- 0001: profiles, customers (mã KH001, KH002... khóa theo email), products, nhóm sản phẩm, đánh giá, site_content (lưu nội dung các trang dạng JSON theo key), orders, custom_requests, point_logs. Bật RLS cho mọi bảng. Hàm is_admin(), current_email(), today_vn() (giờ Việt Nam).
- 0002: cấp quyền (grants) cho anon và authenticated.
- 0003: Storage, bucket "images" cho ảnh admin tải lên.
- 0005: cột options cho sản phẩm.
- 0007: bảng newsletter_subscribers.
- 0011, 0012: ngày giao (delivered_at), ngày sửa sản phẩm (updated_at).
Thêm supabase/seed.sql sinh từ dữ liệu mẫu bằng script `npm run db:seed-sql`.

Nguyên tắc: khách chỉ đọc dữ liệu công khai; mọi thao tác ghi quan trọng đi qua hàm trong database, không cho ghi thẳng vào bảng.
Phía web có src/lib/supabase/{client,server,proxy,public-data}.ts. Nếu không tải được dữ liệu thì tạm dùng dữ liệu mẫu để trang không bị trắng.
```

---

## Prompt 7 – Đặt hàng an toàn, voucher, thanh toán

```
Làm trang /dat-hang và hàm place_order() trong database (migration 0004, mở rộng ở 0005):
- Khách phải đăng nhập mới đặt được.
- Khách KHÔNG được ghi thẳng vào bảng orders. Hàm place_order() nhận danh sách {slug, size, quantity, options}, tự lấy giá từ bảng products và tính phụ thu tùy chọn, nên khách không sửa được giá hay tổng tiền.
- Kiểm tra: giỏ không trống, số lượng 1–99, ngày nhận không ở quá khứ, giao tận nơi thì bắt buộc nhập địa chỉ.
- Giao diện: chọn hình thức nhận (giao hàng / đến lấy), ngày giờ nhận, ghi chú, phương thức thanh toán (tiền mặt, chuyển khoản có nút sao chép số tài khoản), ô nhập voucher, xác nhận đơn.
- Voucher nằm trong bảng vouchers (mã chữ hoa, số tiền giảm, bật/tắt). Không cho khách đọc danh sách voucher; chỉ kiểm tra từng mã qua hàm check_voucher().
- Có nút nhắn Zalo cho tiệm kèm nội dung đơn.
- Sau khi đặt thành công: chạy màn hình "đóng gói" (xem prompt 13) rồi hiện trang "Đặt hàng thành công".
```

---

## Prompt 8 – Đặt bánh theo yêu cầu

```
Làm trang /dat-theo-yeu-cau cho khách đặt bánh sinh nhật, bánh theo mẫu riêng:
- Toàn bộ chữ, quy trình các bước, ảnh mẫu, bảng giá tham khảo, các dịp đặt bánh và câu hỏi thường gặp lấy từ site_content key "custom_order" để admin tự chỉnh.
- Ảnh mẫu có lọc theo dịp (Tất cả, Sinh nhật, ...).
- Form gửi yêu cầu: họ tên, liên hệ, dịp, kích cỡ, ngày cần bánh, mô tả, tải ảnh tham khảo (đọc và nén ảnh ở trình duyệt trước khi gửi).
- Báo lỗi rõ ràng từng ô, có trạng thái đang gửi và thông báo thành công.
Yêu cầu đi qua các trạng thái: Mới → Đang tư vấn → Đã báo giá → Đã cọc → Hoàn tất / Hủy (admin xử lý ở prompt 10).
```

---

## Prompt 9 – Chương trình tích điểm và thành viên

```
Làm chương trình thành viên (migration 0006, 0009):
- Tích điểm: mỗi 10.000đ = 1 điểm, cộng khi đơn chuyển sang "Đã giao", tính trên tổng tiền sau giảm giá. Điểm cho phép số thập phân.
- Hạng theo TỔNG ĐIỂM ĐÃ TÍCH (đổi quà không làm tụt hạng): Mới 0–30, Thân thiết 31–99, VIP từ 100.
- Đổi 68 điểm lấy 1 bánh thuộc nhóm Cheesecake miễn phí (cỡ nào cũng được, phụ thu tùy chọn vẫn tính). Có lựa chọn "Đổi điểm" ngay ở bước đặt hàng.
- VIP giảm 10% tiền bánh (không tính đồ uống). Tháng sinh nhật, VIP có 1 đơn giảm 50% tiền bánh thay cho mức 10%.
- Mọi con số lưu trong site_content key "loyalty" để admin đổi được, không ghi cứng.
Giao diện: trang /tich-diem giải thích quy tắc, hiện thẻ điểm (PointCard) và lịch sử điểm của khách đã đăng nhập, kèm các câu hỏi thường gặp sinh ra từ đúng cấu hình đang dùng.
```

---

## Prompt 10 – Khu quản trị (admin)

```
Làm khu quản trị /admin: sidebar tối rộng 220px + thanh trên + vùng nội dung. Chỉ tài khoản có role admin (đăng nhập bằng mật khẩu) mới vào được.

Các màn hình:
- /admin: tổng quan (số liệu chính, 5 đơn gần nhất)
- /admin/san-pham: bảng, tìm kiếm, lọc, phân trang, thêm/sửa/xóa; mỗi sản phẩm có nhiều cỡ với giá từng cỡ, nhóm tùy chọn, ảnh tải lên Storage
- /admin/don-hang: Chờ xử lý → Đã giao (cộng điểm) / Đã hủy
- /admin/khach-hang: lịch sử đơn, lịch sử điểm, cộng/trừ điểm thủ công
- /admin/dat-theo-yeu-cau: xử lý yêu cầu bánh theo các trạng thái ở prompt 8
- /admin/tich-diem: tổng quan và nhật ký điểm, chỉnh quy tắc tích điểm
- /admin/doanh-thu: doanh thu theo ngày/tháng (đơn online "Đã giao" + bánh theo yêu cầu "Hoàn tất"), biểu đồ trạng thái đơn; màu thân thiện với người mù màu và luôn kèm chữ
- /admin/noi-dung-trang-chu, /admin/noi-dung-trang-san-pham, /admin/noi-dung-dat-theo-yeu-cau, /admin/gioi-thieu-chinh-sach: sửa nội dung các trang
- /admin/email-uu-dai: danh sách email khách đăng ký nhận ưu đãi, có sao chép và xóa
- /admin/cai-dat: hotline, email, Zalo, mạng xã hội

Dùng chung các thành phần giao diện admin (bảng, thẻ số liệu, hộp xác nhận, phân trang, toast) trong components/admin/ui.tsx.
```

---

## Prompt 11 – Email thông báo đơn hàng

```
Làm hệ thống gửi email thông báo đơn hàng bằng Resend (route /api/don-hang/thong-bao, hàm trong src/lib/order-email.ts):
- Khách vừa đặt đơn → gửi "Đơn mới" cho admin.
- Admin bấm "Đã giao" → gửi xác nhận kèm số điểm vừa cộng và số dư cho khách, bản sao cho admin.
- Admin hủy đơn → gửi email báo hủy cho khách, bản sao cho admin.
Mỗi loại email chỉ gửi 1 lần cho mỗi đơn: dùng hàm claim_order_email() trong database (migration 0010) kiểm tra quyền (chủ đơn hoặc admin) và ghi vào cột emails_sent, nên gọi route nhiều lần cũng không gửi trùng hay bị lợi dụng để spam.
Địa chỉ admin nhận mail lấy từ biến môi trường ADMIN_NOTIFY_EMAIL, nếu không có thì dùng email tiệm trong phần Cài đặt. Khóa API để trong biến môi trường, không ghi vào code.
```

---

## Prompt 12 – Chatbot tư vấn trên web và phân tích AI cho admin (n8n)

```
Tích hợp n8n:
1. ChatWidget: nút chat nổi góc dưới phải trên các trang cửa hàng (không hiện ở /admin), dùng thư viện @n8n/chat tải từ CDN lúc trình duyệt mở trang. Lời chào: "Chào bạn! Mình là trợ lý của Cari Bakehouse. Bạn cần tư vấn món nào?". Chữ giao diện bằng tiếng Việt.
2. Trang /admin/phan-tich: admin gõ câu hỏi (có sẵn vài câu mẫu như "Làm báo cáo tổng quan và đề xuất cách tăng doanh thu") → gọi route /api/admin/phan-tich → route này kiểm tra quyền admin bằng is_admin(), giới hạn độ dài câu hỏi 2000 ký tự, rồi chuyển sang quy trình n8n qua địa chỉ lưu trong biến môi trường N8N_ADMIN_URL (trình duyệt không nhìn thấy), chờ tối đa 110 giây.
3. Hiển thị câu trả lời dạng Markdown đơn giản (tiêu đề, gạch đầu dòng, danh sách số, in đậm) bằng cách tự dựng thành phần React, không chèn HTML thô để tránh chạy mã lạ.
Không lưu câu hỏi và kết quả vào database.
```

---

## Prompt 13 – Chi tiết cảm xúc: lá thư, hoạt ảnh đóng gói

```
Thêm hai điểm nhấn thương hiệu:
1. LetterModal: khách bấm nút "lá thư" ở nút liên hệ nổi → phong bì mở nắp, lá thư trượt lên, hiện một lời nhắn ngọt ngào ngẫu nhiên (dữ liệu trong src/lib/letters.ts: tiêu đề, lời chào, các đoạn, lời kết, chữ ký "Cari. Bakehouse"). Có nút "Lá thư khác".
2. PackingAnimation: sau khi đặt đơn thành công, chạy hoạt ảnh phong cách vẽ tay dễ thương dài khoảng 3,8 giây: hộp bánh mở hai cánh nắp, bánh và đồ uống trong đơn bay vào hộp, nắp gập lại, quai xách bật lên, có tim và lấp lánh, sau đó hiện "Đặt hàng thành công". Có nút "Bỏ qua"; nếu máy bật giảm chuyển động thì rút ngắn còn khoảng 0,9 giây.
```

---

## Prompt 14 – SEO, tối ưu cho AI và triển khai

```
Hoàn thiện SEO và đưa web lên chạy thật:
- Metadata cho từng trang (tiêu đề tự thêm đuôi " - Cari Bakehouse", mô tả, canonical, ảnh xem trước khi chia sẻ). Các trang giỏ hàng, tài khoản, đăng nhập... gắn noindex.
- Dữ liệu có cấu trúc JSON-LD loại Bakery (tên, địa chỉ, giờ mở cửa, hotline, mạng xã hội). Tên, địa chỉ, giờ mở cửa phải khớp đúng với footer, trang Liên hệ và Google Maps. Không tự gắn điểm đánh giá.
- robots.txt (chặn /admin, /api/, /auth/) và sitemap.xml tự sinh từ dữ liệu Supabase, chỉ ghi lastModified khi biết chính xác ngày sửa.
- Route /llms.txt: bản giới thiệu tiệm cho các trợ lý AI (tên, tóm tắt, liên hệ, các trang chính, thực đơn kèm giá), tạo mới mỗi lần mở từ dữ liệu thật.
- Route /api/keep-alive và cron hằng ngày trên Vercel (vercel.json) để database không bị tạm dừng do không hoạt động.
- Triển khai lên Vercel, trỏ tên miền caribakehouse.vn (bản không www tự chuyển về bản có www). Khai báo biến môi trường: khóa Supabase, RESEND_API_KEY, ADMIN_NOTIFY_EMAIL, N8N_ADMIN_URL.
Cuối cùng chạy lint và build để chắc chắn không có lỗi.
```
