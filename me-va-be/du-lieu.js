// Dữ liệu sản phẩm cho trang danh mục và chi tiết (assets/trang-con.js). Nội dung minh họa.
// Tên sản phẩm phải trùng với mảng P trong index.html để link "san-pham.html?id=…" khớp.
window.CH = {
  ten_hang: 'Thương hiệu',
  mo_tat_ca: 'Tã bỉm, bình sữa, đồ ăn dặm, quần áo, đồ chơi cho bé từ sơ sinh đến 3 tuổi và đồ dùng cho mẹ bầu, mẹ sau sinh. Hàng chính hãng, có hóa đơn.',
  cam_ket: ['Hàng chính hãng, nhập từ nhà phân phối', 'Đổi size tã trong 7 ngày nếu bịch chưa mở', 'Giao nhanh 2 giờ nội thành', 'Tư vấn qua Zalo đến 22:00'],
  dm: [
    { id: 'ta', ten: 'Tã bỉm', mo: 'Tã dán và tã quần các size từ sơ sinh đến 25 kg, mềm, thấm nhanh, có vạch báo đầy.' },
    { id: 'andam', ten: 'Bình sữa, ăn dặm', mo: 'Bình sữa, núm ti, ghế ăn dặm, chén muỗng cho bé tập ăn.' },
    { id: 'quanao', ten: 'Quần áo', mo: 'Quần áo cotton mềm cho bé sơ sinh và bé lớn, đường may êm, không gây cấn da.' },
    { id: 'dochoi', ten: 'Đồ chơi', mo: 'Đồ chơi gỗ, đồ chơi phát triển giác quan theo từng độ tuổi, sơn an toàn.' },
    { id: 'me', ten: 'Cho mẹ', mo: 'Đồ dùng cho mẹ bầu và mẹ sau sinh: gối bú, áo cho con bú, miếng lót thấm sữa.' }
  ],
  sp: [
    { ten: 'Tã dán sơ sinh siêu mềm NB 70 miếng', hang: 'Mamy Soft', dm: 'ta', gia: 289000, goc: 329000, anh: '1555252333-9f8e92e65df9', nhan: '-12%', noi: 10,
      tom: 'Tã dán cho bé dưới 5 kg, có khoét rốn, lớp mặt mềm như bông.',
      mo: 'Tã dán sơ sinh có phần khoét rốn để không cọ vào cuống rốn chưa rụng. Lớp mặt tiếp xúc da làm từ sợi mềm, thấm nhanh, giữ bề mặt khô thoáng. Vạch báo đầy đổi màu giúp mẹ biết lúc cần thay mà không phải mở tã.',
      chon: [['Size', [['NB 70 miếng', 0], ['S 62 miếng', 10000]]]], ts: [['Cân nặng', 'Dưới 5 kg (NB), 4 – 8 kg (S)'], ['Xuất xứ', 'Nhật Bản']] },
    { ten: 'Tã quần size M 64 miếng', hang: 'Mamy Soft', dm: 'ta', gia: 315000, anh: '1519689680058-324335c77eba', nhan: 'Bán chạy', noi: 10,
      tom: 'Tã quần cho bé 6 – 11 kg đã biết lẫy, trườn, kéo lên kéo xuống nhanh.',
      mo: 'Tã quần có lưng thun co giãn 360 độ, bé vận động nhiều vẫn ôm vừa và không bị xô lệch. Hai bên hông xé được để thay nhanh khi bé đi nặng. Hợp với bé từ 6 tháng đã biết lẫy, trườn, không chịu nằm yên khi thay tã dán.',
      chon: [['Size', [['M 64 miếng', 0], ['L 54 miếng', 4000], ['XL 46 miếng', 4000]]]], ts: [['Cân nặng', '6 – 11 kg (M)'], ['Xuất xứ', 'Nhật Bản']] },
    { ten: 'Bình sữa cổ rộng chống đầy hơi 240ml', hang: 'Lumi Baby', dm: 'andam', gia: 265000, anh: '1544126592-807ade215a0b', noi: 9,
      tom: 'Bình nhựa PPSU, van thoát khí ở đáy giúp bé bú ít nuốt hơi.',
      mo: 'Bình sữa cổ rộng dễ pha sữa và dễ rửa. Van thoát khí ở đáy bình giúp sữa chảy đều, bé ít nuốt hơi nên giảm đầy bụng, nôn trớ. Nhựa PPSU chịu nhiệt, tiệt trùng bằng nước sôi hoặc máy tiệt trùng được.',
      chon: [['Dung tích', [['240ml', 0], ['160ml', -30000]]], ['Núm ti', [['Size S (0 – 3 tháng)', 0], ['Size M (3 – 6 tháng)', 0]]]], ts: [['Chất liệu', 'Nhựa PPSU không BPA'], ['Độ tuổi', 'Từ sơ sinh']] },
    { ten: 'Bộ body cotton sơ sinh 3 chiếc', hang: 'Mây Cotton', dm: 'quanao', gia: 199000, goc: 249000, anh: '1522771930-78848d9293e8', nhan: '-20%', noi: 9,
      tom: 'Body cài nút đáy, cotton 100%, mềm và thấm mồ hôi.',
      mo: 'Bộ 3 body tay dài và tay ngắn, vải cotton 100% đã giặt mềm trước khi may. Nút bấm ở đáy giúp thay tã nhanh mà không cởi cả bộ. Đường may lật ra ngoài để không cấn vào da non của bé.',
      chon: [['Size', [['0 – 3 tháng', 0], ['3 – 6 tháng', 10000]]], ['Màu', [['Trắng sữa', 0], ['Xanh mây', 0], ['Vàng bơ', 0]]]], ts: [['Chất liệu', 'Cotton 100%'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Bộ đồ chơi xếp hình gỗ', hang: 'Gỗ Nhỏ', dm: 'dochoi', gia: 245000, anh: '1515488042361-ee00e0ddd4e4', noi: 8,
      tom: '20 khối gỗ nhiều hình, màu sắc tươi, giúp bé tập cầm nắm và nhận biết hình.',
      mo: 'Bộ xếp hình gồm 20 khối gỗ tròn, vuông, tam giác, chữ nhật, bo góc tròn an toàn. Sơn gốc nước không độc, bé có cho vào miệng cũng không sao. Bé tập cầm nắm, xếp chồng, nhận biết màu và hình dạng.',
      ts: [['Chất liệu', 'Gỗ thông, sơn gốc nước'], ['Độ tuổi', 'Từ 9 tháng']] },
    { ten: 'Tàu hỏa gỗ kéo dây', hang: 'Gỗ Nhỏ', dm: 'dochoi', gia: 189000, anh: '1596461404969-9ae70f2830c1', nhan: 'Mới', noi: 7,
      tom: 'Đoàn tàu 3 toa có dây kéo, khuyến khích bé tập đi.',
      mo: 'Đoàn tàu gỗ 3 toa nối nam châm, có dây kéo để bé vừa đi vừa kéo theo. Các toa có khối hình rời để bé xếp lên, tháo ra. Bánh xe gỗ chạy êm trên sàn nhà.',
      ts: [['Chất liệu', 'Gỗ, sơn gốc nước'], ['Độ tuổi', '1 – 3 tuổi']] },
    { ten: 'Ghế ăn dặm gấp gọn', hang: 'Lumi Baby', dm: 'andam', gia: 890000, goc: 990000, anh: '1503454537195-1dcabb73ffb9', nhan: '-10%', noi: 8,
      tom: 'Ghế 3 nấc cao, khay tháo rời, gấp gọn khi không dùng.',
      mo: 'Ghế ăn dặm có 3 nấc chiều cao và 2 vị trí khay, dùng từ lúc bé 6 tháng tập ăn đến 3 tuổi. Đai an toàn 5 điểm, đệm ngồi lau chùi dễ. Gấp gọn dựng sát tường khi không dùng, hợp với nhà chung cư.',
      chon: [['Màu', [['Xám nhạt', 0], ['Xanh mint', 0]]]], ts: [['Tải trọng', 'Đến 15 kg'], ['Độ tuổi', '6 tháng – 3 tuổi']] },
    { ten: 'Gối cho con bú chữ C', hang: 'Mây Cotton', dm: 'me', gia: 350000, anh: '1519689680058-324335c77eba', noi: 7,
      tom: 'Gối ôm quanh eo mẹ, đỡ bé đúng tầm khi bú, đỡ mỏi lưng.',
      mo: 'Gối chữ C ôm quanh eo, đưa bé lên đúng tầm ngực mẹ khi cho bú, mẹ không phải cúi người nên đỡ mỏi lưng và vai. Khi bé lớn hơn có thể dùng làm gối tựa để bé tập ngồi. Vỏ gối tháo ra giặt được.',
      chon: [['Màu vỏ', [['Xanh mây', 0], ['Hồng phấn', 0]]]], ts: [['Ruột gối', 'Bông gòn cao cấp'], ['Vỏ', 'Cotton, tháo giặt được']] },
    { ten: 'Khăn sữa sợi tre 10 chiếc', hang: 'Mây Cotton', dm: 'quanao', gia: 129000, anh: '1555252333-9f8e92e65df9', noi: 8,
      tom: 'Khăn 2 lớp sợi tre mềm, thấm nhanh, dùng lau miệng, quàng cổ khi bú.',
      mo: 'Khăn sữa làm từ sợi tre mềm và kháng khuẩn tự nhiên, thấm nhanh hơn khăn cotton thường. Dùng lau miệng, lau mặt, quàng cổ khi bé bú hoặc lót vai khi vỗ ợ hơi. Giặt nhiều lần vẫn mềm.',
      ts: [['Kích thước', '30 × 30 cm'], ['Chất liệu', 'Sợi tre 70%, cotton 30%']] },
    { ten: 'Miếng lót thấm sữa 100 miếng', hang: 'Mamy Soft', dm: 'me', gia: 159000, anh: '1544126592-807ade215a0b', noi: 7,
      tom: 'Miếng lót mỏng, thấm nhanh, có băng dính cố định vào áo ngực.',
      mo: 'Miếng lót thấm sữa giúp mẹ không bị ướt áo khi sữa về nhiều. Lớp thấm hút giữ sữa bên trong, mặt ngoài chống thấm. Mỗi miếng đóng gói riêng, tiện mang theo khi ra ngoài.',
      ts: [['Số lượng', '100 miếng'], ['Đóng gói', 'Từng miếng riêng']] }
  ],
  noi_dung: {
    ta: {
      doan: ['Chọn đúng size tã giúp bé không bị hăm, không tràn tã khi ngủ. {ten} có size theo cân nặng, mẹ có thể dùng công cụ Chọn size tã trên trang chủ để biết size phù hợp và số bịch cần cho một tháng.',
        'Bé lớn nhanh trong năm đầu, mỗi 1 – 2 tháng có thể phải lên size. Bé Mây cho đổi size trong 7 ngày nếu bịch còn nguyên, mẹ không lo mua thừa.'],
      diem: ['Đúng size theo cân nặng', 'Đổi size trong 7 ngày', 'Hàng chính hãng, có hóa đơn'],
      dung: 'Thay tã mỗi 3 – 4 giờ hoặc ngay sau khi bé đi nặng. Lau sạch, để da khô thoáng vài phút trước khi mặc tã mới.'
    },
    andam: {
      doan: ['Giai đoạn bú bình và tập ăn dặm cần dụng cụ an toàn, dễ vệ sinh. {ten} làm từ chất liệu không BPA, chịu được nhiệt khi tiệt trùng.',
        'Nếu bé lười bú bình hoặc hay bị đầy hơi, mời mẹ nhắn Zalo để Bé Mây tư vấn loại bình và núm ti phù hợp.'],
      diem: ['Chất liệu an toàn, không BPA', 'Dễ tháo rửa, tiệt trùng', 'Tư vấn chọn núm ti theo tháng tuổi'],
      dung: 'Rửa sạch và tiệt trùng trước lần dùng đầu tiên. Thay núm ti mỗi 2 – 3 tháng hoặc khi thấy rách, biến dạng.'
    },
    quanao: {
      doan: ['Da bé sơ sinh mỏng và nhạy cảm, nên quần áo cần mềm, thoáng, đường may êm. {ten} dùng vải cotton hoặc sợi tre, giặt mềm trước khi may.',
        'Bé lớn rất nhanh, mẹ có thể chọn lớn hơn một size so với tuổi để bé mặc được lâu hơn.'],
      diem: ['Vải mềm, thấm mồ hôi', 'Đường may không cấn da', 'Màu nhuộm an toàn'],
      dung: 'Giặt riêng đồ của bé bằng nước giặt dịu nhẹ trước khi mặc lần đầu. Phơi nơi thoáng, tránh nắng gắt làm bạc màu.'
    },
    dochoi: {
      doan: ['Đồ chơi phù hợp độ tuổi giúp bé phát triển vận động và giác quan. {ten} làm từ gỗ tự nhiên, sơn gốc nước, các cạnh bo tròn.',
        'Mỗi món đều ghi rõ độ tuổi phù hợp. Với bé dưới 3 tuổi, mời mẹ chọn món không có chi tiết nhỏ dễ nuốt.'],
      diem: ['Gỗ tự nhiên, sơn gốc nước', 'Ghi rõ độ tuổi phù hợp', 'Bo góc tròn an toàn'],
      dung: 'Lau bằng khăn ẩm, không ngâm nước lâu. Kiểm tra định kỳ, cất đi nếu món đồ bị nứt, bong sơn.'
    },
    me: {
      doan: ['Mẹ khỏe thì bé mới khỏe. {ten} giúp mẹ thoải mái hơn trong những tháng mang bầu và giai đoạn cho con bú.',
        'Các món cho mẹ đều có trong Danh sách đồ đi sinh trên trang chủ, mẹ có thể đánh dấu món đã có để chuẩn bị đủ trước ngày sinh.'],
      diem: ['Chọn lọc cùng các mẹ đã sinh', 'Có trong danh sách đồ đi sinh', 'Giao kín đáo, đóng gói gọn'],
      dung: 'Đọc kỹ hướng dẫn trên bao bì. Đồ vải giặt trước khi dùng, đồ dùng một lần không tái sử dụng.'
    }
  }
};
