// Dữ liệu sản phẩm cho trang danh mục và chi tiết (assets/trang-con.js). Nội dung minh họa.
// Tên sản phẩm phải trùng với mảng P trong index.html để link "san-pham.html?id=…" khớp.
window.CH = {
  ten_hang: 'Nguồn gốc',
  mo_tat_ca: 'Rau củ VietGAP, trái cây hữu cơ, thịt cá có giấy kiểm dịch và gạo mới xay. Mỗi túi có mã lô để tra nơi trồng, ngày thu hoạch.',
  cam_ket: ['Có mã lô, tra được nơi trồng và ngày thu hoạch', 'Đổi hoặc hoàn tiền ngay nếu dập úng', 'Đặt trước 21:00 giao sáng mai', 'Đóng túi giấy, hộp bã mía, hạn chế ni lông'],
  dm: [
    { id: 'rau', ten: 'Rau ăn lá', mo: 'Xà lách, cải, rau muống, rau thơm thu hoạch lúc sáng sớm, sơ chế nhẹ và đóng túi giữ lạnh.' },
    { id: 'cu', ten: 'Củ quả', mo: 'Cà rốt, khoai, bí, cà chua từ Đà Lạt và Mộc Châu, chọn theo mùa để ngon và rẻ nhất.' },
    { id: 'traicay', ten: 'Trái cây', mo: 'Trái cây Việt theo mùa từ vườn miền Tây và miền Bắc, không dùng thuốc kích chín.' },
    { id: 'thit', ten: 'Thịt, cá', mo: 'Thịt heo, gà, bò, cá có giấy kiểm dịch, giết mổ trong đêm, giao bằng xe lạnh.' },
    { id: 'gao', ten: 'Gạo, đồ khô', mo: 'Gạo mới xay mỗi tuần, đậu hạt, đồ khô và món ăn liền làm trong ngày.' }
  ],
  sp: [
    { ten: 'Xà lách thủy canh Đà Lạt', hang: 'Vườn cô Lan', dm: 'rau', gia: 28000, anh: '1540420773420-3366772f4999', noi: 10,
      tom: 'Xà lách lô lô xanh, lá giòn ngọt, trồng thủy canh trong nhà kính.',
      mo: 'Xà lách thủy canh được trồng trong nhà kính ở Đà Lạt, rễ ngâm dung dịch dinh dưỡng nên lá sạch đất, giòn và ngọt. Rau được cắt lúc 4 giờ sáng, đóng túi có lỗ thoáng và đi xe lạnh về thành phố trong ngày, để ngăn mát tủ lạnh dùng được 4 – 5 ngày.',
      chon: [['Đóng gói', [['Túi 300g', 0], ['Túi 500g', 16000]]]], ts: [['Nơi trồng', 'Phường 7, Đà Lạt'], ['Chứng nhận', 'VietGAP']] },
    { ten: 'Cà chua cherry', hang: 'Vườn cô Lan', dm: 'cu', gia: 45000, goc: 55000, anh: '1567306301408-9b74779a11af', nhan: '-18%', noi: 9,
      tom: 'Cà chua bi đỏ mọng, vị ngọt chua nhẹ, ăn sống hoặc làm salad.',
      mo: 'Cà chua cherry trồng giàn trong nhà màng, chín tự nhiên trên cây nên vỏ mỏng, thịt chắc, vị ngọt đậm hơn cà chua thường. Trẻ nhỏ rất thích ăn như trái cây. Có thể dùng làm salad, nướng cùng dầu ô liu hoặc nấu sốt mì.',
      chon: [['Đóng gói', [['Hộp 500g', 0], ['Hộp 1kg', 40000]]]], ts: [['Nơi trồng', 'Đà Lạt'], ['Chứng nhận', 'VietGAP']] },
    { ten: 'Cà rốt Đà Lạt', hang: 'HTX Xuân Thọ', dm: 'cu', gia: 32000, anh: '1471193945509-9ad0617afabf', noi: 8,
      tom: 'Cà rốt củ đều, màu cam đậm, ngọt, hợp nấu canh và ép nước.',
      mo: 'Cà rốt Đà Lạt củ thon dài, lõi nhỏ, nấu canh ngọt nước và giữ màu đẹp. Mộc Farm chọn củ vừa, không xẻ, không cong để dễ gọt. Bảo quản nơi khô ráo hoặc ngăn mát tủ lạnh được 2 tuần.',
      ts: [['Nơi trồng', 'Xuân Thọ, Đà Lạt'], ['Chứng nhận', 'VietGAP']] },
    { ten: 'Trái cây mix theo mùa', hang: 'Vườn Sáu Tâm', dm: 'traicay', gia: 189000, anh: '1610832958506-aa56368176cf', nhan: 'Bán chạy', noi: 10,
      tom: 'Giỏ 2 kg gồm 4 – 5 loại trái cây đang vào mùa, đổi mới mỗi tuần.',
      mo: 'Giỏ trái cây mix là cách tiện nhất để cả nhà ăn đủ loại quả trong tuần. Tuần này gồm bưởi da xanh, xoài cát Hòa Lộc, chuối già Nam Mỹ, cam sành và ổi lê. Trái được hái vừa đủ chín, không dùng thuốc kích chín, có thể để ngoài 2 – 3 ngày trước khi ăn.',
      chon: [['Cỡ giỏ', [['2kg', 0], ['4kg', 170000]]]], ts: [['Nơi trồng', 'Chợ Lách, Bến Tre và các vườn đối tác'], ['Chứng nhận', 'Hữu cơ PGS']] },
    { ten: 'Thịt ba chỉ heo quế', hang: 'Trang trại Quế Lâm', dm: 'thit', gia: 189000, anh: '1607623814075-e51df1bdc82f', noi: 9,
      tom: 'Heo nuôi bằng thảo dược quế, thịt thơm, tỷ lệ nạc mỡ cân đối.',
      mo: 'Heo quế được nuôi bằng thức ăn có bổ sung thảo dược, chuồng trại sạch, không dùng chất tăng trọng. Thịt ba chỉ có lớp nạc mỡ xen kẽ, khi luộc không bị ra nhiều nước, chiên giòn thơm. Thịt được giết mổ lúc 2 giờ sáng, đóng khay hút chân không và giao bằng xe lạnh.',
      chon: [['Khối lượng', [['1kg', 0], ['500g', -95000]]]], ts: [['Trang trại', 'Quế Lâm, Phú Thọ'], ['Giấy tờ', 'Có giấy kiểm dịch thú y']] },
    { ten: 'Gạo ST25 mới xay', hang: 'HTX Lúa Thơm', dm: 'gao', gia: 185000, goc: 210000, anh: '1586201375761-83865001e31c', nhan: '-12%', noi: 9,
      tom: 'Gạo ST25 xay mỗi tuần, hạt dài, cơm dẻo thơm, để nguội vẫn mềm.',
      mo: 'Gạo ST25 từ hợp tác xã Sóc Trăng, xay mới mỗi tuần nên giữ được mùi thơm lá dứa tự nhiên. Hạt gạo dài, trong, cơm chín dẻo vừa, để nguội không bị khô cứng. Túi hút chân không 5 kg, sau khi mở nên đổ vào thùng kín và dùng hết trong 1 tháng.',
      chon: [['Khối lượng', [['5kg', 0], ['10kg', 175000]]]], ts: [['Nơi trồng', 'Sóc Trăng'], ['Chứng nhận', 'Hữu cơ']] },
    { ten: 'Rau củ nấu canh tổng hợp', hang: 'Mộc Farm', dm: 'rau', gia: 35000, anh: '1518843875459-f738682238a6', nhan: 'Tiện nấu', noi: 8,
      tom: 'Khay rau củ đã sơ chế, cắt sẵn, đủ nấu một nồi canh cho 3 – 4 người.',
      mo: 'Khay rau củ nấu canh gồm bí đỏ, cà rốt, su su, bắp cải và hành ngò, đã rửa, gọt và cắt vừa ăn. Chỉ cần bỏ vào nồi nước dùng là có món canh ngọt trong 15 phút, rất tiện cho người đi làm về muộn. Dùng trong 2 ngày.',
      chon: [['Loại', [['Canh rau củ', 0], ['Lẩu nấm', 20000]]]], ts: [['Sơ chế tại', 'Kho Mộc Farm, Thủ Đức'], ['Hạn dùng', '2 ngày, giữ lạnh']] },
    { ten: 'Cơm gạo lứt rau củ ăn liền', hang: 'Bếp Mộc', dm: 'gao', gia: 55000, anh: '1584269600464-37b1b58a9fe7', nhan: 'Mới', noi: 7,
      tom: 'Hộp cơm gạo lứt trộn rau củ, ức gà, làm trong ngày, hâm nóng 2 phút.',
      mo: 'Cơm gạo lứt rau củ do Bếp Mộc nấu mỗi sáng từ chính rau và gạo của Mộc Farm, ít dầu mỡ, nêm nhạt. Hộp khoảng 450 kcal, hợp người ăn kiêng hoặc dân văn phòng cần bữa trưa nhanh. Hâm lò vi sóng 2 phút là dùng được.',
      chon: [['Món', [['Ức gà', 0], ['Đậu hũ (chay)', -5000], ['Cá hồi', 25000]]]], ts: [['Năng lượng', 'Khoảng 450 kcal'], ['Hạn dùng', 'Trong ngày, giữ lạnh']] },
    { ten: 'Cải bó xôi baby', hang: 'Vườn cô Lan', dm: 'rau', gia: 32000, anh: '1540420773420-3366772f4999', noi: 7,
      tom: 'Lá non mềm, ăn sống trộn salad hoặc xào tỏi đều ngon.',
      mo: 'Cải bó xôi baby thu hoạch khi lá còn non nên mềm, ít chát, giàu sắt và vitamin. Có thể trộn salad cùng cà chua bi, xào tỏi hoặc nấu canh thịt bằm cho trẻ nhỏ.',
      ts: [['Nơi trồng', 'Đà Lạt'], ['Chứng nhận', 'VietGAP']] },
    { ten: 'Xoài cát Hòa Lộc', hang: 'Vườn Sáu Tâm', dm: 'traicay', gia: 95000, anh: '1610832958506-aa56368176cf', noi: 8,
      tom: 'Xoài vỏ mỏng, thịt vàng, thơm ngọt đậm, ít xơ.',
      mo: 'Xoài cát Hòa Lộc là đặc sản miền Tây, trái chín có vỏ vàng tươi, thịt dày, ít xơ và thơm đặc trưng. Mộc Farm giao xoài vừa chín tới, bạn có thể để ngoài 1 – 2 ngày cho chín mềm rồi cho vào ngăn mát.',
      chon: [['Khối lượng', [['1kg', 0], ['2kg', 90000]]]], ts: [['Nơi trồng', 'Cái Bè, Tiền Giang'], ['Chứng nhận', 'VietGAP']] },
    { ten: 'Phi lê cá basa', hang: 'HTX Thủy sản An Giang', dm: 'thit', gia: 89000, anh: '1607623814075-e51df1bdc82f', noi: 7,
      tom: 'Phi lê cá basa trắng, không xương, đông lạnh nhanh giữ độ ngọt.',
      mo: 'Cá basa nuôi bè sông Hậu, phi lê sạch xương, cấp đông nhanh ngay sau khi sơ chế nên thịt trắng, ngọt, không tanh. Hợp làm cá chiên, kho tộ hoặc canh chua cho cả nhà.',
      chon: [['Khối lượng', [['500g', 0], ['1kg', 80000]]]], ts: [['Nơi nuôi', 'An Giang'], ['Giấy tờ', 'Có giấy kiểm dịch']] }
  ],
  noi_dung: {
    rau: {
      doan: ['Rau ăn lá là món không thể thiếu trong bữa cơm Việt nhưng cũng là nhóm dễ nhiễm thuốc bảo vệ thực vật nhất. {ten} được trồng theo quy trình VietGAP, có nhật ký phun xịt và thời gian cách ly rõ ràng, Mộc Farm lấy mẫu kiểm tra định kỳ tại phòng thí nghiệm độc lập.',
        'Rau được cắt lúc sáng sớm, làm mát nhanh và đóng túi có lỗ thoáng để giữ độ giòn. Mã lô in trên túi giúp bạn tra được vườn trồng và ngày thu hoạch ở mục Tra nguồn gốc trên trang chủ.'],
      diem: ['Thu hoạch trong vòng 24 giờ', 'Có mã lô tra nguồn gốc', 'Lấy mẫu kiểm tra dư lượng định kỳ'],
      dung: 'Bảo quản ngăn mát tủ lạnh 4 – 8°C, giữ nguyên túi. Rửa rau dưới vòi nước chảy trước khi dùng, không cần ngâm nước muối lâu.'
    },
    cu: {
      doan: ['Củ quả theo mùa vừa ngon, vừa rẻ và ít phải dùng thuốc hơn trái mùa. {ten} được Mộc Farm chọn từ vườn đối tác ở Đà Lạt, Mộc Châu, phân loại kỹ để củ đều, không dập.',
        'Củ quả để được lâu hơn rau lá, rất hợp để dự trữ cho cả tuần. Nếu nhận hàng bị dập, mời bạn chụp ảnh gửi Zalo, Mộc Farm đổi hoặc hoàn tiền ngay trong ngày.'],
      diem: ['Đúng mùa, ngọt tự nhiên', 'Phân loại kỹ, củ đều', 'Để được lâu, tiện dự trữ'],
      dung: 'Để nơi khô thoáng, tránh ánh nắng; cà chua chín để ngăn mát. Rửa sạch, gọt vỏ ngay trước khi nấu để giữ vitamin.'
    },
    traicay: {
      doan: ['Trái cây ngon nhất khi chín tự nhiên trên cây. {ten} được hái khi vừa chín tới, không dùng thuốc kích chín hay chất bảo quản, giao trong 1 – 2 ngày sau thu hoạch.',
        'Vị ngọt có thể khác nhau đôi chút theo từng đợt hái và thời tiết. Nếu chưa ưng ý, mời bạn nhắn Mộc Farm để được đổi trái khác trong lần giao sau.'],
      diem: ['Chín tự nhiên, không kích chín', 'Vườn đối tác có chứng nhận', 'Đổi trái nếu không ưng ý'],
      dung: 'Trái chưa chín mềm để nhiệt độ phòng 1 – 2 ngày, sau đó cho vào ngăn mát. Rửa sạch vỏ trước khi gọt.'
    },
    thit: {
      doan: ['Thịt cá sạch quan trọng nhất là nguồn nuôi rõ ràng và chuỗi lạnh liên tục. {ten} đến từ trang trại có giấy kiểm dịch thú y, giết mổ hoặc sơ chế trong đêm và giao bằng xe lạnh 4 – 8°C.',
        'Mỗi khay đều dán tem mã lô, ngày giết mổ và hạn dùng. Thịt cá tươi nên dùng trong 2 ngày; nếu chưa nấu ngay, mời bạn cho vào ngăn đông.'],
      diem: ['Có giấy kiểm dịch', 'Giao bằng xe lạnh', 'Đóng khay hút chân không'],
      dung: 'Giữ ngăn mát 0 – 4°C và dùng trong 2 ngày, hoặc ngăn đông đến 3 tháng. Rã đông trong ngăn mát, không rã đông bằng nước nóng.'
    },
    gao: {
      doan: ['Gạo mới xay giữ được mùi thơm và độ dẻo tốt nhất. {ten} được Mộc Farm nhập trực tiếp từ hợp tác xã, xay và đóng túi mỗi tuần, không trộn gạo cũ.',
        'Bên cạnh gạo, Mộc Farm có thêm đậu hạt, đồ khô và một số món ăn liền do Bếp Mộc nấu trong ngày từ chính nguyên liệu của nông trại.'],
      diem: ['Xay mới mỗi tuần', 'Nhập thẳng từ hợp tác xã', 'Đóng túi hút chân không'],
      dung: 'Đổ gạo vào thùng kín, để nơi khô ráo, dùng hết trong 1 tháng. Món ăn liền giữ lạnh và dùng trong ngày.'
    }
  }
};

// Trang chi tiết nông trại: trang.html?p=… (assets/trang-con.js)
window.TRANG = {
  'vuon-co-lan': {
    nhom: 'Nông trại', ve: './#nong-trai', nho: 'Đà Lạt · VietGAP', ten: 'Vườn rau cô Lan', anh: '1540420773420-3366772f4999',
    tom: 'Vườn nhà kính 1,2 ha ở Phường 7, Đà Lạt, trồng xà lách, cải bó xôi, cà chua cherry và cà rốt cho Mộc Farm từ năm 2019.',
    nut: ['Mua rau của vườn', 'danh-muc.html?c=rau'],
    html: `<ul class="tc-facts"><li><b>1,2 ha</b><small>Nhà kính</small></li><li><b>VietGAP</b><small>Số VG-2251</small></li><li><b>Từ 2019</b><small>Hợp tác với Mộc Farm</small></li></ul>
<h2>Cách vườn trồng rau</h2>
<p>Rau được trồng trong nhà kính có lưới chắn côn trùng, tưới nhỏ giọt theo giờ nên lá sạch đất và ít sâu bệnh. Cô Lan ghi nhật ký từng luống: ngày gieo, ngày bón phân, thuốc đã dùng và thời gian cách ly trước khi thu hoạch.</p>
<h2>Kiểm tra của Mộc Farm</h2>
<ul><li>Đến vườn mỗi tháng một lần, xem nhật ký và luống rau thực tế.</li><li>Lấy mẫu ngẫu nhiên gửi phòng thí nghiệm độc lập, kiểm 12 chỉ tiêu dư lượng thuốc.</li><li>Lô nào không đạt sẽ bị loại, không bán ra.</li></ul>
<h2>Từ vườn đến bếp nhà bạn</h2>
<p>Rau cắt lúc 4 giờ sáng, làm mát và đóng túi tại vườn, xe lạnh chở về kho Thủ Đức trong ngày. Mỗi túi in mã lô để bạn tra lại ngày thu hoạch.</p>`
  },
  'vuon-sau-tam': {
    nhom: 'Nông trại', ve: './#nong-trai', nho: 'Bến Tre · Hữu cơ', ten: 'Vườn trái cây Sáu Tâm', anh: '1610832958506-aa56368176cf',
    tom: 'Vườn 3 ha ở Chợ Lách, Bến Tre, trồng bưởi da xanh, xoài cát, chuối theo hướng hữu cơ, không dùng thuốc kích chín.',
    nut: ['Mua trái cây của vườn', 'danh-muc.html?c=traicay'],
    html: `<ul class="tc-facts"><li><b>3 ha</b><small>Vườn cây ăn trái</small></li><li><b>Hữu cơ PGS</b><small>Số 0417</small></li><li><b>3 đời</b><small>Làm vườn</small></li></ul>
<h2>Câu chuyện của vườn</h2>
<p>Chú Sáu Tâm làm vườn từ thời ông nội. Năm 2018 chú chuyển hẳn sang canh tác hữu cơ: bón phân chuồng ủ hoai, dùng kiến vàng để trừ sâu cho bưởi, cắt cỏ thay vì phun thuốc diệt cỏ.</p>
<h2>Trái chín tự nhiên</h2>
<p>Trái chỉ được hái khi đủ ngày tuổi trên cây, không ngâm thuốc kích chín hay chất bảo quản. Vì vậy vỏ trái có thể không đều màu như hàng chợ, nhưng vị ngọt đậm và thơm hơn.</p>
<h2>Mùa vụ trong năm</h2>
<ul><li>Bưởi da xanh: quanh năm, ngon nhất tháng 8 – 12.</li><li>Xoài cát: tháng 3 – 6.</li><li>Chuối già: quanh năm.</li></ul>`
  },
  'htx-lua-thom': {
    nhom: 'Nông trại', ve: './#nong-trai', nho: 'Sóc Trăng · ST25', ten: 'Hợp tác xã Lúa Thơm', anh: '1586201375761-83865001e31c',
    tom: '42 hộ trồng lúa ST25 ở Sóc Trăng, xay và đóng túi gạo mới mỗi tuần cho Mộc Farm.',
    nut: ['Mua gạo của hợp tác xã', 'danh-muc.html?c=gao'],
    html: `<ul class="tc-facts"><li><b>42 hộ</b><small>Thành viên</small></li><li><b>180 ha</b><small>Ruộng lúa</small></li><li><b>Mỗi tuần</b><small>Xay gạo mới</small></li></ul>
<h2>Vì sao gạo mới xay ngon hơn</h2>
<p>Gạo để lâu sau khi xay sẽ mất dần mùi thơm và khô hạt. Hợp tác xã giữ lúa trong kho mát, chỉ xay số lượng Mộc Farm đặt mỗi tuần nên gạo đến tay bạn luôn trong vòng 7 ngày sau khi xay.</p>
<h2>Canh tác</h2>
<ul><li>Luân canh lúa – tôm, hạn chế phân hóa học.</li><li>Gặt bằng máy khi lúa chín đều, phơi sấy đạt độ ẩm chuẩn.</li><li>Đóng túi hút chân không 5 kg và 10 kg, in ngày xay trên túi.</li></ul>`
  }
};
