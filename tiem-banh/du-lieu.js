// Dữ liệu sản phẩm cho trang danh mục và chi tiết (assets/trang-con.js). Nội dung minh họa.
// Tên bánh trùng với mảng IT (bánh trong ngày) và CK (bánh kem) trong index.html.
window.CH = {
  ten_hang: 'Dòng bánh',
  mo_tat_ca: 'Bánh nướng mỗi sáng tại bếp Bánh Mơ, Huế: bánh kem đặt trước, bánh mì, bánh ngọt cắt miếng.',
  muc_gia: [50000, 200000],
  cam_ket: ['Nướng mới mỗi sáng, không chất bảo quản', 'Giao nội thành Huế trong 2 giờ', 'Bánh lỗi do tiệm: làm lại hoặc hoàn tiền 100%', 'Viết chữ, cắm nến miễn phí cho bánh kem'],
  dm: [
    { id: 'kem', ten: 'Bánh kem', mo: 'Bánh kem sinh nhật, kỷ niệm: chọn cỡ, cốt bánh và lời chúc, đặt trước 1 ngày.' },
    { id: 'mi', ten: 'Bánh mì', mo: 'Bánh mì bơ tỏi, hoa cúc, nguyên cám: ra lò lúc 6:00 và 15:00 mỗi ngày.' },
    { id: 'ngot', ten: 'Bánh ngọt, cắt miếng', mo: 'Bánh cắt miếng, cupcake, bánh mini cho bữa xế, họp mặt văn phòng.' }
  ],
  sp: [
    { ten: 'Bánh kem dâu kem tươi', dm: 'kem', hang: 'Bánh kem', gia: 280000, anh: '1535141192574-5d4897c12636', nhan: 'Bán chạy', noi: 10,
      tom: 'Cốt bông lan vani, kem tươi ít ngọt, dâu Đà Lạt tươi.',
      mo: 'Bánh kem dâu kem tươi là chiếc bánh được đặt nhiều nhất ở Bánh Mơ. Cốt bông lan vani mềm ẩm, xen giữa là lớp kem tươi đánh tay ít ngọt và dâu Đà Lạt cắt lát, mặt bánh phủ dâu nguyên quả tươi rói.',
      chon: [['Cỡ bánh', [['16cm (4 – 6 người)', 0], ['20cm (8 – 10 người)', 100000], ['24cm (12 – 15 người)', 240000]]], ['Cốt bánh', [['Vani', 0], ['Sô-cô-la', 20000], ['Trà xanh', 20000]]]], ts: [['Đặt trước', 'Ít nhất 1 ngày'], ['Bảo quản', 'Ngăn mát, dùng trong 2 ngày']] },
    { ten: 'Bánh kem sô-cô-la', dm: 'kem', hang: 'Bánh kem', gia: 310000, anh: '1578985545062-69928b1d9587', noi: 8,
      tom: 'Cốt sô-cô-la đậm, ganache Bỉ, rắc hạt dẻ.',
      mo: 'Bánh kem sô-cô-la dành cho người mê vị đậm. Cốt bánh sô-cô-la ẩm mịn, kẹp ganache làm từ sô-cô-la Bỉ 55%, mặt bánh phủ lớp ganache bóng và hạt dẻ rang giòn.',
      chon: [['Cỡ bánh', [['16cm (4 – 6 người)', 0], ['20cm (8 – 10 người)', 100000], ['24cm (12 – 15 người)', 240000]]]], ts: [['Đặt trước', 'Ít nhất 1 ngày'], ['Bảo quản', 'Ngăn mát, dùng trong 3 ngày']] },
    { ten: 'Bánh kem cầu vồng', dm: 'kem', hang: 'Bánh kem', gia: 330000, anh: '1464349095431-e9a21285b5f3', nhan: 'Cho bé', noi: 7,
      tom: '7 lớp cốt màu từ rau củ, kem phô mai, hợp sinh nhật bé.',
      mo: 'Bánh kem cầu vồng có 7 lớp cốt bánh nhiều màu, tạo màu từ bột rau củ như củ dền, bí đỏ, lá dứa, cắt ra là các bé thích ngay. Kem phô mai chua nhẹ giúp bánh không ngấy dù ăn nhiều.',
      chon: [['Cỡ bánh', [['16cm (4 – 6 người)', 0], ['20cm (8 – 10 người)', 100000], ['24cm (12 – 15 người)', 240000]]]], ts: [['Màu', 'Từ bột rau củ'], ['Đặt trước', 'Ít nhất 1 ngày']] },
    { ten: 'Bánh mì bơ tỏi', dm: 'mi', hang: 'Bánh mì', gia: 18000, anh: '1509440159596-0249088772ff', noi: 9,
      tom: 'Giòn rụm, nhân bơ tỏi thơm, ăn nóng ngon nhất.',
      mo: 'Bánh mì bơ tỏi được nướng hai mẻ mỗi ngày. Vỏ bánh giòn rụm, bên trong thấm đều bơ lạt trộn tỏi phi và lá mùi tây, thơm nức cả gian bếp. Ăn kèm súp, salad hoặc nhâm nhi với ly trà chiều đều hợp.',
      chon: [['Số lượng', [['1 ổ', 0], ['Hộp 4 ổ', 52000]]]], ts: [['Ra lò', '6:00 và 15:00'], ['Bảo quản', 'Dùng trong ngày, hâm lò 3 phút']] },
    { ten: 'Bánh mì hoa cúc', dm: 'mi', hang: 'Bánh mì', gia: 65000, anh: '1517433670267-08bbd4be890f', nhan: 'Mới', noi: 8,
      tom: 'Mềm xốp, thơm bơ sữa, xé từng thớ.',
      mo: 'Bánh mì hoa cúc làm theo công thức brioche, nhào với bơ, trứng và sữa tươi, ủ chậm qua đêm. Bánh mềm xốp, xé ra từng thớ dài, thơm hương bơ sữa và chút vỏ cam, hợp ăn sáng cùng sữa hoặc cà phê.',
      ts: [['Khối lượng', '400g'], ['Bảo quản', 'Túi kín, nhiệt độ phòng 3 ngày']] },
    { ten: 'Bánh mì nguyên cám', dm: 'mi', hang: 'Bánh mì', gia: 55000, anh: '1509440159596-0249088772ff', noi: 6,
      tom: 'Ổ 400g, bột nguyên cám, ít đường, nhiều chất xơ.',
      mo: 'Bánh mì nguyên cám dùng 70% bột lúa mì nguyên cám, thêm yến mạch và hạt hướng dương, rất ít đường. Bánh chắc, thơm vị ngũ cốc, hợp cho người ăn kiêng, người tập gym hoặc bữa sáng gọn nhẹ.',
      ts: [['Khối lượng', '400g'], ['Bảo quản', 'Ngăn mát 5 ngày, nướng lại trước khi ăn']] },
    { ten: 'Bánh kem dâu cắt miếng', dm: 'ngot', hang: 'Cắt miếng', gia: 39000, anh: '1535141192574-5d4897c12636', noi: 8,
      tom: 'Miếng tam giác, kem tươi và dâu, ăn liền.',
      mo: 'Bánh kem dâu cắt miếng là phiên bản nhỏ của chiếc bánh bán chạy nhất tiệm, tiện cho bữa xế hay khi bạn chỉ muốn một chút ngọt ngào. Mỗi miếng có đủ ba lớp cốt bánh, kem tươi và dâu tươi.',
      ts: [['Khẩu phần', '1 người'], ['Bảo quản', 'Ngăn mát, dùng trong ngày']] },
    { ten: 'Bánh sô-cô-la cắt miếng', dm: 'ngot', hang: 'Cắt miếng', gia: 42000, anh: '1578985545062-69928b1d9587', noi: 7,
      tom: 'Ganache đậm vị, cốt bánh ẩm.',
      mo: 'Bánh sô-cô-la cắt miếng dành cho tín đồ sô-cô-la: cốt bánh ẩm, ganache dày và lớp phủ bóng mịn. Vị đắng nhẹ của cacao cân bằng với vị ngọt, ăn kèm cà phê đen là chuẩn vị.',
      ts: [['Khẩu phần', '1 người'], ['Bảo quản', 'Ngăn mát, dùng trong 2 ngày']] },
    { ten: 'Bánh cầu vồng cắt miếng', dm: 'ngot', hang: 'Cắt miếng', gia: 45000, anh: '1464349095431-e9a21285b5f3', noi: 6,
      tom: '7 lớp màu, kem phô mai.',
      mo: 'Bánh cầu vồng cắt miếng có đủ 7 lớp màu như bánh nguyên ổ, kem phô mai chua nhẹ. Đây là món các bé hay chọn khi ghé tiệm, cũng rất hợp chụp ảnh check-in.',
      ts: [['Khẩu phần', '1 người'], ['Bảo quản', 'Ngăn mát, dùng trong ngày']] },
    { ten: 'Cupcake kem bạc hà', dm: 'ngot', hang: 'Cupcake', gia: 45000, anh: '1486427944299-d1955d23e34d', noi: 6,
      tom: 'Hộp 2 cái, kem bạc hà mát lạnh, cốt sô-cô-la.',
      mo: 'Cupcake kem bạc hà có cốt sô-cô-la mềm, phủ kem bơ bạc hà xanh mát và vụn sô-cô-la đen. Hộp 2 cái xinh xắn, hợp làm quà nhỏ cho bạn bè, đồng nghiệp.',
      ts: [['Quy cách', 'Hộp 2 cái'], ['Bảo quản', 'Ngăn mát 2 ngày']] },
    { ten: 'Bánh sinh nhật mini', dm: 'ngot', hang: 'Mini', gia: 120000, anh: '1558636508-e0db3814bd1d', noi: 7,
      tom: '10cm, cho 1 – 2 người, có sẵn trong ngày.',
      mo: 'Bánh sinh nhật mini đường kính 10cm, đủ cho 1 – 2 người, luôn có sẵn trong tủ để bạn mua ngay mà không cần đặt trước. Tiệm viết chữ và cắm nến miễn phí trong 5 phút.',
      ts: [['Kích thước', '10cm'], ['Có sẵn', 'Mỗi ngày, số lượng có hạn']] }
  ],
  noi_dung: {
    kem: {
      doan: ['Mỗi chiếc {ten} được làm thủ công trong ngày giao, không làm sẵn để trong tủ đông. Kem tươi đánh tay, giảm 30% đường so với công thức thông thường, nên bánh ngọt dịu, người lớn tuổi và trẻ nhỏ đều ăn được.',
        'Bạn có thể ghi lời chúc muốn viết trên bánh, tiệm sẽ viết miễn phí và tặng kèm nến que. Nếu cần trang trí theo chủ đề như hình nhân vật, số tuổi hay logo công ty, mời bạn gửi ảnh mẫu qua Zalo để được báo giá.'],
      diem: ['Làm mới trong ngày giao', 'Kem tươi ít ngọt', 'Viết chữ, cắm nến miễn phí', 'Đổi giờ nhận miễn phí nếu báo trước 12 tiếng'],
      tieu_de_dung: 'Bảo quản, thưởng thức',
      dung: 'Bánh kem nên để ngăn mát tủ lạnh (2 – 6°C), lấy ra trước khi ăn khoảng 10 phút để kem mềm và dậy mùi. Khi vận chuyển, giữ hộp bánh nằm thẳng, tránh để trong cốp xe nóng.'
    },
    mi: {
      doan: ['Bánh mì của Bánh Mơ được nhào bằng bột mì nhập khẩu, men tự nhiên và ủ chậm để ruột bánh thơm, xốp, dai vừa. {ten} ra lò hai lần mỗi ngày, lúc 6:00 và 15:00, nên bạn luôn mua được bánh còn ấm.',
        'Tiệm không dùng chất bảo quản hay chất làm mềm bánh. Vì vậy bánh ngon nhất trong ngày; nếu để qua hôm sau, bạn chỉ cần nướng lại vài phút là bánh giòn thơm như mới.'],
      diem: ['Ủ men chậm, ruột thơm xốp', 'Không chất bảo quản', 'Ra lò 2 mẻ mỗi ngày'],
      tieu_de_dung: 'Bảo quản, thưởng thức',
      dung: 'Để bánh trong túi giấy ở nhiệt độ phòng nếu ăn trong ngày. Muốn để lâu hơn, cho vào túi kín và ngăn mát; trước khi ăn nướng lò hoặc nồi chiên không dầu 160°C trong 3 – 4 phút.'
    },
    ngot: {
      doan: ['{ten} là lựa chọn nhanh gọn khi bạn ghé tiệm, gọi giao hàng cho bữa xế hay đặt cho buổi họp văn phòng. Bánh được làm mới mỗi sáng, số lượng có hạn, hết là hết trong ngày.',
        'Đặt từ 20 phần cho văn phòng, tiệm giảm 10% và miễn phí giao trong nội thành Huế. Mời bạn gọi hotline hoặc nhắn Zalo trước một ngày để tiệm chuẩn bị đủ số lượng.'],
      diem: ['Làm mới mỗi sáng', 'Tiện ăn liền, đóng hộp sẵn', 'Giảm 10% khi đặt từ 20 phần'],
      tieu_de_dung: 'Bảo quản, thưởng thức',
      dung: 'Bảo quản ngăn mát, dùng ngon nhất trong ngày. Bánh có kem nên tránh để ngoài nắng quá 1 giờ.'
    }
  }
};
