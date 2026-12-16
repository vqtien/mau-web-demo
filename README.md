# Mẫu website demo – MITSOFT

Bộ 6 mẫu website tĩnh (HTML/CSS/JS thuần, không cần build) để show khách hàng. Chạy thẳng trên GitHub Pages, tương thích điện thoại.

| Thư mục | Ngành | Tính năng nổi bật |
|---|---|---|
| `tiem-nail/` | Tiệm nail | Thử màu sơn trên ảnh, bảng giá dạng tab, combo, form đặt lịch chọn thợ |
| `my-pham/` | Mỹ phẩm | Bài test loại da, lọc/tìm sản phẩm, giỏ hàng (lưu localStorage), flash sale đếm ngược |
| `ca-phe/` | Quán cà phê | Menu theo nhóm, đặt món mang đi, trạng thái mở/đóng cửa theo giờ thực |
| `vat-lieu-xay-dung/` | Vật liệu xây dựng | Bảng giá lọc được, công cụ dự toán vật liệu (đổ sàn, xây tường, lát nền), form báo giá |
| `nha-hang/` | Nhà hàng | Thực đơn có ảnh, set menu, đặt bàn chọn ngày/giờ/số khách/khu vực |
| `phong-kham/` | Phòng khám | Đặt lịch 4 bước (chuyên khoa → bác sĩ → giờ trống → thông tin), mã lịch hẹn |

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
