# Mẫu website demo – MITSOFT

Bộ 28 mẫu website tĩnh (24 ngành; thời trang, mỹ phẩm, cà phê, nhà hàng có 2 kiểu giao diện) (HTML/CSS/JS thuần, không cần build) để show khách hàng. Chạy thẳng trên GitHub Pages, tương thích điện thoại.

| Thư mục | Ngành | Tính năng nổi bật |
|---|---|---|
| `tiem-nail/` | Tiệm nail | Thử màu sơn trên ảnh, bảng giá dạng tab, combo, form đặt lịch chọn thợ |
| `my-pham/` | Mỹ phẩm | Bài test loại da, lọc/tìm sản phẩm, giỏ hàng (lưu localStorage), flash sale đếm ngược |
| `ca-phe/` | Quán cà phê | Menu theo nhóm, đặt món mang đi, trạng thái mở/đóng cửa theo giờ thực |
| `vat-lieu-xay-dung/` | Vật liệu xây dựng | Bảng giá lọc được, công cụ dự toán vật liệu (đổ sàn, xây tường, lát nền), form báo giá |
| `nha-hang/` | Nhà hàng | Thực đơn có ảnh, set menu, đặt bàn chọn ngày/giờ/số khách/khu vực |
| `phong-kham/` | Phòng khám | Đặt lịch 4 bước (chuyên khoa → bác sĩ → giờ trống → thông tin), mã lịch hẹn |
| `spa/` | Spa & thẩm mỹ | Tự chọn liệu trình (cộng giá, thời gian, giảm 10% từ 2 dịch vụ), thẻ quà tặng xem trước, giờ trống, thanh gọi nhanh |
| `thoi-trang/` | Shop thời trang | Gợi ý size theo chiều cao cân nặng, đổi màu xem ngay, chọn size, giỏ hàng (miễn phí ship từ 499K) |
| `tieng-anh/` | Trung tâm tiếng Anh | Kiểm tra trình độ 5 câu gợi ý lớp, lịch khai giảng lọc theo khóa, giữ chỗ, đăng ký học thử |
| `homestay/` | Homestay | Lịch phòng trống, tính số đêm + phụ thu cuối tuần, lọc phòng theo số khách, giữ phòng |
| `nha-khoa/` | Nha khoa | Bảng giá theo nhóm, tính trả góp theo tháng, kéo so sánh trước – sau, đặt lịch tư vấn |
| `salon-toc/` | Salon tóc / Barber | Nhắn nhanh để đặt (gõ "mai 9h cắt + nhuộm với Linh" là tự điền ngày, giờ trống gần nhất, thợ, dịch vụ, kiểu, màu), chọn thợ trước hoặc bảng giờ trống tất cả thợ, chọn màu nhuộm, nhắc cắt lại sau 3/4/6 tuần, Lịch của tôi (lần trước, màu đã dùng, đặt lại 1 chạm; lưu localStorage `salon-toc-lich`), tra điểm thành viên |
| `gym/` | Phòng gym / Yoga | Lịch lớp theo tuần lọc theo môn, giữ chỗ, gói tháng/quý/năm, tính BMI |
| `tiem-banh/` | Tiệm bánh | Đặt bánh kem (mẫu, cỡ, cốt, chữ xem trước trên ảnh), bánh hằng ngày, giỏ hàng, phí giao |
| `dien-thoai/` | Điện thoại, phụ kiện | 6 danh mục (điện thoại, máy tính bảng, laptop, đồng hồ, tai nghe, phụ kiện), flash sale đếm ngược, mua kèm giảm 10%, giỏ hàng, thu cũ đổi mới, so sánh 3 máy, trả góp, tra bảo hành IMEI, hệ thống cửa hàng |
| `thu-cung/` | Thú cưng, pet shop | Lọc chó / mèo, tính khẩu phần ăn theo cân nặng, bảng giá spa theo cân nặng + đặt lịch tắm tỉa, giỏ hàng |
| `thuc-pham-sach/` | Thực phẩm sạch | Chợ online theo nhóm, hộp rau theo tuần (số người, loại hộp, số lần giao), tra nguồn gốc mã lô, khung giờ giao |
| `me-va-be/` | Mẹ và bé | Lọc theo tuổi bé, chọn size tã theo cân nặng + số bịch mỗi tháng, danh sách đồ đi sinh lưu localStorage |
| `cong-ty/` | Web giới thiệu công ty (vận tải) | Tuyến chạy mỗi ngày, tính cước ghép xe / nguyên xe, năng lực; dịch vụ, dự án, tin tức có trang chi tiết; tuyển dụng, form báo giá |
| `bat-dong-san/` | Bất động sản | Lọc mua / thuê, khu vực, giá, phòng ngủ, sắp xếp; khu vực nổi bật; tính khoản vay; đặt lịch xem nhà; ký gửi |
| `thoi-trang-app/` | Thời trang kiểu ứng dụng | Banner tự đổi, flash sale, chọn màu / size trên tấm trượt lên, bảng size, phối nguyên set giảm 10%, thẻ thành viên, thanh tab dưới |
| `ca-phe-app/` | Cà phê kiểu ứng dụng | Chọn 1 trong 3 cửa hàng (mở / đóng theo giờ), đến lấy hoặc giao, nóng / đá, sữa, độ ngọt, món quen đặt lại 1 chạm, thẻ tích ly; gọi món tại bàn (`?ban=03`), tem ly, QR chuyển khoản |
| `my-pham-tap-chi/` | Mỹ phẩm kiểu tạp chí | Bìa chuyên đề, tự xếp quy trình sáng / tối theo loại da, từ điển thành phần, kệ biên tập, bài viết chi tiết, túi hàng |
| `nha-hang-sang-trong/` | Nhà hàng tối sang trọng | Thực đơn nếm thử 7 món + kèm vang theo số khách, gọi món đổi ảnh lớn, chọn khu ngồi, giờ trống, đặt bàn ra mã |
| `tra-sua/` | Trà sữa, đồ uống | Size, đường, đá, tối đa 3 topping, quay chọn món, giờ mở cửa thật, đến lấy chọn giờ, thẻ 8 ly tặng 1; gọi món tại bàn (`?ban=05`), tem dán từng ly, QR chuyển khoản, dải "Hôm nay ở Lúm" (số minh họa) |
| `giay-dep/` | Giày dép, túi xách | Đo chân ra size EU (nhớ size), chọn màu đổi ảnh, size hết hàng, flash sale, mua theo nhu cầu, thử tại cửa hàng |
| `hoa-tuoi/` | Hoa tươi, quà tặng | Cỡ, giấy gói, quà kèm, viết thiệp xem trước, ngày + khung giờ giao, giấu tên người gửi, nhắc ngày kỷ niệm, bài Góc hoa |
| `noi-that/` | Nội thất, gia dụng | Mua theo phòng, đổi chất liệu / màu vải, đặt thử vào phòng (sơ đồ, lối đi), trả góp 0% |

Các mẫu `*-app`, `tra-sua`, `giay-dep`, `hoa-tuoi`, `noi-that` dùng chung bộ khung kiểu ứng dụng `assets/kieu-app.css` + `assets/kieu-app.js`: mỗi trang chỉ khai báo `window.APP` (màu, danh mục, sản phẩm, tùy chọn, thẻ thành viên) và gắn chỗ `data-ka="banner|dm|flash|hang|luoi|tk"`; phần riêng của ngành viết thêm trong trang qua các móc `sheetExtra / sheetReady / sheetCheck / sheetNote / gioReady`. Quán đồ uống bật thêm: `taiBan` (link `?ban=05` = gọi món tại bàn, không phí giao, không cần số điện thoại; ô `data-ka="taiban" data-ban="05,12"` dựng khối thử), `temLy` + `temTen` (tem dán từng ly trong giỏ và sau khi đặt), `qrPay: {nh, stk, chu}` (chọn chuyển khoản QR / tiền mặt; mã QR chỉ minh họa, `KA.qr(chữ)`). Trên máy tính, tấm sản phẩm hiện giữa màn hình và giỏ hàng trượt bên phải; trên điện thoại là tấm trượt từ dưới lên và có thanh tab dưới.

Hướng dẫn dùng web: `assets/huong-dan.js` (`window.HD[thư-mục-mẫu]`) ghi các chức năng của từng mẫu, mỗi mục gồm tên, link thử ngay, giới thiệu, các bước, mẹo. `chan-trang.js` tự tải tệp này và thêm hàng "Hướng dẫn dùng web" ở chân trang (trước dòng ©); mỗi nút mở `trang.html?p=hd-<mã>`, do `trang-con.js` dựng thành trang hướng dẫn. Thêm chức năng mới cho mẫu thì mời bạn thêm mục hướng dẫn ở đây rồi chạy `cap-nhat-phien-ban.sh`.

`index.html` ở gốc là trang tổng hợp, xem trước từng mẫu trong khung điện thoại.

## Đưa lên GitHub Pages

```bash
cd mau-web-demo
git init && git add . && git commit -m "Mẫu website demo"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/mau-web-demo.git
git push -u origin main
```

Vào **Settings → Pages → Source: Deploy from a branch → main / (root)**. Sau 1–2 phút trang có tại `https://<tai-khoan>.github.io/mau-web-demo/`.

## Ghi chú
- Ảnh lấy từ Unsplash (miễn phí dùng thương mại), font từ Google Fonts.
- Các form chỉ là giả lập phía trình duyệt, chưa gửi dữ liệu đi đâu. Khi làm cho khách thật, nối form với Google Sheets, email hoặc Zalo OA.
- Số điện thoại, địa chỉ, tên thương hiệu đều là nội dung mẫu: thay trước khi giao cho khách.

## Bản chính trên web công ty: https://mitsoft.com.vn/mau-web/
- Mỗi trang có `<link rel="canonical">` trỏ về mitsoft.com.vn; mở từ GitHub Pages thì tự chuyển sang mitsoft.com.vn.
- Sửa mẫu ở đây xong, chép sang web công ty rồi commit repo mit-web và chạy cập nhật máy chủ:

```bash
rsync -a --delete --exclude .git --exclude README.md --exclude .DS_Store "/Users/vqtien/Documents/Documents/Công ty MITSOFT/mau-web-demo/" /Users/vqtien/Documents/www/web/mitsoft/mit-web/resources/mau-web/
```
- Trang mẫu mới thêm: nhớ thêm 2 dòng canonical + script chuyển trang như các trang khác.
- Trang chi tiết riêng (dịch vụ, tin tức, căn nhà, bài viết…): khai báo `window.TRANG = { 'khoa': {nhom, ve, nho, ten, anh, tom, nut, html} }` trong `du-lieu.js` của mẫu, link `trang.html?p=khoa` (trang.html phải nạp `du-lieu.js`). Màu nút ở trang con lấy `--tc-ac` trên `.ft`, không có thì `--ft-ac`.

## Chân trang chung

`assets/chan-trang.css` và `assets/chan-trang.js` dùng chung cho mọi mẫu: logo, biểu tượng mạng xã hội (`<a data-mxh="facebook">`), liên kết Giới thiệu / Liên hệ / Tuyển dụng và chính sách (`<a data-cs="doi-tra">` mở hộp nội dung minh họa). Mẫu mới chép khối `<footer>` của một mẫu có sẵn rồi đổi tên, địa chỉ, màu nhấn `--ft-ac`.

## Biểu tượng tab (favicon)

Mỗi mẫu dùng `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,...">`. Phần SVG phải mã hóa hết bằng `encodeURIComponent` (cả dấu `"` và `#`), nếu không trình duyệt hiện biểu tượng quả địa cầu.

## Thanh công cụ mẫu

`assets/chan-trang.js` tự gắn thanh ở góc dưới trái mỗi mẫu: nút **Mẫu khác** (về danh sách) và nút xem giao diện **Máy tính / Máy tính bảng (820×1180) / Điện thoại (390×844)**. Khung giữ đúng chiều rộng thiết bị (cỡ chữ thật), màn hình thấp thì khung ngắn lại chứ không thu nhỏ chữ. Thanh tự ẩn khi mẫu nằm trong khung (xem trước ở trang tổng hợp, khung thiết bị). Trên màn hình dưới 900px chỉ còn nút Mẫu khác.


## Trang con (danh mục, sản phẩm, trang chính sách)

- `trang.html?p=<khóa>` (cả 15 mẫu): trang Giới thiệu, Tuyển dụng, các chính sách. Link ở chân trang (`data-cs`) tự trỏ về đây; riêng biểu tượng mạng xã hội vẫn mở hộp thông báo.
- `danh-muc.html?c=<mã danh mục>` và `san-pham.html?id=<mã>` (5 mẫu bán hàng: mỹ phẩm, thời trang, vật liệu xây dựng, tiệm bánh, điện thoại): danh sách danh mục kèm số lượng, lọc giá, lọc hãng, sắp xếp; trang sản phẩm có ảnh, lựa chọn (size, màu, dung lượng), mô tả dài, bảng thông tin, sản phẩm liên quan, giỏ hàng lưu trong máy.
- Dữ liệu: `<mẫu>/du-lieu.js` (`window.CH`). Mã sản phẩm sinh từ tên (bỏ dấu, nối bằng `-`), nên tên trong `du-lieu.js` phải trùng tên ở `index.html`.
- Mô tả dài = đoạn riêng của sản phẩm (`mo`) + các đoạn chung của danh mục (`noi_dung[dm].doan`, `{ten}` thay bằng tên sản phẩm) + điểm nổi bật + hướng dẫn.
- Các trang con không chép đầu trang, chân trang: `assets/trang-con.js` tải `index.html` cùng thư mục rồi mượn đầu trang, chân trang, CSS, phông, màu nhấn (`--ft-ac`). Sửa trang chủ là trang con đổi theo.

## Mã phiên bản

Máy chủ cho trình duyệt giữ tệp .js/.css 30 ngày, nên các trang gọi tệp dùng chung và `du-lieu.js` kèm `?v=<mã>`. Sửa các tệp này xong, mời bạn chạy:

```bash
./cap-nhat-phien-ban.sh
```

## Nút báo giá

`assets/bao-gia.js`: phần tử có `data-quote="web"` (kèm `data-mau="<thư mục mẫu>"`) mở form báo giá của web công ty (`/bao-gia?loai=web&mau=…`) trong khung nổi. Có trên trang danh sách (nút Nhận báo giá, Báo giá mẫu này ở từng thẻ, khối liên hệ) và thanh công cụ của mọi mẫu. Ngoài mitsoft.com.vn thì mở trang báo giá ở tab mới.
