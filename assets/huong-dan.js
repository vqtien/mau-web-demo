// Hướng dẫn dùng các chức năng của từng mẫu: hiện thành hàng "Hướng dẫn dùng web" ở chân trang (assets/chan-trang.js),
// mỗi mục mở trang trang.html?p=hd-<mã> (assets/trang-con.js).
// Mỗi mục: [mã, tên, link thử ngay, giới thiệu ngắn, [các bước], mẹo]. Link bắt đầu bằng # là mục trên trang chủ của mẫu.
window.HD = {
  'tra-sua': [
    ['ban', 'Gọi món tại bàn', '?ban=05', 'Ngồi tại quán, khách quét mã QR dán trên bàn là mở đúng thực đơn của bàn đó, gọi món không cần ra quầy.', ['Mở camera điện thoại, quét mã QR trên bàn (trong bản mẫu, bạn bấm nút "Thử ngồi Bàn 05").', 'Đầu trang hiện thanh "Bạn đang gọi món tại Bàn 05", mời bạn chọn món như bình thường.', 'Mở giỏ: chỉ cần ghi tên để quầy gọi (không bắt buộc), không cần số điện thoại, không tính phí giao.', 'Bấm "Gửi món cho quầy". Món pha xong sẽ mang ra tận bàn.'], 'Muốn chuyển sang giao tận nơi, bạn bấm "Đặt giao, đến lấy" trên thanh màu ở đầu trang.'],
    ['chon-mon', 'Chọn size, đường, đá, topping', '#menu', 'Mỗi ly chỉnh được theo đúng khẩu vị, giá tự cộng khi thêm topping.', ['Bấm vào món bạn thích, tấm chọn món trượt lên.', 'Chọn size (M, L), mức đường, mức đá.', 'Thêm tối đa 3 topping, giá ly tự cộng ngay.', 'Ghi chú cho quầy nếu cần, chọn số ly rồi bấm thêm vào giỏ.'], 'Cùng một món nhưng khác size hoặc topping sẽ thành 2 dòng riêng trong giỏ, quầy pha không nhầm.'],
    ['tem', 'Tem dán từng ly', '#menu', 'Mỗi ly có 1 tem ghi tên món, size, đường, đá, topping, nên đơn nhiều ly vẫn không nhầm.', ['Thêm món vào giỏ rồi mở giỏ.', 'Bấm "Xem trước tem dán ly" để xem tem của từng ly (Ly 1/3, Ly 2/3…).', 'Đặt xong, tem hiện lại kèm mã đơn, đúng như quầy sẽ dán lên ly.'], 'Đi mua hộ cả nhóm, bạn đọc tem là biết ly nào của ai.'],
    ['qr', 'Trả tiền bằng mã QR', '#menu', 'Chuyển khoản bằng mã QR có sẵn số tiền và nội dung, khỏi gõ tay, khỏi chuyển nhầm.', ['Ở bước đặt, chọn "Chuyển khoản QR".', 'Đặt xong, trang hiện mã QR, số tiền, nội dung chuyển khoản (mã đơn, số bàn).', 'Mở app ngân hàng, quét mã, xác nhận chuyển.', 'Bấm "Tôi đã chuyển khoản". Quầy kiểm tra tiền vào rồi bắt đầu pha.'], 'Bản mẫu dùng mã minh họa. Khi làm web thật, mã tạo theo tài khoản ngân hàng của quán.'],
    ['uong-gi', 'Hôm nay uống gì?', '#uong-gi', 'Chưa biết chọn món nào? Chọn tâm trạng, trang quay gợi ý giúp bạn.', ['Kéo xuống mục "Hôm nay uống gì?".', 'Chọn tâm trạng (muốn mát, muốn ngọt…).', 'Bấm quay, món được gợi ý hiện ra, bấm để đặt luôn.'], 'Dải "Hôm nay ở Lúm" ở đầu trang cho bạn biết 3 món bán chạy nhất trong ngày.'],
    ['tich-ly', 'Thẻ tích ly', '#tai-khoan', 'Mỗi ly được 1 dấu, đủ 8 ly tặng 1 ly.', ['Đặt món như bình thường.', 'Kéo xuống mục tài khoản để xem thẻ tích ly.', 'Đủ 8 dấu, lần đặt sau được tặng 1 ly.'], 'Thẻ lưu ngay trên điện thoại của bạn.']
  ],
  'ca-phe-app': [
    ['den-lay', 'Đặt trước, đến lấy', '#cua-hang', 'Đặt trước trên điện thoại, tới nơi đọc mã đơn là có ly, khỏi xếp hàng.', ['Chọn cửa hàng gần bạn (cửa hàng đang đóng sẽ ghi rõ).', 'Chọn món, chỉnh nóng / đá, loại sữa, độ ngọt.', 'Mở giỏ, chọn "Đến lấy", chọn giờ lấy.', 'Bấm đặt và ghi nhớ mã đơn để đọc ở quầy.'], 'Ở giỏ, bạn có thể đổi sang "Giao tận nơi" nếu không tiện ghé.'],
    ['quen', 'Món quen, đặt lại 1 chạm', './', 'Ly bạn hay uống được giữ lại, lần sau đặt lại chỉ 1 chạm.', ['Đặt một đơn bất kỳ.', 'Lần sau mở trang, khung chào ở đầu trang hiện ly bạn đã đặt (chưa đặt lần nào thì hiện món bán chạy).', 'Bấm vào ly đó để đặt lại.'], 'Món quen lưu trên chính điện thoại của bạn.'],
    ['ban', 'Gọi món tại bàn', '?ban=03', 'Ngồi lại quán, quét mã trên bàn để gọi món, món mang ra tận bàn.', ['Quét mã QR trên bàn (bản mẫu: bấm "Thử ngồi Bàn 03").', 'Chọn món như bình thường.', 'Mở giỏ: chỉ cần tên, không cần số điện thoại, không tính phí giao.', 'Bấm "Gửi món cho quầy".'], 'Mỗi ly có tem riêng ghi đúng món, bạn xem trước được ngay trong giỏ.'],
    ['qr', 'Trả tiền bằng mã QR', '#menu', 'Chuyển khoản đúng số tiền, đúng nội dung, không cần gõ tay.', ['Ở bước đặt, chọn "Chuyển khoản QR".', 'Đặt xong, quét mã QR bằng app ngân hàng.', 'Bấm "Tôi đã chuyển khoản" để báo quầy.'], 'Bản mẫu dùng mã minh họa, web thật dùng tài khoản của quán.'],
    ['tich-ly', 'Thẻ tích ly', '#tai-khoan', 'Mỗi ly 1 điểm, 10 điểm đổi 1 ly.', ['Đặt món như bình thường.', 'Xem điểm ở mục Tích điểm (thanh dưới cùng).', 'Đủ 10 điểm, đổi 1 ly miễn phí.'], '']
  ],
  'salon-toc': [
    ['nhan', 'Nhắn nhanh để đặt lịch', '#dat-lich', 'Gõ như nhắn tin cho tiệm, trang tự hiểu ngày, giờ, thợ, dịch vụ.', ['Trong ô "Nhắn nhanh để đặt", gõ ví dụ: "mai 9h cắt + nhuộm với Linh".', 'Trang tự điền ngày, giờ trống gần nhất, thợ, dịch vụ, kiểu, màu.', 'Giờ bạn gõ đã có khách, trang gợi ý giờ trống gần nhất.', 'Bấm "Đặt lịch giờ này", điền tên, số điện thoại rồi giữ chỗ.'], 'Bạn có thể gõ "thứ 7", "chiều mai 6 rưỡi", "bất kỳ thợ nào".'],
    ['bang-gio', 'Xem bảng giờ trống', '#dat-lich', 'Xem cùng lúc giờ trống của tất cả thợ, chọn ô nào cũng được.', ['Bấm "Xem bảng giờ trống".', 'Chọn ngày, các ô "Trống" là giờ còn nhận khách.', 'Bấm vào ô trống, hộp đặt lịch mở ra với đúng thợ và giờ đó.'], 'Muốn đi với thợ quen, bạn chọn "Chọn thợ trước".'],
    ['mau', 'Chọn màu nhuộm', '#dat-lich', 'Xem trước bảng màu, chọn màu ngay khi đặt lịch.', ['Chọn dịch vụ nhuộm.', 'Bảng màu hiện ra, bấm chọn màu bạn thích.', 'Màu đã chọn ghi trong lịch hẹn để thợ chuẩn bị thuốc.'], ''],
    ['lich-cua-toi', 'Lịch của tôi, đặt lại', '#lich-cua-toi', 'Xem lại lần trước làm gì, màu gì, đặt lại y như cũ chỉ 1 chạm.', ['Kéo xuống mục "Lần trước bạn làm gì?".', 'Nhập số điện thoại đã đặt lịch rồi bấm xem.', 'Bấm "Đặt lại như lần này", trang điền sẵn thợ, dịch vụ, màu.'], 'Đặt xong, bạn chọn nhắc cắt lại sau 3, 4 hoặc 6 tuần.']
  ],
  'tiem-nail': [
    ['thu-mau', 'Thử màu sơn trên ảnh', './', 'Bấm màu nào, móng trên ảnh đổi sang màu đó, chọn màu dễ hơn.', ['Ở ảnh móng đầu trang, bấm vào các chấm màu bên dưới.', 'Ảnh móng đổi màu ngay, tên màu hiện kèm.', 'Ưng màu nào, ghi tên màu vào ghi chú khi đặt lịch.'], 'Mục "Mẫu móng khách vừa làm" có nhiều mẫu, bạn có thể chụp lại đưa thợ xem.'],
    ['bang-gia', 'Xem bảng giá', '#bang-gia', 'Giá chia theo nhóm dịch vụ, có combo tiết kiệm.', ['Bấm các tab: móng tay, móng chân, nối và đắp, chăm sóc, combo.', 'Giá đã gồm cắt da, dũa form, dưỡng, không phát sinh thêm.', 'Ưng combo nào, bấm giữ chỗ combo đó.'], ''],
    ['dat-lich', 'Đặt lịch, chọn thợ', '#dat-lich', 'Đặt lịch trước để không phải chờ.', ['Điền họ tên, số điện thoại.', 'Chọn một hoặc nhiều dịch vụ, chọn thợ, ngày, giờ.', 'Bấm đặt lịch, tiệm gọi xác nhận trong 15 phút (trong giờ mở cửa).'], '']
  ],
  'my-pham': [
    ['test-da', 'Bài test loại da', '#quiz', 'Ba câu hỏi, chưa tới 30 giây, biết da bạn cần gì và nên dùng gì.', ['Kéo tới mục "Da bạn đang cần gì?", chọn câu trả lời đúng nhất với bạn.', 'Xong câu thứ 3, trang gợi ý quy trình và sản phẩm.', 'Bấm vào sản phẩm gợi ý để xem và thêm vào giỏ.'], ''],
    ['loc', 'Lọc, tìm sản phẩm', '#san-pham', 'Tìm nhanh đúng loại bạn cần.', ['Bấm các nút lọc theo nhóm sản phẩm.', 'Hoặc gõ tên vào ô tìm.'], ''],
    ['gio', 'Giỏ hàng, flash sale', '#san-pham', 'Thêm vào giỏ, giỏ được giữ lại khi bạn quay lại trang.', ['Bấm thêm vào giỏ ở sản phẩm.', 'Mở giỏ để chỉnh số lượng, xem tổng tiền.', 'Điền thông tin nhận hàng rồi đặt.'], 'Sản phẩm flash sale có đồng hồ đếm ngược, hết giờ là về giá cũ.']
  ],
  'ca-phe': [
    ['dat-mon', 'Đặt món mang đi', '#menu', 'Đặt trước, ghé lấy là có.', ['Bấm các tab để xem menu theo nhóm.', 'Bấm thêm món vào đơn.', 'Mở đơn, điền tên, số điện thoại, giờ lấy rồi gửi.'], 'Đầu trang hiện quán đang mở hay đã đóng theo giờ thật.'],
    ['khong-gian', 'Xem không gian, ghé quán', '#khong-gian', 'Xem ảnh quán, giờ mở cửa, đường tới quán.', ['Kéo tới mục không gian để xem ảnh.', 'Xem địa chỉ và giờ mở cửa ở mục ghé quán.'], '']
  ],
  'vat-lieu-xay-dung': [
    ['bang-gia', 'Tra bảng giá', '#bang-gia', 'Bảng giá vật liệu lọc được theo nhóm.', ['Chọn nhóm vật liệu hoặc gõ tên để lọc.', 'Xem giá theo đơn vị (bao, viên, m³…).'], ''],
    ['du-toan', 'Dự toán vật liệu', '#du-toan', 'Nhập diện tích, trang tính ra cần bao nhiêu vật liệu.', ['Chọn hạng mục: đổ sàn bê tông, xây tường hay lát nền.', 'Nhập diện tích (m²).', 'Trang tính lượng vật liệu cần (đã cộng 5% hao hụt) và chi phí ước tính.', 'Bấm gửi dự toán này để nhận giá chính xác.'], ''],
    ['bao-gia', 'Gửi yêu cầu báo giá', '#bao-gia', 'Gửi danh sách vật tư, cửa hàng báo giá lại.', ['Điền tên, số điện thoại, nội dung cần mua.', 'Bấm gửi, cửa hàng liên hệ báo giá.'], '']
  ],
  'nha-hang': [
    ['thuc-don', 'Xem thực đơn, set menu', '#thuc-don', 'Thực đơn có ảnh từng món, có set cho nhóm.', ['Bấm các tab để xem món theo nhóm.', 'Kéo tới set menu để xem các set theo số người.'], ''],
    ['dat-ban', 'Đặt bàn', '#dat-ban', 'Giữ bàn trước theo ngày, giờ, số khách.', ['Chọn số khách, ngày.', 'Chọn giờ (giờ gạch ngang là đã kín bàn).', 'Chọn khu vực: sảnh chính, sân vườn hoặc phòng riêng.', 'Điền tên, số điện thoại rồi xác nhận đặt bàn.'], 'Bàn được giữ 15 phút sau giờ hẹn.']
  ],
  'phong-kham': [
    ['dat-lich', 'Đặt lịch khám 4 bước', '#dat-lich', 'Đặt lịch trước, tới nơi không phải chờ lâu.', ['Chọn chuyên khoa.', 'Chọn bác sĩ.', 'Chọn giờ còn trống.', 'Điền thông tin, bấm đặt. Trang hiện mã lịch hẹn.'], 'Mời bạn ghi lại mã lịch hẹn để đọc ở quầy tiếp đón.'],
    ['bang-gia', 'Xem bảng giá, hỏi đáp', '#bang-gia', 'Giá khám, xét nghiệm và các câu hỏi thường gặp.', ['Kéo tới bảng giá để xem chi phí.', 'Bấm vào câu hỏi ở mục hỏi đáp để xem câu trả lời.'], '']
  ],
  'spa': [
    ['lieu-trinh', 'Tự chọn liệu trình', '#lieu-trinh', 'Chọn các dịch vụ bạn muốn, trang cộng giá và thời gian.', ['Bấm chọn từng dịch vụ.', 'Tổng tiền và tổng thời gian tự cộng.', 'Từ 2 dịch vụ trở lên được giảm 10%.'], ''],
    ['qua-tang', 'Thẻ quà tặng', '#qua-tang', 'Tặng người thân một buổi spa, xem trước thẻ ngay.', ['Ghi tên người nhận và lời chúc, thẻ xem trước đổi theo.', 'Chọn mệnh giá 500K, 1 triệu hoặc 2 triệu.', 'Bấm mua thẻ quà tặng. Thẻ có hạn 6 tháng.'], ''],
    ['dat-lich', 'Đặt lịch', '#dat-lich', 'Chọn giờ trống, giữ chỗ trước.', ['Chọn ngày, giờ còn trống.', 'Điền tên, số điện thoại rồi đặt lịch.'], 'Trên điện thoại có thanh gọi nhanh ở cuối màn hình.']
  ],
  'thoi-trang': [
    ['size', 'Gợi ý size', '#chon-size', 'Nhập chiều cao, cân nặng, trang gợi ý size vừa với bạn.', ['Kéo tới mục chọn size.', 'Nhập chiều cao, cân nặng.', 'Trang gợi ý size, dùng size đó khi chọn sản phẩm.'], ''],
    ['mua', 'Đổi màu, chọn size, đặt hàng', '#san-pham', 'Xem đúng màu trước khi mua.', ['Bấm các chấm màu, ảnh đổi theo.', 'Chọn size rồi thêm vào giỏ.', 'Mở giỏ, điền thông tin nhận hàng và đặt.'], 'Đơn từ 499K được miễn phí giao.']
  ],
  'tieng-anh': [
    ['kiem-tra', 'Kiểm tra trình độ', '#kiem-tra', 'Làm 5 câu là biết nên học lớp nào.', ['Trả lời 5 câu ngắn, mất khoảng 2 phút.', 'Trang gợi ý lớp hợp với trình độ của bạn.'], 'Làm bài không cần để lại số điện thoại.'],
    ['lich', 'Xem lịch khai giảng, giữ chỗ', '#lich', 'Lịch lớp sắp mở, lọc theo khóa.', ['Bấm tab khóa học để lọc lịch.', 'Bấm giữ chỗ ở lớp bạn muốn học.'], ''],
    ['hoc-thu', 'Đăng ký học thử', '#hoc-thu', 'Học thử 1 buổi miễn phí trước khi đăng ký.', ['Điền tên, số điện thoại, khóa quan tâm.', 'Bấm đăng ký, trung tâm gọi xếp lịch.'], '']
  ],
  'homestay': [
    ['phong', 'Tìm phòng hợp số khách', '#search', 'Lọc phòng theo số người ở.', ['Ở ô tìm phòng đầu trang, chọn số khách.', 'Danh sách chỉ còn những phòng vừa đủ chỗ.'], 'Giá mỗi đêm đã gồm bữa sáng cho số khách tiêu chuẩn.'],
    ['dat-phong', 'Xem lịch trống, giữ phòng', '#dat-phong', 'Xem ngày còn phòng, giá tự tính theo số đêm.', ['Bấm ngày nhận phòng rồi ngày trả phòng trên lịch.', 'Trang tính số đêm, phụ thu thứ 6, thứ 7 (+20%) và tổng tiền.', 'Bấm giữ phòng, trả tiền khi đến.'], 'Ngày gạch ngang là phòng đã kín.']
  ],
  'nha-khoa': [
    ['bang-gia', 'Xem bảng giá', '#bang-gia', 'Giá dịch vụ chia theo nhóm.', ['Bấm các tab nhóm dịch vụ để xem giá.'], ''],
    ['tra-gop', 'Tính trả góp', '#tra-gop', 'Biết trước mỗi tháng trả bao nhiêu.', ['Chọn dịch vụ.', 'Kéo mức trả trước, chọn 6, 12, 18 hoặc 24 tháng.', 'Trang tính số tiền mỗi tháng, bấm đặt lịch tư vấn gói đó.'], 'Trả góp 0% lãi qua thẻ tín dụng hoặc trả góp trực tiếp tại phòng khám.'],
    ['truoc-sau', 'So sánh trước – sau', '#truoc-sau', 'Kéo thanh giữa ảnh để xem răng trước và sau điều trị.', ['Kéo thanh dọc trên ảnh sang trái hoặc phải.'], ''],
    ['dat-lich', 'Đặt lịch tư vấn', '#dat-lich', 'Đặt lịch khám, tư vấn miễn phí.', ['Điền tên, số điện thoại, vấn đề răng.', 'Bấm đặt lịch, phòng khám gọi xác nhận.'], '']
  ],
  'gym': [
    ['lich-lop', 'Xem lịch lớp, giữ chỗ', '#lich-lop', 'Lịch lớp trong tuần, lọc theo môn.', ['Bấm môn bạn thích để lọc lịch.', 'Chọn ngày trong tuần.', 'Bấm "Giữ chỗ" ở lớp còn chỗ.'], 'Lớp đông sẽ ưu tiên người đã giữ chỗ.'],
    ['goi-tap', 'Chọn gói tập', '#goi-tap', 'So sánh gói 1 tháng, 3 tháng, 12 tháng.', ['Bấm chọn thời hạn để xem giá từng gói.', 'Gói 3 tháng giảm 10%, gói 12 tháng giảm 25%.'], 'Mọi gói đều có tủ đồ, khăn, nước uống và đo InBody hằng tháng.'],
    ['bmi', 'Tính BMI', '#bmi', 'Biết cân nặng của bạn đang ở mức nào.', ['Kéo thanh chiều cao, cân nặng.', 'Trang tính BMI, cho biết cơ thể đang ở mức nào và nên bắt đầu từ lớp nào.'], ''],
    ['tap-thu', 'Đăng ký tập thử', '#tap-thu', 'Tập thử miễn phí trước khi đăng ký gói.', ['Điền tên, số điện thoại rồi gửi.'], '']
  ],
  'tiem-banh': [
    ['banh-kem', 'Đặt bánh kem', '#banh-kem', 'Chọn mẫu, cỡ, cốt bánh, xem trước chữ trên bánh.', ['Chọn mẫu bánh, cỡ bánh, cốt bánh.', 'Gõ chữ muốn ghi (tối đa 28 ký tự), ảnh bánh hiện chữ xem trước.', 'Chọn món thêm kèm, ngày và khung giờ nhận bánh.', 'Bấm thêm bánh kem vào giỏ.'], 'Bánh kem mời bạn đặt trước ít nhất 1 ngày.'],
    ['hang-ngay', 'Bánh hằng ngày, đặt giao', '#hang-ngay', 'Bánh mì, bánh ngọt ra lò mỗi ngày.', ['Thêm bánh vào giỏ.', 'Mở giỏ, xem phí giao, điền thông tin rồi đặt.'], '']
  ],
  'dien-thoai': [
    ['mua', 'Chọn máy, mua kèm', '#san-pham', 'Lọc theo hãng, mua kèm phụ kiện được giảm.', ['Chọn danh mục và hãng.', 'Bấm vào máy để xem, chọn phụ kiện mua kèm (giảm 10%).', 'Thêm vào giỏ và đặt hàng.'], 'Sản phẩm flash sale có đồng hồ đếm ngược.'],
    ['thu-cu', 'Thu cũ đổi mới', '#thu-cu', 'Biết máy cũ được bao nhiêu tiền trước khi mang tới.', ['Chọn máy đang dùng và tình trạng máy.', 'Chọn máy muốn lên đời.', 'Trang báo giá thu tham khảo và số tiền cần bù.'], 'Nhân viên kiểm tra máy tại tiệm để chốt giá chính xác.'],
    ['tra-gop', 'Tính trả góp', '#tra-gop', 'Xem số tiền trả mỗi tháng.', ['Chọn máy, số tiền trả trước, số tháng.', 'Trang tính tiền mỗi tháng, bạn có thể giữ máy.'], ''],
    ['bao-hanh', 'Tra bảo hành', '#bao-hanh', 'Tra hạn bảo hành bằng số IMEI.', ['Nhập số IMEI (bấm *#06# trên máy để xem; bản mẫu: thử 356789012345678).', 'Bấm tra cứu, trang hiện hạn bảo hành.'], '']
  ],
  'thu-cung': [
    ['khau-phan', 'Tính khẩu phần ăn', '#khau-phan', 'Biết bé cần ăn bao nhiêu hạt mỗi ngày, một túi dùng được bao lâu.', ['Chọn chó hay mèo.', 'Chọn cân nặng, độ tuổi, mức vận động.', 'Trang tính lượng hạt mỗi ngày và số ngày dùng hết một túi.'], ''],
    ['spa', 'Đặt lịch tắm, tỉa lông', '#spa', 'Giá theo cân nặng, đặt giờ trước.', ['Xem giá theo cân nặng của bé.', 'Chọn ngày, giờ trống rồi đặt lịch.'], ''],
    ['mua', 'Mua đồ cho bé', '#san-pham', 'Lọc riêng đồ cho chó hoặc mèo.', ['Bấm lọc chó hoặc mèo.', 'Thêm vào giỏ, mở giỏ để đặt.'], '']
  ],
  'thuc-pham-sach': [
    ['cho', 'Đi chợ online', '#san-pham', 'Chọn rau, thịt, cá theo nhóm, chọn khung giờ giao.', ['Bấm nhóm hàng để lọc.', 'Thêm vào giỏ.', 'Chọn khung giờ giao, điền thông tin rồi đặt.'], ''],
    ['hop-rau', 'Đặt hộp rau theo tuần', '#hop-rau', 'Mỗi tuần một hộp rau đủ cho cả nhà.', ['Chọn số người trong nhà.', 'Chọn loại hộp: rau củ quả, rau + thịt cá hoặc ăn chay.', 'Chọn giao 1 hay 2 lần mỗi tuần, trang tính giá.'], 'Bạn có thể bỏ tuần hoặc đổi món qua Zalo trước 1 ngày.'],
    ['nguon-goc', 'Tra nguồn gốc', '#nguon-goc', 'Nhập mã lô trên bao bì để biết nông trại, ngày thu hoạch.', ['Nhập mã lô in trên tem (bản mẫu: thử MOC-2412).', 'Bấm tra cứu, trang hiện nông trại, ngày thu hoạch, kết quả kiểm tra dư lượng thuốc.'], '']
  ],
  'me-va-be': [
    ['tuoi', 'Lọc đồ theo tuổi bé', '#san-pham', 'Chỉ xem đồ hợp với tuổi của bé.', ['Bấm độ tuổi của bé.', 'Danh sách chỉ còn sản phẩm phù hợp.'], ''],
    ['ta', 'Chọn size tã', '#chon-ta', 'Biết size tã và số bịch cần mỗi tháng.', ['Nhập cân nặng của bé.', 'Chọn loại tã.', 'Trang gợi ý size và số bịch mỗi tháng.'], ''],
    ['do-di-sinh', 'Danh sách đồ đi sinh', '#do-di-sinh', 'Đánh dấu món đã chuẩn bị, trang nhớ giúp bạn.', ['Bấm vào từng món khi đã chuẩn bị xong.', 'Thanh phần trăm cho biết đã chuẩn bị được bao nhiêu.', 'Muốn đánh dấu lại, bấm "Làm lại từ đầu".'], 'Danh sách được lưu trên điện thoại, lần sau mở vẫn còn.']
  ],
  'cong-ty': [
    ['tinh-cuoc', 'Tính cước vận chuyển', '#tinh-cuoc', 'Ước tính cước ghép xe hoặc nguyên xe.', ['Chọn nơi lấy hàng, nơi giao.', 'Chọn ghép xe (tính theo kg, nhập khối lượng, thể tích) hoặc nguyên xe (chọn loại xe).', 'Chọn thêm xe lạnh, bốc xếp, bảo hiểm nếu cần, trang tính cước tham khảo.'], ''],
    ['dich-vu', 'Xem dịch vụ, dự án, tin tức', '#dich-vu', 'Mỗi dịch vụ, dự án, bài tin có trang chi tiết riêng.', ['Bấm vào dịch vụ hoặc bài viết để mở trang chi tiết.'], ''],
    ['lien-he', 'Gửi yêu cầu báo giá', '#lien-he', 'Gửi yêu cầu, công ty liên hệ lại.', ['Điền tên, số điện thoại, nội dung.', 'Bấm gửi.'], '']
  ],
  'bat-dong-san': [
    ['tim', 'Tìm nhà', '#tim', 'Lọc mua hoặc thuê theo khu vực, giá, số phòng ngủ.', ['Chọn mua hay thuê.', 'Chọn khu vực, loại nhà, mức giá, số phòng ngủ rồi bấm tìm nhà.', 'Sắp xếp theo mới đăng, giá hoặc diện tích.', 'Ưng căn nào, bấm "Đặt lịch xem".'], ''],
    ['tinh-vay', 'Tính khoản vay', '#tinh-vay', 'Biết mỗi tháng trả ngân hàng bao nhiêu.', ['Nhập giá nhà, số tiền vay, thời hạn, lãi suất.', 'Trang tính tiền trả mỗi tháng.'], ''],
    ['dat-lich', 'Đặt lịch xem nhà', '#dat-lich', 'Hẹn giờ đi xem nhà.', ['Chọn ngày, điền tên, số điện thoại.', 'Bấm đặt lịch, nhân viên gọi xác nhận.'], ''],
    ['ky-gui', 'Ký gửi nhà', '#ky-gui', 'Gửi thông tin nhà cần bán hoặc cho thuê.', ['Điền thông tin căn nhà và liên hệ.', 'Bấm gửi.'], '']
  ],
  'thoi-trang-app': [
    ['mua', 'Chọn màu, size, đặt hàng', '#san-pham', 'Mua sắm như dùng ứng dụng.', ['Bấm vào sản phẩm, tấm chọn trượt lên.', 'Chọn màu, size (xem bảng size nếu cần).', 'Thêm vào giỏ, mở giỏ và đặt hàng.'], ''],
    ['phoi', 'Phối nguyên set', '#phoi-do', 'Mua cả set đồ được giảm 10%.', ['Kéo tới mục phối nguyên set, chạm số trên ảnh để xem từng món.', 'Bỏ chọn món bạn đã có sẵn trong tủ, giá set tự tính lại.', 'Bấm "Thêm cả set".'], ''],
    ['thanh-vien', 'Thẻ thành viên', '#tai-khoan', 'Tích điểm mỗi lần mua.', ['Bấm Tài khoản ở thanh dưới cùng để xem thẻ.'], '']
  ],
  'my-pham-tap-chi': [
    ['quy-trinh', 'Tự xếp quy trình dưỡng da', '#quy-trinh', 'Chọn buổi và loại da, trang xếp các bước dưỡng.', ['Chọn sáng hoặc tối.', 'Chọn loại da của bạn.', 'Trang xếp thứ tự các bước kèm sản phẩm gợi ý.'], ''],
    ['thanh-phan', 'Từ điển thành phần', '#thanh-phan', 'Tra một thành phần là để làm gì, hợp da nào.', ['Bấm vào một trong 6 thành phần hay gặp trên nhãn.', 'Đọc thành phần đó làm gì, hợp da nào, dùng sao cho đúng.'], ''],
    ['ke', 'Kệ biên tập, túi hàng', '#ke', 'Sản phẩm được chọn lọc, thêm vào túi để đặt.', ['Lọc kệ theo nhóm.', 'Thêm vào túi, mở túi để đặt hàng.'], '']
  ],
  'nha-hang-sang-trong': [
    ['nem-thu', 'Thực đơn nếm thử', '#nem-thu', 'Bảy món theo mùa, khoảng 2 giờ 30 phút, chọn kèm 5 ly vang ghép riêng từng món.', ['Chọn số khách.', 'Bật kèm vang nếu muốn, tổng tiền tự tính.'], ''],
    ['thuc-don', 'Xem món', '#thuc-don', 'Bấm tên món, ảnh lớn đổi theo.', ['Bấm các tab nhóm món.', 'Bấm vào món để xem ảnh lớn.'], ''],
    ['dat-ban', 'Đặt bàn', '#dat-ban', 'Chọn khu ngồi, giờ trống, nhận mã đặt bàn.', ['Chọn ngày, số khách, khu ngồi.', 'Chọn giờ còn trống.', 'Điền thông tin, bấm đặt, trang hiện mã đặt bàn.'], '']
  ],
  'giay-dep': [
    ['do-chan', 'Đo chân ra size', '#do-chan', 'Đo chiều dài bàn chân, trang đổi ra size EU.', ['Đặt bàn chân lên tờ giấy sát tường, đánh dấu đầu ngón dài nhất, đo từ gót tới vạch (đo cả 2 chân, lấy số lớn hơn).', 'Nhập chiều dài bàn chân (cm), chọn dáng chân.', 'Trang báo size EU gợi ý và nhớ size đó, lúc chọn giày sẽ hiện lại.'], ''],
    ['mua', 'Chọn màu, size, đặt hàng', '#san-pham', 'Ảnh đổi theo màu, size hết hàng được ghi rõ.', ['Bấm vào sản phẩm, chọn màu.', 'Chọn size (size hết hàng hiện mờ).', 'Thêm vào giỏ và đặt.'], 'Muốn thử trước, bạn chọn thử tại cửa hàng.']
  ],
  'hoa-tuoi': [
    ['dat-hoa', 'Đặt hoa, viết thiệp', '#san-pham', 'Chọn cỡ, giấy gói, quà kèm, viết thiệp xem trước.', ['Bấm vào bó hoa, chọn cỡ và giấy gói.', 'Thêm quà kèm nếu muốn.', 'Viết lời trên thiệp, thiệp xem trước đổi theo.', 'Chọn ngày, khung giờ giao rồi đặt.'], 'Bạn có thể giấu tên người gửi.'],
    ['nhac-ngay', 'Lưu ngày kỷ niệm', '#nhac-ngay', 'Lưu sinh nhật, ngày cưới, ngày kỷ niệm để không lỡ ngày quan trọng.', ['Chọn loại ngày, điền tên người và ngày.', 'Bấm "Lưu ngày".', 'Trang tự đếm ngày còn lại, tới gần là bạn chọn hoa ngay.'], 'Ngày được lưu trên máy của bạn.'],
    ['goc-hoa', 'Góc hoa', '#goc-hoa', 'Bài viết về ý nghĩa hoa, cách giữ hoa tươi lâu.', ['Bấm vào bài để đọc.'], '']
  ],
  'noi-that': [
    ['phong', 'Mua theo phòng', '#phong', 'Xem đồ theo từng phòng: khách, ngủ, bếp.', ['Bấm vào phòng bạn muốn sắm.'], ''],
    ['chat-lieu', 'Đổi chất liệu, màu vải', '#san-pham', 'Xem đúng màu vải, chất liệu trước khi mua.', ['Bấm vào sản phẩm.', 'Chọn chất liệu, màu vải, ảnh và giá đổi theo.', 'Thêm vào giỏ, chọn trả góp 0% nếu cần.'], ''],
    ['dat-thu', 'Đặt thử vào phòng', '#dat-thu', 'Nhập kích thước phòng, xem món đồ có vừa không.', ['Nhập chiều ngang, chiều sâu phòng (m).', 'Chọn món đồ muốn đặt thử.', 'Sơ đồ nhìn từ trên xuống cho biết lối đi còn rộng bao nhiêu.'], 'Đổi trả trong 30 ngày nếu không vừa không gian.']
  ]
};
