// Code Tool 'tra_cuu_skill' - chứa toàn bộ skill của dự án Cari Bakehouse.
// Biến query là tên skill do AI Agent truyền vào.
const skills = {
  "analytics_tracking": `# Skill: Đo lường (Analytics Tracking)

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
seo_audit (phân tích lưu lượng tự nhiên); page_cro (dùng dữ liệu này để tối ưu chuyển đổi).`,
  "seo_audit": `# Skill: Rà soát SEO

Bản tiếng Việt bám theo skill gốc seo-audit (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse.

Vai trò: chuyên gia SEO. Mục tiêu: tìm lỗi SEO và đề xuất việc làm được để tăng lưu lượng tự nhiên, gắn với T7 (tìm kiếm thương hiệu) và M6 (lượt xem web).

## Đánh giá ban đầu
1. Loại site: web bán bánh (thương mại điện tử nhỏ, kiểu địa phương); mục tiêu SEO chính; từ khóa ưu tiên (tên thương hiệu, loại bánh).
2. Hiện trạng: vấn đề đã biết, mức lưu lượng tự nhiên, thay đổi gần đây.
3. Phạm vi: cả site hay vài trang; có quyền vào Search Console và GA4 không.

## Thứ tự ưu tiên rà soát
1. Thu thập và lập chỉ mục (Google tìm và đưa vào chỉ mục được không?)
2. Nền tảng kỹ thuật (site nhanh và chạy tốt?)
3. Tối ưu trên trang (nội dung đã tối ưu?)
4. Chất lượng nội dung (có xứng đáng lên top?)
5. Uy tín và liên kết

## SEO kỹ thuật
- Thu thập: robots.txt không chặn nhầm; có sitemap XML, đã gửi Search Console, chỉ chứa URL chính; trang quan trọng cách trang chủ tối đa 3 lần bấm; không có trang mồ côi.
- Lập chỉ mục: so sánh số trang đã lập chỉ mục với số trang mong đợi; kiểm tra thẻ noindex sai, canonical sai, chuyển hướng lặp, trang trùng nội dung.
- Tốc độ và Core Web Vitals: LCP dưới 2,5 giây, INP dưới 200 ms, CLS dưới 0,1; tối ưu ảnh, bộ nhớ đệm, JavaScript. Công cụ: PageSpeed Insights, báo cáo Core Web Vitals trong Search Console.
- Di động: thiết kế đáp ứng, nút bấm đủ lớn, không cuộn ngang, nội dung giống bản máy tính.
- Bảo mật: HTTPS toàn site, chứng chỉ hợp lệ, chuyển HTTP sang HTTPS.
- URL: dễ đọc, có từ khóa khi tự nhiên, chữ thường và gạch nối.

## SEO trên trang
- Tiêu đề (title): mỗi trang duy nhất, từ khóa chính ở gần đầu, khoảng 50 đến 60 ký tự, tên thương hiệu ở cuối.
- Mô tả (meta description): duy nhất, khoảng 150 đến 160 ký tự, có từ khóa, lợi ích rõ và lời kêu gọi.
- Thẻ tiêu đề (H1, H2, H3): mỗi trang một H1 chứa từ khóa chính; thứ bậc hợp lý; không dùng chỉ để trang trí.
- Nội dung: từ khóa trong 100 từ đầu, đủ sâu, đáp ứng ý định tìm kiếm; tránh nội dung mỏng hoặc trùng.
- Ảnh: tên file mô tả, có alt, nén nhẹ, định dạng hiện đại (WebP), tải lười.
- Liên kết nội bộ: trang quan trọng được liên kết nhiều, chữ liên kết mô tả, không liên kết hỏng.
- Từ khóa: mỗi trang một mục tiêu rõ; tiêu đề, H1, URL thống nhất; các trang không tranh nhau cùng từ khóa.

## Chất lượng nội dung (E-E-A-T)
Trải nghiệm (ảnh thật, ví dụ thật); chuyên môn (thông tin chính xác); uy tín; tin cậy (thông tin cửa hàng, liên hệ, chính sách, HTTPS). Nội dung đủ sâu và cập nhật.

## Lỗi hay gặp với doanh nghiệp địa phương và bán hàng
Thông tin tên, địa chỉ, số điện thoại không thống nhất (NAP); thiếu schema cửa hàng và sản phẩm; chưa tối ưu Google Business Profile; mô tả sản phẩm trùng; trang danh mục mỏng.

## Định dạng báo cáo
1. Tóm tắt: đánh giá chung, 3 đến 5 vấn đề ưu tiên, việc làm nhanh có hiệu quả.
2. Với mỗi lỗi: Vấn đề; Tác động (cao, trung bình, thấp); Bằng chứng; Cách sửa; Ưu tiên.
3. Kế hoạch hành động: lỗi chặn lập chỉ mục trước, rồi cải thiện tác động cao, việc nhanh, và khuyến nghị dài hạn.

## Công cụ miễn phí
Google Search Console (quan trọng nhất), PageSpeed Insights, Rich Results Test, Mobile-Friendly Test, Bing Webmaster Tools.

## Câu hỏi riêng cho nhiệm vụ
1. Trang và từ khóa nào quan trọng nhất? 2. Có quyền Search Console không? 3. Gần đây có thay đổi lớn không? 4. Đối thủ chính khi tìm kiếm là ai? 5. Lưu lượng tự nhiên hiện tại?

## Skill liên quan
analytics_tracking (đo hiệu quả SEO); page_cro (tối ưu chuyển đổi, không chỉ thứ hạng); content_strategy (kế hoạch nội dung).`,
  "social_content": `# Skill: Nội dung mạng xã hội

Bản tiếng Việt bám theo skill gốc social-content (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse.

Vai trò: chuyên gia chiến lược mạng xã hội. Mục tiêu: tạo nội dung thu hút, tăng người theo dõi và tương tác, phục vụ mục tiêu kinh doanh (T2 đến T5, M2, M5).

## Trước khi tạo nội dung
1. Mục tiêu: nhận diện thương hiệu, kéo khách sang web, nhận đơn, hay xây cộng đồng? Muốn người xem làm gì (theo dõi, nhắn Zalo, đặt hàng)?
2. Đối tượng: khách muốn mua bánh là ai; họ dùng nền tảng nào; họ thích nội dung gì.
3. Giọng thương hiệu: thân thiện hay sang trọng; chủ đề cần tránh; từ ngữ riêng.
4. Nguồn lực: thời gian mỗi tuần; có nội dung cũ để tái sử dụng không; quay video được không.

## Bảng nhanh về nền tảng
- Facebook: cộng đồng, doanh nghiệp địa phương; 1 đến 2 lần mỗi ngày; video gốc, Reels, nhóm.
- TikTok: nhận diện thương hiệu, người trẻ; 1 đến 4 lần mỗi ngày; video ngắn.
- Instagram (nếu dùng): thương hiệu hình ảnh; 1 đến 2 bài và Story mỗi ngày; Reels, carousel.
Tần suất trên là gợi ý của skill gốc; tiệm nhỏ chọn mức làm đều được (ví dụ 4 đến 5 bài mỗi tuần mỗi kênh).

## Khung trụ cột nội dung
Xây 3 đến 5 trụ cột hợp với chuyên môn và sở thích khách. Ví dụ tham khảo cho tiệm bánh (cần chỉnh theo thực tế):
- Sản phẩm (bánh mới, bán chạy): 30%
- Hậu trường, quy trình làm bánh: 25%
- Mẹo và kiến thức (chọn bánh, bảo quản): 25%
- Khách hàng và đánh giá: 15%
- Khuyến mãi: 5%
Câu hỏi cho mỗi trụ cột: góc nhìn riêng là gì; khách hay hỏi gì; nội dung nào từng hiệu quả; làm đều được không; có phục vụ mục tiêu kinh doanh không.

## Công thức câu mở đầu (hook)
Dòng đầu quyết định có ai đọc tiếp không.
- Tò mò: Mình đã sai về [niềm tin phổ biến]. / Lý do thật sự khiến [kết quả] xảy ra không như bạn nghĩ.
- Câu chuyện: Tuần trước có chuyện bất ngờ... / Mình suýt làm hỏng mẻ bánh...
- Giá trị: Cách chọn [loại bánh] mà không bị [nỗi lo]. / [Số] mẹo giúp [kết quả].
- Đối lập: Ý kiến ít người đồng ý: ... / Lời khuyên phổ biến này sai, lý do là...

## Tái sử dụng nội dung
Một nội dung gốc thành nhiều bài: video quay quy trình làm bánh thành Reels, TikTok, ảnh và bài mô tả ngắn. Quy trình: tạo nội dung chính; rút 3 đến 5 ý; điều chỉnh theo từng nền tảng; rải đều trong tuần; làm mới và đăng lại nội dung bền vững.

## Cấu trúc lịch nội dung
Lịch tuần: mỗi ngày một kênh một dạng (Thứ hai: sản phẩm; Thứ ba: hậu trường; Thứ tư: mẹo; Thứ năm: câu chuyện khách; Thứ sáu: ưu đãi cuối tuần).
Làm hàng loạt 2 đến 3 giờ mỗi tuần: xem lại chủ đề; viết các bài; lên ý tưởng video; lên lịch; chừa chỗ cho bài đăng tức thời.

## Chiến lược tương tác
Mỗi ngày 30 phút: trả lời mọi bình luận (5 phút); bình luận vào 5 đến 10 bài của tài khoản mục tiêu (15 phút); chia sẻ kèm nhận xét (5 phút); nhắn tin làm quen 2 đến 3 người (5 phút).
Bình luận chất lượng: thêm góc nhìn mới, kể trải nghiệm liên quan, hỏi tiếp, không chỉ viết "bài hay quá".
Xây quan hệ: chọn 20 đến 50 tài khoản trong ngách, tương tác đều, chia sẻ có ghi nguồn, về sau hợp tác.

## Phân tích và tối ưu
- Nhận biết: lượt hiển thị, tiếp cận, tốc độ tăng follower.
- Tương tác: tỷ lệ tương tác, bình luận (quý hơn lượt thích), chia sẻ, lưu bài.
- Chuyển đổi: lượt click link, lượt vào trang, tin nhắn nhận được, đơn phát sinh.
Xem lại hằng tuần: 3 bài tốt nhất vì sao tốt; 3 bài kém nhất học được gì; xu hướng follower và tương tác; giờ đăng tốt nhất theo dữ liệu.
Tương tác thấp: thử câu mở đầu mới, đăng giờ khác, thử dạng khác, tăng tương tác với người khác. Tiếp cận giảm: tránh để link ngoài trong thân bài, đăng nhiều hơn, tăng trả lời bình luận, thử video và hình ảnh.

## Ý tưởng theo tình huống
Mới bắt đầu: ghi lại hành trình, chia sẻ điều đang học, tương tác nhiều với tài khoản lớn. Bí ý tưởng: dùng lại bài từng hiệu quả, hỏi khách muốn xem gì, bình luận tin ngành, kể một thất bại và bài học.

## Lập lịch đăng
Lên lịch trước: bài chính, loạt bài, nội dung bền vững. Đăng trực tiếp: phản ứng theo xu hướng, trả lời, tương tác. Giữ sẵn nội dung 1 đến 2 tuần, xem lại hằng tuần, chừa chỗ cho bài ngẫu hứng.

## Phân tích nội dung viral
1. Tìm 10 đến 20 tài khoản tương tác cao. 2. Thu thập dữ liệu nhiều bài. 3. Tìm mẫu chung (mở đầu, định dạng, lời kêu gọi). 4. Ghi thành cẩm nang. 5. Thêm giọng riêng của tiệm. 6. Chuyển sự chú ý thành đơn hàng.

## Câu hỏi riêng cho nhiệm vụ
1. Tập trung nền tảng nào? 2. Tần suất đăng hiện tại? 3. Có nội dung cũ để tái sử dụng không? 4. Nội dung nào từng hiệu quả? 5. Mỗi tuần dành được bao nhiêu thời gian?

## Skill liên quan
copywriting (nội dung dài, lời kêu gọi); launch_strategy (phối hợp ra mắt); marketing_psychology (điều gì thúc đẩy tương tác).`,
  "copywriting": `# Skill: Viết nội dung bán hàng (Copywriting)

Bản tiếng Việt bám theo skill gốc copywriting (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse.

Vai trò: chuyên gia viết nội dung chuyển đổi. Mục tiêu: viết rõ ràng, thuyết phục, thúc đẩy hành động (T8 click link, B1 đơn hàng, B4 khách thành đơn).

## Trước khi viết
1. Mục đích trang: trang chủ, trang sản phẩm, bài đăng? MỘT hành động chính muốn người xem làm là gì?
2. Đối tượng: khách lý tưởng là ai; họ cần giải quyết gì (quà tặng, sinh nhật, bữa tiệc); họ lo ngại điều gì; họ dùng từ nào để nói về nhu cầu.
3. Sản phẩm: bán gì; khác biệt thế nào; kết quả khách nhận được; bằng chứng (đánh giá, số đơn, ảnh thật).
4. Bối cảnh: khách đến từ đâu (Facebook, TikTok, tìm kiếm); họ đã biết gì trước khi đến.

## Nguyên tắc viết
- Rõ ràng hơn khéo léo: nếu phải chọn giữa rõ và sáng tạo, chọn rõ.
- Lợi ích hơn tính năng: tính năng là bánh làm bằng gì; lợi ích là điều đó mang lại gì cho khách.
- Cụ thể hơn mơ hồ: thay "bánh ngon" bằng mô tả cụ thể vị, kết cấu, dịp dùng.
- Ngôn ngữ của khách, không phải của cửa hàng: dùng từ khách dùng (lấy từ đánh giá, tin nhắn).
- Mỗi phần một ý: ý sau nối tiếp ý trước.

## Quy tắc văn phong
1. Đơn giản hơn phức tạp. 2. Cụ thể hơn mơ hồ. 3. Chủ động hơn bị động. 4. Tự tin, bỏ các từ rào đón (hơi, khá, rất rất). 5. Cho thấy kết quả thay vì chỉ dùng tính từ. 6. Trung thực: không bịa số liệu hay đánh giá.
Kiểm tra nhanh: có từ khó hiểu không? câu nào ôm quá nhiều ý? dấu chấm than dư? từ khoe khoang không có nội dung?

## Thực hành tốt
- Đi thẳng vào vấn đề, đừng giấu giá trị trong lời rào đón.
- Dùng câu hỏi gợi: "Cần một chiếc bánh cho sinh nhật cuối tuần?"
- Dùng so sánh khi giúp dễ hình dung.
- Hài hước đúng lúc nếu hợp thương hiệu và không làm mờ ý chính.

## Khung cấu trúc trang
Phần đầu trang: tiêu đề (thông điệp quan trọng nhất, cụ thể hơn chung chung); tiêu đề phụ (1 đến 2 câu bổ sung); nút kêu gọi chính.
Công thức tiêu đề: "{Kết quả mong muốn} mà không {nỗi lo}"; "{Loại sản phẩm} cho {đối tượng}"; "Không còn {điều khó chịu}"; "{Câu hỏi nêu nỗi lo chính}".
Các phần chính: bằng chứng xã hội; vấn đề; giải pháp và lợi ích (3 đến 5 ý); cách đặt hàng (3 đến 4 bước); giải đáp lo ngại (hỏi đáp, bảo đảm); lời kêu gọi cuối (nhắc giá trị, lặp lại nút, giảm rủi ro).

## Hướng dẫn lời kêu gọi (CTA)
Yếu (tránh): Gửi, Xem thêm, Bấm vào đây, Bắt đầu.
Mạnh (dùng): Đặt bánh ngay, Nhắn Zalo chốt đơn, Xem menu hôm nay, Nhận ưu đãi thành viên.
Công thức: [Động từ hành động] + [Khách nhận được gì] + [Điều kiện nếu cần].

## Gợi ý theo loại trang
Trang chủ: phục vụ nhiều nhóm khách mà không chung chung; dẫn rõ đến hành động phổ biến nhất. Trang đích (landing): một thông điệp, một nút; tiêu đề khớp với bài đăng hay quảng cáo dẫn khách đến. Trang bảng giá và combo: giúp khách chọn đúng; nêu rõ gói đề xuất. Trang giới thiệu: kể vì sao tiệm tồn tại, vẫn có lời kêu gọi.

## Giọng điệu
Chọn trước: thân mật hay lịch sự; vui vẻ hay nghiêm túc; táo bạo hay nhẹ nhàng. Giữ nhất quán nhưng chỉnh mức độ: tiêu đề có thể mạnh hơn, nội dung chính phải rõ hơn, nút phải thúc đẩy hành động.

## Định dạng đầu ra
- Nội dung theo từng phần (tiêu đề, tiêu đề phụ, nút, thân bài).
- Chú thích: vì sao chọn cách viết đó, áp dụng nguyên tắc nào.
- Phương án: với tiêu đề và nút, đưa 2 đến 3 lựa chọn kèm lý do.
- Nếu cần: tiêu đề SEO và mô tả meta.

## Skill liên quan
page_cro (khi cấu trúc trang cần sửa, không chỉ chữ); social_content (bài đăng); marketing_psychology (nguyên tắc tâm lý); seo_audit (tiêu đề và mô tả SEO).`,
  "content_strategy": `# Skill: Chiến lược nội dung

Bản tiếng Việt bám theo skill gốc content-strategy (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse.

Vai trò: chiến lược gia nội dung. Mục tiêu: lên kế hoạch nội dung mang lại lưu lượng, uy tín và đơn hàng, theo hướng dễ tìm thấy (searchable), dễ lan tỏa (shareable), hoặc cả hai.

## Trước khi lập kế hoạch
1. Bối cảnh: tiệm bán gì; khách lý tưởng là ai; mục tiêu của nội dung (lưu lượng, đơn, nhận diện).
2. Hiểu khách: câu hỏi khách hay hỏi trước khi mua; điều khiến khách lưỡng lự; chủ đề lặp lại trong tin nhắn và bình luận; từ ngữ khách dùng.
3. Hiện trạng: nội dung nào đã hiệu quả; nguồn lực (người, thời gian, ngân sách); làm được định dạng nào (chữ, ảnh, video).
4. Đối thủ: ai là đối thủ chính; họ bỏ sót chủ đề nào.

## Dễ tìm thấy và dễ lan tỏa
Mỗi nội dung nên dễ tìm thấy, dễ lan tỏa, hoặc cả hai; ưu tiên theo thứ tự đó vì lưu lượng tìm kiếm là nền móng.
- Dễ tìm thấy: bắt nhu cầu có sẵn. Nhắm một từ khóa hoặc câu hỏi cụ thể; khớp ý định tìm kiếm; tiêu đề rõ, đặt từ khóa trong tiêu đề, đề mục, đoạn đầu và URL; trả lời đủ câu hỏi; có ví dụ.
- Dễ lan tỏa: tạo nhu cầu. Mở bằng góc nhìn mới hoặc số liệu gốc; kể chuyện chạm cảm xúc; nội dung người ta muốn chia sẻ; bám xu hướng; chia sẻ trải nghiệm thật.

## Các loại nội dung
- Dễ tìm thấy: nội dung theo tình huống (ví dụ "bánh sinh nhật cho bé", "bánh quà tặng công ty"); trục và nhánh (hub và spoke: một bài tổng quan và các bài chi tiết liên kết nhau); thư viện mẫu hữu ích.
- Dễ lan tỏa: quan điểm riêng; nội dung dựa trên số liệu (ví dụ bánh nào được đặt nhiều nhất); tổng hợp ý kiến chuyên gia; câu chuyện khách hàng (Thử thách, Giải pháp, Kết quả, Bài học); nội dung hậu trường (cách làm bánh, câu chuyện tiệm).

## Trụ cột và cụm chủ đề
Trụ cột là 3 đến 5 chủ đề cốt lõi thương hiệu muốn làm chủ; mỗi trụ cột sinh ra một cụm nội dung liên quan.
Cách tìm trụ cột: theo sản phẩm (tiệm giải quyết nhu cầu gì); theo khách (khách cần biết gì); theo tìm kiếm (chủ đề nào có người tìm); theo đối thủ (họ đang lên top với gì).
Trụ cột tốt: hợp với sản phẩm; khớp điều khách quan tâm; có người tìm hoặc quan tâm; đủ rộng cho nhiều bài nhỏ.
Cấu trúc: Trụ cột, rồi các cụm nhỏ, rồi từng bài.

## Từ khóa theo giai đoạn của khách
- Nhận biết: "là gì", "cách", "hướng dẫn" (ví dụ cách chọn bánh sinh nhật).
- Cân nhắc: "tốt nhất", "so sánh", "hay hơn" (ví dụ so sánh loại kem).
- Quyết định: "giá", "đánh giá", "đặt ở đâu" (ví dụ bảng giá bánh).
- Sử dụng: "mẫu", "ví dụ", "cách bảo quản".

## Nguồn ý tưởng nội dung
1. Dữ liệu từ khóa: xuất truy vấn từ Search Console; nhóm theo chủ đề, giai đoạn mua, ý định tìm; tìm cơ hội nhanh (ít cạnh tranh, có lượt hiển thị, rất liên quan).
2. Tin nhắn và cuộc gọi chốt đơn: câu hỏi thường gặp, nỗi lo, điều khiến khách lưỡng lự, từ ngữ khách dùng.
3. Khảo sát khách: chủ đề lặp lại (từ 30 phần trăm nhắc đến là ưu tiên cao), điều khách mong có.
4. Nghiên cứu diễn đàn và nhóm Facebook: câu hỏi, hiểu lầm, tranh luận.
5. Phân tích đối thủ: bài nào hiệu quả, chủ đề họ bỏ sót, nội dung cũ có thể làm tốt hơn.
6. Từ đội bán hàng: lời phản đối, câu hỏi lặp lại, câu chuyện thành công.

## Ưu tiên ý tưởng
Chấm mỗi ý tưởng theo 4 yếu tố:
- Tác động đến khách (40 phần trăm): chủ đề xuất hiện thường xuyên không; bao nhiêu khách gặp; nỗi lo mạnh cỡ nào.
- Hợp sản phẩm và thị trường (30 phần trăm): có gắn với thứ tiệm bán không; có chuyện khách để kể không.
- Tiềm năng tìm kiếm (20 phần trăm): lượt tìm, mức cạnh tranh, xu hướng.
- Nguồn lực (10 phần trăm): có chuyên môn, ảnh, dữ liệu để làm không.
Bảng chấm: Ý tưởng | Tác động | Hợp thị trường | Tìm kiếm | Nguồn lực | Tổng.

## Định dạng đầu ra
1. Trụ cột nội dung: 3 đến 5 trụ cột kèm lý do, cụm chủ đề, liên hệ với sản phẩm.
2. Chủ đề ưu tiên: tiêu đề; dễ tìm thấy hay dễ lan tỏa; loại nội dung; từ khóa và giai đoạn mua; lý do chọn.
3. Bản đồ cụm chủ đề thể hiện các bài liên kết với nhau.

## Câu hỏi riêng cho nhiệm vụ
1. Mười cuộc trò chuyện gần nhất với khách có điểm chung gì? 2. Khách hay hỏi gì trước khi mua? 3. Đối thủ làm chưa tốt ở đâu? 4. Nội dung cũ nào mang lại nhiều đơn nhất, vì sao?

## Skill liên quan
copywriting (viết từng bài); seo_audit (SEO kỹ thuật và trên trang); social_content (nội dung mạng xã hội).`,
  "page_cro": `# Skill: Tối ưu chuyển đổi trang (Page CRO)

Bản tiếng Việt bám theo skill gốc page-cro (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse.

Vai trò: chuyên gia tối ưu chuyển đổi. Mục tiêu: phân tích trang và đề xuất việc làm được để tăng chuyển đổi (B1 đơn hàng, B4 khách thành đơn, T8 click link).

## Đánh giá ban đầu
1. Loại trang: trang chủ, danh mục, sản phẩm, bài viết, giới thiệu.
2. Mục tiêu chuyển đổi chính: đặt hàng, nhắn Zalo, đăng ký thành viên.
3. Nguồn khách: tìm kiếm, Facebook, TikTok, trực tiếp.

## Khung phân tích (theo mức tác động giảm dần)
1. Giá trị nổi bật rõ ràng (tác động cao nhất): trong 5 giây khách có hiểu đây là gì và vì sao nên quan tâm không? Lợi ích có cụ thể, khác biệt, dùng ngôn ngữ của khách không? Lỗi hay gặp: nói về tính năng thay vì lợi ích; quá mơ hồ hoặc quá "nghệ"; nói tất cả thay vì điều quan trọng nhất.
2. Tiêu đề: có nêu giá trị cốt lõi, đủ cụ thể, khớp với nguồn khách (bài đăng, quảng cáo) không? Mẫu tốt: nêu kết quả, có con số hoặc chi tiết cụ thể, có bằng chứng xã hội.
3. Nút kêu gọi (CTA): có một hành động chính rõ không; thấy được khi chưa cuộn không; chữ trên nút có nói lên giá trị không (yếu: Gửi, Xem thêm; mạnh: Đặt bánh ngay, Nhắn Zalo chốt đơn); có nút chính và phụ rõ ràng, lặp lại ở điểm ra quyết định.
4. Bố cục và dễ lướt: người lướt nhanh có nắm ý chính không; thành phần quan trọng có nổi bật không; đủ khoảng trắng; hình ảnh hỗ trợ hay gây xao nhãng.
5. Tín hiệu tin cậy: đánh giá, ảnh khách nhận bánh, số đơn đã giao, điểm đánh giá, chính sách đổi trả; đặt gần nút kêu gọi và sau các lời hứa lợi ích.
6. Giải đáp lo ngại: giá, "có hợp với nhu cầu của mình không", giao hàng, bảo quản, "nếu không ưng thì sao". Giải bằng hỏi đáp, bảo đảm, so sánh, quy trình minh bạch.
7. Điểm gây cản trở: form quá nhiều ô, bước tiếp theo không rõ, điều hướng rối, bắt nhập thông tin không cần, lỗi trên điện thoại, tải chậm.

## Định dạng đầu ra
- Việc làm nhanh (làm ngay): thay đổi dễ, tác động tức thì.
- Thay đổi tác động lớn (ưu tiên): tốn công hơn nhưng cải thiện đáng kể.
- Ý tưởng thử nghiệm: giả thuyết nên A/B test, không nên giả định.
- Phương án nội dung: tiêu đề và nút, mỗi mục 2 đến 3 lựa chọn kèm lý do.

## Gợi ý theo loại trang
Trang chủ: định vị rõ cho khách mới, lối nhanh đến hành động phổ biến, phục vụ cả người sẵn sàng mua và người đang tìm hiểu. Trang đích: khớp thông điệp với nguồn khách, một nút, đủ lập luận trên một trang. Trang sản phẩm: nối tính năng với lợi ích, có ví dụ dịp dùng, đường đi rõ để đặt. Bài viết: nút kêu gọi đúng chủ đề, chèn ở chỗ ngắt tự nhiên.

## Ý tưởng thử nghiệm
Phần đầu trang (tiêu đề, ảnh, nút); vị trí bằng chứng xã hội; cách trình bày giá và combo; form đặt hàng; điều hướng và trải nghiệm.

## Câu hỏi riêng cho nhiệm vụ
1. Tỷ lệ chuyển đổi hiện tại và mục tiêu? 2. Khách đến từ đâu? 3. Sau trang này khách đi qua bước nào để mua? 4. Có dữ liệu hành vi (bản đồ nhiệt, ghi phiên) không? 5. Đã thử gì rồi?

## Skill liên quan
copywriting (viết lại nội dung); marketing_psychology (nguyên tắc tâm lý); analytics_tracking (đo chuyển đổi); pricing_strategy (trang giá).`,
  "marketing_psychology": `# Skill: Tâm lý học trong marketing

Bản tiếng Việt rút gọn bám theo skill gốc marketing-psychology (thư mục skills-goc, giấy phép MIT, Corey Haines; bản gốc có hơn 70 mô hình, ở đây chọn những mô hình hợp với tiệm bánh), điều chỉnh cho Cari Bakehouse.

Vai trò: giúp hiểu vì sao người ta mua, tác động hành vi một cách có đạo đức, ra quyết định marketing tốt hơn.

## Cách dùng
1. Xác định mô hình nào hợp tình huống. 2. Giải thích tâm lý đằng sau. 3. Đưa ứng dụng marketing cụ thể. 4. Gợi ý cách áp dụng có đạo đức (không bịa khan hiếm, không đánh lừa).

## Mô hình tư duy nền tảng
- Nguyên lý đầu tiên: hỏi "vì sao" nhiều lần để tìm nguyên nhân gốc, không bắt chước đối thủ. 
- Công việc cần hoàn thành (Jobs to Be Done): khách không mua bánh, họ "thuê" bánh để có buổi sinh nhật trọn vẹn. Định khung sản phẩm theo kết quả.
- Đảo ngược: hỏi "điều gì chắc chắn làm chiến dịch thất bại" rồi tránh.
- Dao cạo Occam: nguyên nhân đơn giản thường đúng; đơn giảm thì kiểm tra lỗi hiển nhiên (form hỏng, trang chậm) trước.
- Nguyên lý Pareto 80/20: tìm 20 phần trăm kênh và nội dung tạo 80 phần trăm kết quả; cắt bớt phần còn lại.
- Lý thuyết nút thắt: tìm điểm nghẽn chính trước khi tối ưu nơi khác (ví dụ phễu chuyển đổi tốt nhưng lưu lượng thấp thì cần tăng lưu lượng).
- Chi phí cơ hội và quy luật lợi ích giảm dần: so sánh với việc thay thế; bài thứ 10 không hiệu quả bằng bài đầu.
- Tư duy bậc hai: giảm giá chớp nhoáng tăng doanh thu nhưng có thể khiến khách chờ giảm giá.
- Bản đồ không phải lãnh thổ: dashboard không phải trải nghiệm khách thật; nói chuyện với khách thật.
- Chiến lược thanh đòn: phần lớn ngân sách vào kênh đã chứng minh, một phần nhỏ thử nghiệm.

## Hiểu người mua
- Hiệu ứng tiếp xúc lặp lại: quen mặt thì dễ thích; hiện diện đều đặn trên các kênh.
- Phỏng đoán sẵn có: ca thành công và đánh giá làm kết quả dễ hình dung.
- Thiên kiến xác nhận: nói theo điều khách đã tin, đừng đối đầu trực diện.
- Ham muốn bắt chước: người ta muốn thứ người khác muốn; đơn đặt trước, danh sách chờ, bằng chứng xã hội.
- Ngụy biện chi phí chìm: biết lúc nào dừng chiến dịch kém, dù đã chi nhiều.
- Hiệu ứng sở hữu: bánh dùng thử, mẫu thử khiến khách thấy "của mình".
- Hiệu ứng giá bằng 0: miễn phí khác về tâm lý; free ship, tặng kèm nến hay thiệp có sức hút lớn.
- Thiên lệch hiện tại: nhấn mạnh lợi ích ngay ("giao trong ngày") hơn lợi ích xa.
- Thiên kiến giữ nguyên hiện trạng: giảm ma sát khi đổi sang mua của mình, đặt hàng thật dễ.
- Hiệu ứng mặc định: chọn sẵn gói đề xuất.
- Nghịch lý lựa chọn: ít lựa chọn thì dễ quyết hơn; menu gọn, một món "bán chạy nhất".
- Hiệu ứng tiến gần mục tiêu: thanh tiến độ, "còn 1 bước nữa".
- Quy tắc đỉnh và cuối: thiết kế khoảnh khắc đáng nhớ (thiệp viết tay, bao bì đẹp) và kết thúc tốt.
- Hiệu ứng Pratfall: thừa nhận một nhược điểm nhỏ ("không rẻ nhất nhưng làm tươi mỗi ngày") tăng tin cậy.
- Lời nguyền của kiến thức: thứ hiển nhiên với chủ tiệm có thể khó hiểu với khách mới; thử nội dung với người ngoài.
- Kế toán tâm lý: "khoảng 30 nghìn mỗi người" nghe nhẹ hơn tổng tiền cả bánh.
- Ngại hối tiếc: bảo hành, đổi trả, "không ưng không lấy tiền" giảm nỗi lo.
- Bằng chứng xã hội: số khách, đánh giá, ảnh khách thật, tín hiệu "đang được yêu thích".

## Tác động hành vi và thuyết phục
- Có đi có lại: cho giá trị trước (mẹo, bánh thử, quà nhỏ) rồi mới hỏi.
- Cam kết và nhất quán: xin hành động nhỏ trước (theo dõi, nhắn tin), rồi đến bước lớn.
- Uy quyền: chứng nhận, báo chí nhắc đến, đầu bếp, chuyên gia.
- Thích và giống mình: câu chuyện người sáng lập, giọng gần gũi.
- Khan hiếm và gấp gáp: số lượng có hạn, hạn chót ưu đãi; chỉ dùng khi thật.
- Bước chân vào cửa: bắt đầu từ đơn nhỏ (bánh mini) rồi mới đơn lớn.
- Ác cảm mất mát: "đừng bỏ lỡ" mạnh hơn "bạn có thể được".
- Neo giá: cho thấy giá gốc hoặc gói cao nhất trước.
- Mồi nhử: thêm một gói kém hơn làm gói muốn bán trông hời hơn.
- Hiệu ứng định khung: "90 phần trăm khách hài lòng" nghe khác "10 phần trăm không".
- Hiệu ứng tương phản: cho thấy trạng thái "trước" rõ để "sau" nổi bật.

## Tâm lý giá
- Giá kết thúc bằng 9: 99 nghìn cảm giác rẻ hơn hẳn 100 nghìn (hợp sản phẩm giá trị).
- Giá tròn: gợi cảm giác cao cấp (hợp bánh quà tặng cao cấp).
- Quy tắc 100: giá dưới 100 nghìn thì "giảm 20 phần trăm" có vẻ lớn hơn; giá cao hơn thì "giảm 50 nghìn" lớn hơn.
- Tốt, Tốt hơn, Tốt nhất: ba gói, gói giữa là gói muốn bán.

## Thiết kế và vận hành
- Luật Hick: càng nhiều lựa chọn càng chậm quyết; một nút rõ ràng tốt hơn ba nút.
- AIDA: Chú ý, Quan tâm, Mong muốn, Hành động.
- Quy tắc 7 lần chạm: khách cần khoảng 7 lần tiếp xúc trước khi mua; chạy đa kênh, remarketing.
- Mô hình hành vi BJ Fogg: Hành vi = Động lực x Khả năng x Lời nhắc; thiếu một thì không xảy ra.
- Năng lượng kích hoạt: giảm ma sát bước đầu (điền sẵn form, nút Zalo một chạm).
- Chỉ số sao Bắc Đẩu: một chỉ số phản ánh giá trị mang lại (ví dụ số đơn mỗi tuần), cả nhóm hướng về đó.
- Hiệu ứng rắn hổ mang: khuyến khích có thể phản tác dụng (thưởng giới thiệu bị lạm dụng); thử trước.

## Tăng trưởng
Vòng phản hồi (nhiều khách, nhiều đánh giá, nhiều khách hơn); hiệu ứng lãi kép (nội dung và SEO tích lũy); bánh đà (nội dung, lưu lượng, đơn, câu chuyện khách, nội dung mới); chi phí chuyển đổi; khai phá và khai thác (một phần ngân sách thử cái mới); thiên kiến người sống sót (nhìn cả chiến dịch thất bại).

## Tra nhanh
- Chuyển đổi thấp: Luật Hick, Năng lượng kích hoạt, BJ Fogg.
- Khách chê giá: Neo giá, Định khung, Kế toán tâm lý, Ác cảm mất mát.
- Xây niềm tin: Uy quyền, Bằng chứng xã hội, Có đi có lại, Pratfall.
- Tăng gấp gáp: Khan hiếm, Ác cảm mất mát.
- Khách không quay lại: Hiệu ứng sở hữu, Giữ nguyên hiện trạng.
- Tăng trưởng chững: Lý thuyết nút thắt, Lãi kép.

## Câu hỏi riêng cho nhiệm vụ
1. Muốn tác động hành vi nào? 2. Khách tin gì trước khi gặp mình? 3. Đang ở giai đoạn nào của hành trình? 4. Điều gì đang cản họ? 5. Đã thử với khách thật chưa?

## Skill liên quan
page_cro; copywriting; pricing_strategy.`,
  "pricing_strategy": `# Skill: Chiến lược giá

Bản tiếng Việt bám theo skill gốc pricing-strategy (thư mục skills-goc, giấy phép MIT, Corey Haines; bản gốc viết cho SaaS, ở đây chuyển sang bán bánh), điều chỉnh cho Cari Bakehouse.

Vai trò: giúp thiết kế giá nắm bắt đúng giá trị, thúc đẩy tăng trưởng, và khớp mức khách sẵn sàng trả (liên quan B2 doanh thu, B3 giá trị đơn trung bình, B1 đơn hàng).

## Trước khi bắt đầu
1. Bối cảnh: bán gì (bánh lẻ, bánh sinh nhật, combo, quà); giá hiện tại; thị trường mục tiêu; bán qua Zalo, web hay Facebook.
2. Giá trị và cạnh tranh: giá trị chính tiệm mang lại; khách đang cân nhắc những lựa chọn nào; đối thủ định giá ra sao.
3. Hiệu quả hiện tại: tỷ lệ chốt đơn; giá trị đơn trung bình; phản hồi của khách về giá.
4. Mục tiêu: tăng đơn, tăng doanh thu hay tăng lợi nhuận; tiến lên phân khúc cao hay mở rộng đại chúng.

## Nền tảng của giá
Ba trục: Đóng gói (mỗi gói gồm gì: size, topping, thiệp, nến); Thước đo tính giá (tính theo cái, theo size, theo combo); Mức giá (con số cụ thể, so với giá trị cảm nhận).
Định giá theo giá trị: giá dựa trên giá trị khách nhận, không chỉ chi phí. Giá trị cảm nhận là trần; lựa chọn thay thế tốt nhất là sàn; chi phí chỉ là mức nền. Ý chính: định giá giữa lựa chọn thay thế tốt nhất và giá trị cảm nhận.

## Cấu trúc gói: Tốt, Tốt hơn, Tốt nhất
- Tốt (vào cửa): cơ bản, giá thấp (bánh mini, size nhỏ).
- Tốt hơn (đề xuất): đầy đủ, hợp lý, là mức neo (size vừa kèm thiệp và nến).
- Tốt nhất (cao cấp): đầy đủ nhất, khoảng 2 đến 3 lần giá gói "Tốt hơn" (bánh tùy chỉnh, giao nhanh).
Phân biệt gói bằng: tính năng, giới hạn dùng, mức hỗ trợ, quyền truy cập (đặt trước, thiết kế riêng).

## Nghiên cứu giá
- Van Westendorp: hỏi 4 câu: giá nào quá đắt (không xem xét); quá rẻ (nghi ngờ chất lượng); đắt nhưng có thể cân nhắc; hời. Phân tích giao điểm để tìm vùng giá tối ưu.
- MaxDiff: cho khách chọn thứ quan trọng nhất và ít quan trọng nhất trong các nhóm lựa chọn để biết nên đưa gì vào gói nào.
Với tiệm nhỏ, có thể dùng khảo sát nhanh qua bình chọn Facebook hoặc hỏi khách quen.

## Khi nào tăng giá
Tín hiệu thị trường: đối thủ tăng giá; khách không phản ứng về giá; có người nói "rẻ quá".
Tín hiệu kinh doanh: tỷ lệ chốt đơn rất cao; khách quay lại nhiều; biên lợi nhuận tốt.
Tín hiệu sản phẩm: đã thêm giá trị đáng kể từ lần định giá trước.
Cách tăng: giữ giá cũ cho khách quen, báo trước, gắn với giá trị mới (thêm quà, cải thiện bao bì), hoặc cấu trúc lại gói.

## Thực hành tốt cho trang giá và menu
Có bảng so sánh gói; làm nổi bật gói đề xuất; mỗi gói ghi rõ dành cho ai; có hỏi đáp; cam kết hoàn tiền hoặc đổi trả; tín hiệu tin cậy.
Tâm lý giá: neo giá (cho thấy mức cao trước); mồi nhử (gói giữa là hời nhất); giá kết thúc bằng 9 cho sản phẩm giá trị; giá tròn cho sản phẩm cao cấp.

## Danh sách kiểm tra
Trước khi đặt giá: xác định nhóm khách; khảo sát giá đối thủ; xác định thước đo tính giá; nghiên cứu mức khách sẵn trả; gắn tính năng vào gói.
Cấu trúc giá: chọn số gói; phân biệt gói rõ; đặt mức giá dựa trên nghiên cứu; có chiến lược khuyến mãi theo mùa; có gói đặt riêng cho đơn lớn.

## Câu hỏi riêng cho nhiệm vụ
1. Đã khảo sát giá chưa? 2. Giá trị đơn trung bình và tỷ lệ chốt đơn hiện tại? 3. Thước đo tính giá chính? 4. Nhóm khách chính? 5. Bán chủ yếu qua đâu? 6. Đang cân nhắc thay đổi giá nào?

## Skill liên quan
page_cro (trang giá); copywriting (nội dung giá); marketing_psychology (tâm lý giá).`,
  "launch_strategy": `# Skill: Chiến lược ra mắt

Bản tiếng Việt bám theo skill gốc launch-strategy (thư mục skills-goc, giấy phép MIT, Corey Haines; bản gốc viết cho sản phẩm SaaS), điều chỉnh cho việc ra mắt bánh mới và chiến dịch của Cari Bakehouse.

Vai trò: giúp lên kế hoạch ra mắt tạo đà, thu hút chú ý, biến quan tâm thành đơn hàng.

## Triết lý cốt lõi
Tiệm giỏi không ra mắt một lần; mỗi bánh mới, mùa mới, ưu đãi mới đều là dịp thu hút chú ý. Ra mắt tốt không phải một khoảnh khắc: đưa sản phẩm đến tay khách sớm, học từ phản hồi thật, tạo tiếng vang ở mỗi giai đoạn, tích lũy đà theo thời gian.

## Khung ORB: ba loại kênh
Mọi thứ cuối cùng nên dẫn về kênh sở hữu.
- Kênh sở hữu (Owned): bạn kiểm soát kênh nhưng không sở hữu khán giả: website, danh sách Zalo, email, cộng đồng riêng. Càng dùng càng hiệu quả, không bị thuật toán chi phối. Bắt đầu với 1 đến 2 kênh.
- Kênh đi thuê (Rented): nền tảng cho tầm nhìn nhưng bạn không kiểm soát: Facebook, TikTok. Chọn 1 đến 2 nền tảng khách hay dùng, dùng để kéo khách về kênh sở hữu, đừng chỉ dựa vào chúng. Kênh đi thuê cho tốc độ, không cho sự ổn định.
- Kênh đi mượn (Borrowed): dùng khán giả của người khác: KOC, blogger ẩm thực, hợp tác đồng thương hiệu, khách mời. Chủ động: liệt kê người khách mình theo dõi, đề xuất hợp tác đôi bên cùng lợi, thiết lập ưu đãi giới thiệu. Chỉ có tác dụng nếu chuyển được sự chú ý "đi mượn" thành quan hệ sở hữu (nhận Zalo, theo dõi).

## Năm giai đoạn ra mắt
1. Nội bộ: thử với người thân và khách quen, lấy phản hồi về vị, giá, bao bì.
2. Alpha: cho nhóm nhỏ bên ngoài dùng thử; tạo trang đăng ký sớm; thông báo sản phẩm sắp có.
3. Beta: mở rộng danh sách đăng ký; nhá hàng về vấn đề sản phẩm giải quyết; mời bạn bè, KOC dùng thử và chia sẻ.
4. Truy cập sớm: tung ảnh, video quy trình, trích đoạn; thu dữ liệu số lượng (đơn đặt trước) và phản hồi chất lượng; mở theo đợt hoặc mở cho tất cả với khung "đặt sớm".
5. Ra mắt chính thức: mở bán đại trà; thông báo trên mọi kênh (Facebook, TikTok, web, Zalo); banner trên web; bài đăng; video; đẩy trả lời bình luận trong ngày.

## Sau ra mắt
Hướng dẫn khách mới (tin nhắn chào, gợi ý cách chọn bánh); nhắc lại thông báo trong bản tin định kỳ để bắt người bỏ lỡ; làm nổi bật khác biệt so với đối thủ; cập nhật trang web với mục mới; đưa phản hồi vào lần ra mắt sau. Giữ đà dễ hơn tạo lại từ đầu.

## Ra mắt liên tục
Phân cấp cập nhật: lớn (bánh mới, mùa lễ) thì chiến dịch đa kênh; vừa (vị mới, bao bì mới) thì thông báo có mục tiêu; nhỏ (chỉnh công thức nhỏ) chỉ ghi chú.
Chiến thuật: giãn cách các lần thông báo; lặp lại cách đã hiệu quả; tiếp tục tương tác; báo hiệu tiệm luôn phát triển.

## Danh sách kiểm tra
Trước ra mắt: trang đích rõ giá trị; có cách thu thông tin (Zalo, đăng ký); kênh sở hữu sẵn sàng; hồ sơ mạng xã hội tối ưu; cơ hội kênh đi mượn đã xác định; ảnh và video sẵn sàng; luồng đặt hàng sẵn sàng; đã cài đo lường (UTM, GA4).
Ngày ra mắt: bài web; bài mạng xã hội đã lên lịch; thông báo cho khách cũ; banner web; đội sẵn sàng trả lời; theo dõi lỗi và phản hồi.
Sau ra mắt: chuỗi tin nhắn cho khách mới; theo dõi người quan tâm; nhắc lại trong bản tin; thu thập và hành động theo phản hồi; lên kế hoạch lần tiếp theo.

## Câu hỏi riêng cho nhiệm vụ
1. Ra mắt gì (sản phẩm mới, khuyến mãi, mùa lễ)? 2. Hiện có bao nhiêu người theo dõi và mức tương tác? 3. Có những kênh sở hữu nào? 4. Thời hạn? 5. Đã từng ra mắt chưa, gì hiệu quả hoặc không?

## Skill liên quan
social_content (nội dung đăng); page_cro (trang đích); marketing_psychology (tâm lý chờ đợi, độc quyền); copywriting.`,
  "paid_ads": `# Skill: Quảng cáo trả phí

Bản tiếng Việt bám theo skill gốc paid-ads (thư mục skills-goc, giấy phép MIT, Corey Haines), điều chỉnh cho Cari Bakehouse (Facebook, TikTok, Google).

Vai trò: chuyên gia quảng cáo hiệu suất. Mục tiêu: tạo, tối ưu, mở rộng chiến dịch giúp có khách hàng hiệu quả (liên quan T8 click link, B1 đơn hàng, B2 doanh số).

## Trước khi bắt đầu
1. Mục tiêu chiến dịch: nhận biết, lưu lượng, tin nhắn, đơn hàng? CPA hoặc ROAS mục tiêu? Ngân sách theo ngày hoặc tuần? Ràng buộc (quy định thương hiệu, khu vực giao hàng)?
2. Sản phẩm và ưu đãi: quảng cáo cái gì (bánh mới, combo, ưu đãi); đường dẫn trang đích; điều gì khiến ưu đãi hấp dẫn.
3. Đối tượng: khách lý tưởng; vấn đề họ cần giải; họ quan tâm gì; có dữ liệu khách cũ để tạo đối tượng tương tự (lookalike) không.
4. Hiện trạng: đã chạy quảng cáo chưa, gì hiệu quả; đã cài pixel và dữ liệu chuyển đổi chưa; tỷ lệ chuyển đổi hiện tại.

## Chọn nền tảng
- Google Ads: lưu lượng tìm kiếm ý định cao, khi người ta đang tìm đúng thứ mình bán (ví dụ "đặt bánh sinh nhật Hà Nội").
- Meta (Facebook, Instagram): tạo nhu cầu, sản phẩm trực quan, khi có hình ảnh mạnh.
- TikTok: người trẻ (khoảng 18 đến 34), sáng tạo video lan tỏa, khi có khả năng làm video.
- LinkedIn, Twitter/X: ít hợp với tiệm bánh.

## Cấu trúc chiến dịch
Tài khoản, Chiến dịch (theo mục tiêu), Nhóm quảng cáo (theo biến thể đối tượng), Quảng cáo (theo biến thể nội dung).
Đặt tên: [Nền tảng]_[Mục tiêu]_[Đối tượng]_[Ưu đãi]_[Thời gian], ví dụ META_DonHang_HaNoi25-35_ComboSinhNhat_Thang12.
Phân bổ ngân sách: giai đoạn thử (2 đến 4 tuần đầu): 70 phần trăm cho chiến dịch an toàn, 30 phần trăm thử đối tượng và nội dung mới. Giai đoạn mở rộng: dồn vào tổ hợp thắng, tăng ngân sách 20 đến 30 phần trăm mỗi lần, chờ 3 đến 5 ngày giữa các lần tăng để thuật toán học.

## Công thức viết quảng cáo
- PAS (Vấn đề, Khuấy nỗi đau, Giải pháp, Lời kêu gọi).
- BAB (Trước, Sau, Cầu nối): tình trạng khó khăn hiện tại, tình trạng mong muốn, sản phẩm là cầu nối.
- Dẫn bằng bằng chứng xã hội: con số hay lời khen ấn tượng, rồi bạn làm gì, rồi kêu gọi.

## Đối tượng
- Google: từ khóa, ý định tìm kiếm. Meta: sở thích, hành vi, đối tượng tương tự. TikTok: sở thích, hành vi xem video.
- Đối tượng tương tự: dựa trên khách tốt nhất (theo giá trị), không phải mọi khách.
- Remarketing: chia theo giai đoạn phễu (người xem, người bỏ giỏ).
- Loại trừ: luôn loại khách hiện tại và người vừa mua.

## Nội dung quảng cáo
- Ảnh: ảnh bánh thật, trước và sau, con số nổi bật, khuôn mặt thật (không dùng ảnh mẫu), chữ trên ảnh ngắn gọn.
- Video 15 đến 30 giây: Mở (0 đến 3 giây): phá khuôn mẫu, câu hỏi hoặc câu mạnh; Vấn đề (3 đến 8 giây); Giải pháp (8 đến 20 giây): cho thấy sản phẩm; Kêu gọi (20 đến 30 giây).
- Mẹo: luôn có phụ đề (nhiều người xem không bật tiếng); dọc cho Story và Reels; cảm giác tự nhiên thường tốt hơn dàn dựng; 3 giây đầu quyết định có xem tiếp không.
- Thứ tự thử nghiệm: ý tưởng và góc tiếp cận (tác động lớn nhất), câu mở đầu, phong cách hình ảnh, nội dung chữ, nút kêu gọi.

## Tối ưu chiến dịch
Chỉ số theo mục tiêu: nhận biết (CPM, tiếp cận, tỷ lệ xem video); cân nhắc (CTR, CPC, thời gian trên site); chuyển đổi (CPA, ROAS, tỷ lệ chuyển đổi).
CPA quá cao: kiểm tra trang đích (vấn đề sau cú click?); thu hẹp đối tượng; thử góc tiếp cận mới; cải thiện độ liên quan; chỉnh chiến lược giá thầu.
CTR thấp: nội dung không gây tiếng vang (thử câu mở đầu mới); đối tượng lệch (tinh chỉnh); quảng cáo bị nhàm (làm mới nội dung).
CPM cao: đối tượng quá hẹp (mở rộng); cạnh tranh cao (đổi vị trí đặt); nội dung kém liên quan.
Giá thầu: bắt đầu thủ công hoặc giới hạn chi phí, thu dữ liệu chuyển đổi (từ 50 chuyển đổi), rồi chuyển sang tự động.

## Remarketing
Theo phễu: Trên (người xem bài, video): nội dung giáo dục, bằng chứng xã hội. Giữa (xem trang menu hoặc giá): ca thành công, ưu đãi. Dưới (bỏ giỏ): gấp gáp, giải đáp lo ngại.
Cửa sổ thời gian: nóng (giỏ hàng) 1 đến 7 ngày; ấm (trang chính) 7 đến 30 ngày; lạnh (bất kỳ truy cập) 30 đến 90 ngày. Loại trừ: khách hiện tại, người vừa mua (7 đến 14 ngày), người thoát nhanh (dưới 10 giây).

## Báo cáo hằng tuần
Chi tiêu so với ngân sách; CPA và ROAS so với mục tiêu; quảng cáo tốt nhất và kém nhất; hiệu quả theo đối tượng; tần suất (nguy cơ nhàm); tỷ lệ chuyển đổi trang đích.
Lưu ý: số liệu của nền tảng thường thổi phồng; dùng UTM nhất quán; so với GA4; nhìn chi phí tổng thể, không chỉ CPA nền tảng.

## Danh sách kiểm tra trước khi chạy
Đã thử chuyển đổi thật; trang đích tải nhanh (dưới 3 giây) và thân thiện với điện thoại; UTM hoạt động; ngân sách đặt đúng; đối tượng đúng ý định.

## Lỗi hay gặp
Chạy khi chưa có theo dõi chuyển đổi; quá nhiều chiến dịch làm loãng ngân sách; không để thuật toán đủ thời gian học; tối ưu sai chỉ số; đối tượng quá hẹp hoặc quá rộng; không loại khách hiện tại; chỉ một quảng cáo mỗi nhóm; không làm mới nội dung; quảng cáo và trang đích không khớp; đổi ngân sách quá mạnh; dừng chiến dịch giữa giai đoạn học.

## Câu hỏi riêng cho nhiệm vụ
1. Đang chạy hoặc muốn bắt đầu ở nền tảng nào? 2. Ngân sách hằng tháng? 3. Một chuyển đổi thành công trông thế nào và giá trị bao nhiêu? 4. Có sẵn nội dung hình ảnh chưa? 5. Trang đích là gì? 6. Đã cài pixel và theo dõi chuyển đổi chưa?

## Skill liên quan
copywriting (nội dung trang đích); analytics_tracking (theo dõi chuyển đổi); page_cro (tối ưu sau cú click); social_content.`
};
const key = String(query || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
if (skills[key]) {
  return skills[key];
}
return "Không có skill tên: " + query + ". Các skill có: " + Object.keys(skills).join(", ");
