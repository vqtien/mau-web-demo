// Dữ liệu nhà đất (dùng ở index.html) và trang chi tiết từng căn (trang.html?p=nha-<id>, assets/trang-con.js). Nội dung minh họa.
// m: ban/thue · p: giá (mua: triệu đồng, thuê: triệu/tháng) · s: m² · b: phòng ngủ · ba: WC · d: thứ tự mới đăng
// h: hướng · ph: pháp lý · mo: mô tả · g: ảnh phụ
window.NHA = [
 {id:1,m:'ban',t:'Căn hộ',n:'Căn hộ 2PN view sông, nội thất đầy đủ',a:'Thủ Đức',w:'Thảo Điền',p:5200,s:78,b:2,ba:2,img:'1502672260266-1c1ef2d93688',tag:'Sổ hồng',d:1,h:'Đông Nam',ph:'Sổ hồng riêng, sang tên ngay',
  mo:'Căn hộ tầng 18 nhìn thẳng ra sông Sài Gòn, phòng khách và phòng ngủ chính đều có ban công. Chủ nhà để lại toàn bộ nội thất gỗ, máy lạnh, bếp từ, tủ lạnh. Tòa nhà có hồ bơi, phòng gym, khu vui chơi trẻ em, bảo vệ 24/7.',g:['1600607687939-ce8a6c25118c','1560448204-e02f11c3d0e2']},
 {id:2,m:'ban',t:'Nhà phố',n:'Nhà phố 1 trệt 3 lầu, hẻm xe hơi',a:'Gò Vấp',w:'Phường 5',p:7800,s:64,b:4,ba:4,img:'1600585154340-be6161a56a0c',tag:'Hẻm 6m',d:2,h:'Tây Bắc',ph:'Sổ hồng chính chủ, hoàn công đủ',
  mo:'Nhà ngang 4 m, dài 16 m, xây năm 2022, kết cấu 1 trệt 3 lầu và sân thượng. Hẻm 6 m xe hơi đậu trước nhà, cách mặt tiền Phan Văn Trị 50 m. Gần chợ, trường tiểu học và công viên Gia Định.',g:['1502672260266-1c1ef2d93688','1600607687939-ce8a6c25118c']},
 {id:3,m:'ban',t:'Biệt thự',n:'Biệt thự sân vườn có hồ bơi riêng',a:'Quận 7',w:'Phú Mỹ Hưng',p:38500,s:300,b:5,ba:6,img:'1512917774080-9991f1c4c750',tag:'Sổ hồng',d:3,h:'Nam',ph:'Sổ hồng lâu dài',
  mo:'Biệt thự đơn lập trong khu compound có bảo vệ, sân vườn rộng, hồ bơi riêng và gara 2 ô tô. Phòng ngủ đều có phòng tắm riêng, phòng khách trần cao 5 m. Đi bộ ra trường quốc tế và trung tâm thương mại.',g:['1564013799919-ab600027ffc6','1600596542815-ffad4c1539a9']},
 {id:4,m:'thue',t:'Căn hộ',n:'Căn hộ studio gần trung tâm, có ban công',a:'Bình Thạnh',w:'Phường 22',p:11,s:38,b:1,ba:1,img:'1560448204-e02f11c3d0e2',tag:'Vào ở ngay',d:1,h:'Đông',ph:'Hợp đồng thuê tối thiểu 6 tháng',
  mo:'Studio đầy đủ nội thất, có ban công phơi đồ và máy giặt riêng. Cách Quận 1 khoảng 10 phút đi xe máy. Giá thuê đã gồm phí quản lý, chưa gồm điện nước tính theo đồng hồ.',g:['1502672260266-1c1ef2d93688','1600607687939-ce8a6c25118c']},
 {id:5,m:'ban',t:'Đất nền',n:'Đất nền thổ cư 100%, gần khu công nghiệp',a:'Bình Dương',w:'Thuận An',p:2350,s:100,b:0,ba:0,img:'1500382017468-9049fed747ef',tag:'Thổ cư',d:4,h:'Đông Bắc',ph:'Sổ riêng, thổ cư 100%',
  mo:'Lô đất 5 × 20 m, đường nhựa 8 m, xây tự do. Khu dân cư hiện hữu, điện nước đã kéo đến lô. Cách KCN VSIP 1 khoảng 3 km, phù hợp xây nhà ở hoặc nhà trọ cho thuê.',g:['1570129477492-45c003edd2be','1600566753190-17f0baa2a6c3']},
 {id:6,m:'thue',t:'Nhà phố',n:'Nhà nguyên căn mặt tiền kinh doanh',a:'Quận 3',w:'Võ Thị Sáu',p:65,s:120,b:3,ba:3,img:'1570129477492-45c003edd2be',tag:'Mặt tiền',d:2,h:'Tây Nam',ph:'Hợp đồng thuê 3 – 5 năm',
  mo:'Nhà mặt tiền đường lớn, ngang 5 m, trệt trống suốt hợp mở cửa hàng, quán cà phê hoặc văn phòng. Các lầu trên có 3 phòng, có thể ở hoặc làm kho. Vỉa hè rộng để xe cho khách.',g:['1600585154340-be6161a56a0c','1497366216548-37526070297c']},
 {id:7,m:'ban',t:'Căn hộ',n:'Căn hộ 3PN góc, 2 mặt thoáng',a:'Quận 7',w:'Tân Phong',p:6900,s:105,b:3,ba:2,img:'1600607687939-ce8a6c25118c',tag:'Sổ hồng',d:5,h:'Đông Nam',ph:'Sổ hồng, ngân hàng hỗ trợ vay 70%',
  mo:'Căn góc 2 mặt thoáng, đón gió tự nhiên, không cần bật máy lạnh vào buổi sáng. Bàn giao cơ bản, chủ nhà đã lát sàn gỗ phòng ngủ. Gần Crescent Mall và bệnh viện FV.',g:['1502672260266-1c1ef2d93688','1560448204-e02f11c3d0e2']},
 {id:8,m:'thue',t:'Biệt thự',n:'Biệt thự cho thuê làm văn phòng, có sân',a:'Thủ Đức',w:'An Phú',p:120,s:250,b:6,ba:5,img:'1564013799919-ab600027ffc6',tag:'Cho thuê dài hạn',d:3,h:'Nam',ph:'Hợp đồng thuê từ 2 năm, cọc 3 tháng',
  mo:'Biệt thự 3 tầng có sân trước để 4 ô tô, phù hợp làm văn phòng công ty, trường mầm non hoặc showroom. Chủ nhà hỗ trợ đăng ký kinh doanh tại địa chỉ.',g:['1512917774080-9991f1c4c750','1497366216548-37526070297c']},
 {id:9,m:'ban',t:'Nhà phố',n:'Nhà phố mới xây, gần chợ và trường học',a:'Bình Dương',w:'Dĩ An',p:3650,s:80,b:3,ba:3,img:'1600566753190-17f0baa2a6c3',tag:'Mới xây',d:6,h:'Đông',ph:'Sổ hồng riêng, hoàn công',
  mo:'Nhà 1 trệt 2 lầu mới xây xong, chưa ở. Thiết kế hiện đại, cửa kính lớn lấy sáng, sân trước để ô tô. Cách chợ Dĩ An và trường THCS 500 m, gần ga Metro Bến Thành – Suối Tiên.',g:['1600585154340-be6161a56a0c','1502672260266-1c1ef2d93688']},
 {id:10,m:'thue',t:'Căn hộ',n:'Căn hộ 2PN có hồ bơi, phòng gym',a:'Gò Vấp',w:'Phường 10',p:14,s:68,b:2,ba:2,img:'1545324418-cc1a3fa10c00',tag:'Có nội thất',d:4,h:'Tây',ph:'Hợp đồng thuê từ 6 tháng',
  mo:'Căn hộ 2 phòng ngủ đủ nội thất, vào ở ngay. Cư dân được dùng miễn phí hồ bơi và phòng gym. Có siêu thị mini, nhà trẻ ngay dưới tòa nhà.',g:['1560448204-e02f11c3d0e2','1600607687939-ce8a6c25118c']},
 {id:11,m:'ban',t:'Biệt thự',n:'Nhà vườn ven sông, không gian yên tĩnh',a:'Thủ Đức',w:'Long Phước',p:14500,s:420,b:4,ba:4,img:'1505843513577-22bb7d21e455',tag:'Sổ hồng',d:7,h:'Đông Nam',ph:'Sổ hồng, 300 m² thổ cư',
  mo:'Nhà vườn rộng 420 m² sát sông, nhiều cây ăn trái lâu năm, có bến thuyền nhỏ. Nhà chính 2 tầng xây kiên cố. Hợp gia đình muốn sống yên tĩnh hoặc làm nhà nghỉ cuối tuần.',g:['1512917774080-9991f1c4c750','1564013799919-ab600027ffc6']},
 {id:12,m:'thue',t:'Căn hộ',n:'Căn hộ 3PN cao cấp tầng cao',a:'Quận 7',w:'Phú Mỹ Hưng',p:28,s:120,b:3,ba:2,img:'1486406146926-c627a92ad1ab',tag:'View đẹp',d:5,h:'Nam',ph:'Hợp đồng thuê từ 1 năm',
  mo:'Căn hộ tầng 25 nhìn toàn cảnh Phú Mỹ Hưng, nội thất cao cấp. Khu dân cư nhiều người nước ngoài, an ninh tốt, đi bộ ra trường quốc tế và hồ Bán Nguyệt.',g:['1600607687939-ce8a6c25118c','1502672260266-1c1ef2d93688']}
];

(() => {
  const price = h => h.m === 'thue' ? `${h.p} triệu/tháng` : h.p >= 1000 ? `${(h.p / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ` : `${h.p} triệu`;
  const per = h => h.m === 'ban' ? `<li><b>${Math.round(h.p / h.s).toLocaleString('vi-VN')} triệu</b><small>Giá mỗi m²</small></li>` : '';
  const img = id => `<img src="https://images.unsplash.com/photo-${id}?w=700&h=525&fit=crop&q=70" alt="" loading="lazy">`;
  window.TRANG = {};
  window.NHA.forEach(h => {
    window.TRANG['nha-' + h.id] = {
      nhom: h.m === 'ban' ? 'Nhà đang bán' : 'Nhà cho thuê', ve: './#nha-dat',
      nho: `${h.m === 'ban' ? 'Đang bán' : 'Cho thuê'} · ${h.t} · ${h.tag}`, ten: h.n, anh: h.img,
      tom: `${h.w}, ${h.a} · ${price(h)}`,
      nut: ['Đặt lịch xem căn này', `./?xem=${h.id}#dat-lich`],
      html: `<ul class="tc-facts"><li><b>${price(h)}</b><small>${h.m === 'ban' ? 'Giá bán' : 'Giá thuê'}</small></li>${per(h)}<li><b>${h.s} m²</b><small>Diện tích</small></li>${h.b ? `<li><b>${h.b} phòng ngủ</b><small>${h.ba} phòng tắm</small></li>` : '<li><b>Đất trống</b><small>Xây tự do</small></li>'}<li><b>${h.h}</b><small>Hướng</small></li></ul>
<h2>Mô tả</h2><p>${h.mo}</p>
<div class="tc-anh2">${h.g.map(img).join('')}</div>
<h2>Pháp lý</h2><p>${h.ph}. An Cư Land đã kiểm tra bản gốc giấy tờ và tra cứu quy hoạch trước khi đăng tin. Bản sao giấy tờ được gửi cho bạn khi đi xem nhà.</p>
<h2>Vị trí</h2><p>${h.w}, ${h.a}. Địa chỉ chính xác được gửi khi bạn đặt lịch xem nhà.</p>
<h2>Khi đi xem</h2><ul><li>Chuyên viên đón bạn tại căn nhà theo giờ hẹn, không mất phí.</li><li>Mời bạn hỏi thêm về giá, thời gian bàn giao${h.m === 'ban' ? ', hỗ trợ vay ngân hàng' : ', thời hạn hợp đồng thuê'}.</li></ul>`
    };
  });
})();
