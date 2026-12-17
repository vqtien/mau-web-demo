// Dữ liệu sản phẩm cho trang danh mục và chi tiết (assets/trang-con.js). Nội dung minh họa.
// Tên sản phẩm phải trùng với mảng P trong index.html để link "san-pham.html?id=…" khớp.
window.CH = {
  ten_hang: 'Thương hiệu',
  mo_tat_ca: 'Mỹ phẩm chính hãng từ Hàn, Nhật, Pháp. Mỗi sản phẩm đều có dược sĩ tư vấn theo loại da.',
  cam_ket: ['Chính hãng 100%, có tem phụ tiếng Việt', 'Dược sĩ tư vấn miễn phí theo loại da', 'Đổi trả trong 7 ngày nếu kích ứng', 'Giao 2 giờ nội thành Hà Nội và TP.HCM'],
  dm: [
    { id: 'lamsach', ten: 'Làm sạch', mo: 'Sữa rửa mặt, toner giúp làm sạch dịu nhẹ, giữ hàng rào bảo vệ da.' },
    { id: 'serum', ten: 'Serum', mo: 'Serum đặc trị: mờ thâm, se lỗ chân lông, sáng da, chống lão hóa.' },
    { id: 'duong', ten: 'Dưỡng ẩm', mo: 'Kem và bộ dưỡng ẩm khóa nước, phục hồi da khô, da sau mụn.' },
    { id: 'chongnang', ten: 'Chống nắng', mo: 'Kem chống nắng phổ rộng, nhẹ mặt, không bết, dùng hằng ngày.' },
    { id: 'trangdiem', ten: 'Trang điểm', mo: 'Son, cọ và dụng cụ trang điểm cho lớp nền tự nhiên.' }
  ],
  sp: [
    { ten: 'Sữa rửa mặt dịu nhẹ pH 5.5', hang: 'Cosrx', dm: 'lamsach', gia: 189000, goc: 240000, anh: '1620916566398-39f1143ab7be', nhan: 'Bán chạy', noi: 10,
      tom: 'Gel rửa mặt độ pH 5.5 gần với da, làm sạch mà không gây khô căng.',
      mo: 'Sữa rửa mặt dịu nhẹ pH 5.5 của Cosrx là lựa chọn quen thuộc của da dầu, da mụn và cả da nhạy cảm. Kết cấu gel trong, tạo bọt mịn vừa phải, chiết xuất trà xanh và BHA nồng độ thấp giúp làm sạch dầu thừa trong lỗ chân lông mà không làm mất lớp ẩm tự nhiên.',
      chon: [['Dung tích', [['150ml', 0], ['300ml', 120000]]]], ts: [['Loại da', 'Da dầu, da mụn, da nhạy cảm'], ['Xuất xứ', 'Hàn Quốc']] },
    { ten: 'Serum Niacinamide 10%', hang: 'The Ordinary', dm: 'serum', gia: 320000, anh: '1612817288484-6f916006741a', noi: 8,
      tom: 'Niacinamide 10% và kẽm 1% giúp se lỗ chân lông, giảm dầu, mờ thâm.',
      mo: 'Serum Niacinamide 10% kết hợp kẽm PCA 1% là “bài tập cơ bản” cho làn da nhiều dầu và lỗ chân lông to. Niacinamide (vitamin B3) giúp điều tiết bã nhờn, làm đều màu da và hỗ trợ mờ vết thâm sau mụn; kẽm giúp làn da thông thoáng, giảm bóng dầu vào buổi trưa.',
      chon: [['Dung tích', [['30ml', 0], ['60ml', 210000]]]], ts: [['Loại da', 'Da dầu, da hỗn hợp, da có thâm mụn'], ['Xuất xứ', 'Canada']] },
    { ten: 'Kem chống nắng SPF50+ PA++++', hang: 'Anessa', dm: 'chongnang', gia: 459000, goc: 620000, anh: '1556228578-8c89e6adf883', nhan: '-26%', noi: 9,
      tom: 'Chống nắng phổ rộng, chịu nước và mồ hôi, phù hợp hoạt động ngoài trời.',
      mo: 'Kem chống nắng SPF50+ PA++++ của Anessa bảo vệ da trước cả tia UVA gây sạm nám và tia UVB gây cháy nắng. Công nghệ màng chắn càng gặp nước, mồ hôi càng bám chắc, rất hợp với khí hậu nóng ẩm và người hay di chuyển ngoài đường.',
      chon: [['Dung tích', [['60ml', 0], ['90ml', 160000]]]], ts: [['Chỉ số', 'SPF50+ PA++++'], ['Xuất xứ', 'Nhật Bản']] },
    { ten: 'Bộ dưỡng ẩm phục hồi', hang: 'Lumi Lab', dm: 'duong', gia: 690000, anh: '1571781926291-c477ebfd024b', nhan: 'Mới', noi: 7,
      tom: 'Bộ 3 bước toner, serum, kem dưỡng giúp phục hồi da khô, da sau mụn.',
      mo: 'Bộ dưỡng ẩm phục hồi Lumi Lab gồm toner cấp nước, serum B5 và kem dưỡng ceramide, được dược sĩ chọn sẵn cho làn da đang khô, bong tróc hoặc yếu sau thời gian dùng treatment. Ba bước nối tiếp nhau giúp cấp nước, làm dịu và khóa ẩm suốt đêm.',
      ts: [['Gồm', 'Toner 150ml, serum 30ml, kem 50ml'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Toner hoa cúc không cồn', hang: 'Klairs', dm: 'lamsach', gia: 265000, anh: '1598440947619-2c35fc9aa908', noi: 6,
      tom: 'Nước cân bằng không cồn, chiết xuất hoa cúc làm dịu da đỏ, da kích ứng.',
      mo: 'Toner hoa cúc không cồn của Klairs có kết cấu hơi sánh, thấm nhanh, giúp làn da mềm và sẵn sàng hấp thụ các bước dưỡng sau. Chiết xuất hoa cúc và rau má làm dịu những vùng da ửng đỏ, rất hợp với da nhạy cảm hoặc da vừa đi nắng về.',
      chon: [['Dung tích', [['180ml', 0]]]], ts: [['Loại da', 'Mọi loại da, nhất là da nhạy cảm'], ['Xuất xứ', 'Hàn Quốc']] },
    { ten: 'Bộ cọ trang điểm 12 cây', hang: 'Vacosi', dm: 'trangdiem', gia: 399000, goc: 520000, anh: '1596462502278-27bfdc403348', nhan: '-23%', noi: 6,
      tom: '12 cây cọ lông mềm cho nền, má, mắt, kèm túi đựng.',
      mo: 'Bộ cọ trang điểm 12 cây Vacosi có đủ cọ nền, cọ phấn phủ, cọ má, cọ tạo khối và các cọ mắt nhỏ. Lông cọ tổng hợp mềm, ít rụng, tán kem và phấn đều mà không để lại vệt, phù hợp cho cả người mới tập trang điểm.',
      ts: [['Chất liệu lông', 'Sợi tổng hợp cao cấp'], ['Xuất xứ', 'Việt Nam']] },
    { ten: 'Serum Vitamin C 15%', hang: 'Melano CC', dm: 'serum', gia: 285000, anh: '1612817288484-6f916006741a', noi: 7,
      tom: 'Vitamin C dạng ổn định giúp sáng da, mờ đốm nâu, dùng được cả ngày.',
      mo: 'Serum Vitamin C 15% của Melano CC chứa vitamin C dạng ổn định cùng vitamin E, giúp làn da sáng hơn, mờ các đốm thâm nâu và chống oxy hóa. Kết cấu lỏng nhẹ, thấm nhanh, ít gây châm chích hơn vitamin C nguyên chất.',
      ts: [['Dung tích', '20ml'], ['Xuất xứ', 'Nhật Bản']] },
    { ten: 'Son dưỡng có màu', hang: 'Laneige', dm: 'trangdiem', gia: 349000, anh: '1607082348824-0a96f2a4b9da', nhan: 'Quà tặng', noi: 8,
      tom: 'Son dưỡng có màu nhẹ, giữ môi mềm và căng bóng cả ngày.',
      mo: 'Son dưỡng có màu của Laneige vừa dưỡng ẩm như son dưỡng, vừa cho đôi môi sắc hồng tự nhiên. Bơ hạt mỡ và vitamin C giúp môi mềm, giảm nứt nẻ; màu son lên nhẹ nhàng, hợp đi học, đi làm và làm quà tặng.',
      chon: [['Màu', [['Hồng đào', 0], ['Đỏ berry', 0], ['Cam san hô', 0]]]], ts: [['Khối lượng', '3g'], ['Xuất xứ', 'Hàn Quốc']] }
  ],
  noi_dung: {
    lamsach: {
      doan: ['Làm sạch là bước quan trọng nhất trong chu trình chăm sóc da. Một sản phẩm làm sạch phù hợp sẽ lấy đi bụi bẩn, dầu thừa và kem chống nắng sau một ngày dài, nhưng vẫn để lại lớp màng ẩm giúp da không bị căng rít. Với {ten}, làn da được làm sạch dịu nhẹ để các bước dưỡng phía sau thấm tốt hơn.',
        'Tại lumi.skin, dược sĩ luôn hỏi về loại da, thói quen và các sản phẩm bạn đang dùng trước khi tư vấn. Nếu bạn đang dùng treatment như retinol hay AHA, BHA, sản phẩm làm sạch dịu nhẹ là lựa chọn an toàn để da không bị kích ứng.'],
      diem: ['Không chứa xà phòng mạnh, không làm khô căng da', 'Dùng được buổi sáng và buổi tối', 'Phù hợp cả da nhạy cảm khi dùng đúng cách'],
      dung: 'Làm ướt mặt, lấy một lượng vừa đủ, massage nhẹ nhàng khoảng 30 – 60 giây rồi rửa lại với nước sạch. Dùng 2 lần mỗi ngày. Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp, đóng nắp sau khi dùng.'
    },
    serum: {
      doan: ['Serum là bước đặc trị với nồng độ hoạt chất cao, giúp xử lý từng vấn đề cụ thể như thâm mụn, lỗ chân lông to hay da xỉn màu. {ten} được nhiều khách chọn vì kết quả rõ sau 4 – 6 tuần dùng đều đặn, kết cấu nhẹ, không bết dính khi trang điểm.',
        'Khi mới dùng, bạn có thể bắt đầu cách ngày để da làm quen, sau đó tăng lên mỗi ngày. Dược sĩ của lumi.skin sẽ giúp bạn sắp xếp thứ tự các bước và các hoạt chất không nên dùng chung để tránh kích ứng.'],
      diem: ['Nồng độ hoạt chất rõ ràng, ghi trên nhãn', 'Kết cấu mỏng nhẹ, thấm nhanh', 'Kết hợp được với kem dưỡng và kem chống nắng'],
      dung: 'Sau bước làm sạch và toner, lấy 2 – 3 giọt thoa đều lên mặt, vỗ nhẹ cho thấm rồi dùng kem dưỡng. Buổi sáng luôn dùng kem chống nắng. Bảo quản nơi thoáng mát, tránh ánh nắng, dùng trong 6 – 12 tháng sau khi mở nắp.'
    },
    duong: {
      doan: ['Dưỡng ẩm giúp làn da giữ nước, mềm mại và khỏe hơn từ bên trong. {ten} chứa các thành phần phục hồi như ceramide, panthenol và hyaluronic acid, giúp làm dịu những vùng da khô ráp, bong tróc do thời tiết hoặc do dùng treatment.',
        'Kể cả da dầu cũng cần dưỡng ẩm, vì khi da thiếu nước, tuyến dầu sẽ tiết nhiều hơn để bù lại. Dược sĩ của lumi.skin sẽ gợi ý kết cấu phù hợp: gel cho da dầu, kem cho da khô, hoặc dùng lớp mỏng vào ban ngày và lớp dày hơn vào buổi tối.'],
      diem: ['Phục hồi hàng rào bảo vệ da', 'Không gây bít tắc lỗ chân lông', 'Dùng được cho da sau mụn, da yếu'],
      dung: 'Dùng ở bước cuối trong chu trình dưỡng da buổi tối, hoặc trước kem chống nắng vào buổi sáng. Lấy lượng bằng hạt đậu, chấm 5 điểm trên mặt rồi tán đều. Bảo quản nơi khô ráo, nhiệt độ dưới 30°C.'
    },
    chongnang: {
      doan: ['Tia UV là nguyên nhân chính gây sạm nám, đốm nâu và lão hóa sớm, kể cả khi trời râm hay khi bạn ngồi trong văn phòng gần cửa kính. {ten} giúp bảo vệ da mỗi ngày, kết cấu nhẹ, không để lại vệt trắng và dùng được dưới lớp trang điểm.',
        'Để kem chống nắng phát huy đủ tác dụng, bạn cần thoa đủ lượng (khoảng 2 đốt ngón tay cho mặt và cổ) và thoa lại sau 2 – 3 giờ nếu ở ngoài trời. Dược sĩ của lumi.skin có thể gợi ý thêm loại xịt chống nắng tiện thoa lại khi đã trang điểm.'],
      diem: ['Chống tia UVA và UVB', 'Bền màu khi gặp nước, mồ hôi', 'Không bết dính, hợp khí hậu nóng ẩm'],
      dung: 'Lắc đều trước khi dùng. Thoa lên da 15 phút trước khi ra nắng, ở bước cuối của chu trình dưỡng buổi sáng. Thoa lại sau 2 – 3 giờ hoặc sau khi bơi, đổ nhiều mồ hôi. Tẩy trang kỹ vào buổi tối.'
    },
    trangdiem: {
      doan: ['Trang điểm đẹp bắt đầu từ làn da được chăm sóc tốt và những dụng cụ phù hợp. {ten} được chọn vì dễ dùng, cho kết quả tự nhiên, hợp phong cách đi học, đi làm của nhiều khách hàng tại lumi.skin.',
        'Nếu bạn mới tập trang điểm, nhân viên cửa hàng có thể hướng dẫn trực tiếp cách dùng và gợi ý màu sắc hợp tông da. Sản phẩm trang điểm cũng là món quà được nhiều khách chọn tặng bạn bè, người thân.'],
      diem: ['Lên màu tự nhiên, dễ dùng', 'Phù hợp làm quà tặng', 'Được tư vấn màu theo tông da'],
      dung: 'Vệ sinh dụng cụ trang điểm mỗi tuần một lần bằng nước ấm và dầu gội nhẹ, phơi khô tự nhiên. Đậy nắp son sau khi dùng, tránh để trong xe hơi hoặc nơi nắng nóng.'
    }
  }
};
