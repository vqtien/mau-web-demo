// Khung giao diện "kiểu ứng dụng" dùng chung (assets/kieu-app.css).
// Mẫu khai báo window.APP rồi đặt các ô trống trong trang, khung tự dựng nội dung:
//   <div data-ka="banner">  banner trượt tự đổi      <div data-ka="dm">     danh mục tròn
//   <div data-ka="flash">   flash sale đếm ngược     <div data-ka="luoi">   lưới sản phẩm có lọc
//   <div data-ka="hang" data-ids="a,b">  hàng ngang  <div data-ka="tk">     tài khoản, thẻ thành viên
// Nút có data-ka-gio mở giỏ, data-ka-mo="<mã>" mở tấm chi tiết, ô input[data-ka-tim] tìm nhanh.
// Lựa chọn của sản phẩm (p.ch): kieu 'mau' ds [[tên, mã màu, số thứ tự ảnh]], 'chip' ds [[tên, giá cộng thêm, 'het' nếu tạm hết]], 'them' chọn nhiều (topping) ds [[tên, giá]].
// Hàm cho mẫu dùng thêm: KA.mo(id), KA.them(id, lựa chọn, số lượng), KA.toast(chữ), KA.vnd(số), KA.qr(chữ) (mã QR minh họa).
// Tùy chọn quán đồ uống: APP.taiBan (link ?ban=05 = gọi món tại bàn, ô <div data-ka="taiban"> dựng khối thử),
//   APP.temLy (xem trước tem dán từng ly, APP.temTen = tên in trên tem), APP.qrPay {nh, stk, chu} (thanh toán chuyển khoản bằng mã QR).
// Giỏ hàng, yêu thích, đơn đã đặt lưu trong máy (localStorage). Bản mẫu: đơn không gửi đi đâu.
(function () {
  const A = window.APP; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IMG = (id, w = 600, h) => /^(https?:|\.|\/)/.test(id) ? id : `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}&fit=crop` : ''}&q=70&auto=format`;
  const vnd = n => Math.round(n).toLocaleString('vi-VN') + 'đ';
  const K = 'ka-' + (A.khoa || 'mau');
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(K + k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch { } };
  const P = A.sp || [], byId = Object.fromEntries(P.map(p => [p.id, p]));
  let fav = load('-fav', []), cart = load('-gio', []), don = load('-don', []);
  const st = { dm: 'all', tim: '' };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    bag: '<path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 3.8 4 7.2 4c2 0 3.5 1.1 4.8 2.8C13.3 5.1 14.8 4 16.8 4c3.4 0 5.6 3.3 4.4 6.7C19.5 15.4 12 20 12 20z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none"/>',
    crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor" stroke="none"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 3 1.1-6.2L3 9.7l6.2-.9z" fill="currentColor" stroke="none"/>',
    seat: '<path d="M6 3v9h12V3"/><path d="M4 12h16v3H4zM6 15v6M18 15v6"/>',
    qr: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5M20.5 14.5v6h-6M17 18h.5"/>',
    fire: '<path d="M12 22c4 0 7-2.8 7-6.8 0-3.2-2-5.6-3.6-7.3-.3 1.9-1.2 3.1-2.4 3.6.4-3.8-1.4-6.9-4-8.5.2 3.1-1.3 5-2.9 6.9C4.8 11.5 5 13.6 5 15.2 5 19.2 8 22 12 22z" fill="currentColor" stroke="none"/>'
  };
  const ic = (k, a = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${a}>${I[k]}</svg>`;
  window.KA_IC = ic;

  // ---------- thông báo nhỏ ----------
  let toastEl, toastT;
  function toast(t) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'ka-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2200);
  }

  // ---------- thẻ sản phẩm ----------
  const pct = p => p.goc ? Math.round((1 - p.gia / p.goc) * 100) : 0;
  const sold = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + 'k' : n;
  function card(p, flash) {
    const sw = (p.ch || []).find(c => c.kieu === 'mau');
    const h = [...(p.id + 'x')].reduce((a, c) => a + c.charCodeAt(0), 0);
    return `<article class="ka-p" data-ka-mo="${p.id}" tabindex="0" aria-label="${esc(p.ten)}">
      <div class="im">${p.nhan ? `<span class="ka-tag${p.nhan === 'Mới' ? ' d' : ''}">${esc(p.nhan)}</span>` : pct(p) ? `<span class="ka-tag">-${pct(p)}%</span>` : ''}
      <button class="ka-hr" data-ka-fav="${p.id}" aria-pressed="${fav.includes(p.id)}" aria-label="Yêu thích ${esc(p.ten)}">${ic('heart')}</button>
      <img loading="lazy" src="${IMG(p.anh[0], 500, 625)}" alt="${esc(p.ten)}"></div>
      <div class="bd"><h3>${esc(p.ten)}</h3>
      <div class="ka-meta"><span class="st">★ ${p.sao || 4.8}</span><span>Đã bán ${sold(p.ban || 120)}</span></div>
      ${sw ? `<div class="ka-sw">${sw.ds.slice(0, 5).map(x => `<i style="background:${x[1]}"></i>`).join('')}</div>` : ''}
      <div class="pr"><b>${vnd(p.gia)}</b>${p.goc ? `<s>${vnd(p.goc)}</s>` : ''}</div>
      ${flash ? `<div class="ka-bar"><i style="width:${45 + h % 45}%"></i></div><small>Còn ${4 + h % 17} suất</small>` : ''}</div></article>`;
  }

  // ---------- banner ----------
  function banner(el) {
    const B = A.banner || [];
    el.className = (el.className + ' ka-bn').trim();
    el.innerHTML = `<div class="ka-bn-tr">${B.map((b, i) => `<div class="ka-sl${i ? '' : ' on'}" style="background:${b.nen || 'var(--dark)'}">
      <img src="${IMG(b.anh, 1600)}" alt="${esc(b.alt || b.tieu)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
      <div>${b.nho ? `<small>${esc(b.nho)}</small>` : ''}<h2>${b.tieu}</h2>${b.phu ? `<p>${esc(b.phu)}</p>` : ''}${b.nut ? `<a class="ka-btn w" href="${b.nut[1]}"${b.nut[2] ? ` data-ka-mo="${b.nut[2]}"` : ''}>${esc(b.nut[0])}</a>` : ''}</div></div>`).join('')}</div>
      <div class="ka-dots">${B.map((_, i) => `<button aria-label="Banner ${i + 1}" aria-current="${!i}"></button>`).join('')}</div>`;
    const tr = $('.ka-bn-tr', el), sl = $$('.ka-sl', el), dots = $$('.ka-dots button', el);
    let i = 0, t, hold = false;
    const show = n => { i = (n + sl.length) % sl.length; tr.scrollTo({ left: tr.clientWidth * i, behavior: reduce ? 'auto' : 'smooth' }); };
    const mark = () => { sl.forEach((s, k) => s.classList.toggle('on', k === i)); dots.forEach((d, k) => d.setAttribute('aria-current', k === i)); };
    tr.addEventListener('scroll', () => { const n = Math.round(tr.scrollLeft / tr.clientWidth); if (n !== i) { i = n; } mark(); }, { passive: true });
    dots.forEach((d, k) => d.onclick = () => show(k));
    const play = () => { clearInterval(t); if (!reduce && sl.length > 1) t = setInterval(() => { if (!hold && !document.hidden) show(i + 1); }, 4800); };
    el.addEventListener('pointerenter', () => hold = true); el.addEventListener('pointerleave', () => hold = false);
    el.addEventListener('touchstart', () => { hold = true; setTimeout(() => hold = false, 6000); }, { passive: true });
    play();
  }

  // ---------- danh mục tròn ----------
  function dm(el) {
    const D = A.dm || [];
    el.innerHTML = `<div class="ka-dm" role="group" aria-label="Danh mục">${D.map(d => `<button data-dm="${d.id}" aria-pressed="${d.id === st.dm}"><i style="${d.anh ? `background-image:url('${IMG(d.anh, 160, 160)}')` : ''}">${d.icon ? ic(d.icon) : ''}</i>${esc(d.ten)}</button>`).join('')}</div>`;
  }
  function setDm(id, go) {
    st.dm = id;
    $$('[data-dm]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dm === id));
    renderGrid();
    if (go) $('[data-ka="luoi"]')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  // ---------- flash sale ----------
  function flash(el) {
    const F = A.flash; if (!F) return;
    el.innerHTML = `<div class="ka-fl"><div class="ka-fl-h"><h2>${ic('bolt')}${esc(F.tieu || 'Flash Sale')}</h2><p>${esc(F.phu || '')}</p>
      <div class="ka-cd" aria-label="Thời gian còn lại"><small style="opacity:.7;margin-right:4px">Kết thúc sau</small><span data-h>00</span>:<span data-m>00</span>:<span data-s>00</span></div></div>
      <div class="ka-row">${F.ids.map(id => byId[id] && card(byId[id], true)).join('')}</div></div>`;
    const slot = (F.gio || 3) * 3600e3;
    const tick = () => {
      const now = new Date(), mid = new Date(now).setHours(0, 0, 0, 0), end = mid + Math.ceil((now - mid + 1) / slot) * slot, r = Math.max(0, end - now);
      $('[data-h]', el).textContent = String(Math.floor(r / 3600e3)).padStart(2, '0');
      $('[data-m]', el).textContent = String(Math.floor(r / 60e3) % 60).padStart(2, '0');
      $('[data-s]', el).textContent = String(Math.floor(r / 1e3) % 60).padStart(2, '0');
    };
    tick(); setInterval(tick, 1000);
  }

  // ---------- lưới sản phẩm ----------
  function grid(el) {
    el.innerHTML = `<div class="ka-h"><div><h2>${esc(el.dataset.tieu || 'Dành cho bạn')}</h2>${el.dataset.phu ? `<p>${esc(el.dataset.phu)}</p>` : ''}</div><span class="ka-cnt" style="color:var(--mut);font-size:.85rem"></span></div>
      <div class="ka-chips" role="group" aria-label="Lọc">${(A.dm || []).map(d => `<button data-dm="${d.id}" aria-pressed="${d.id === st.dm}">${esc(d.ten)}</button>`).join('')}<button data-dm="fav" aria-pressed="false">♥ Yêu thích</button></div>
      <div class="ka-grid" aria-live="polite"></div>`;
    renderGrid();
  }
  function renderGrid() {
    const el = $('[data-ka="luoi"]'); if (!el) return;
    const q = st.tim.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    const L = P.filter(p => !p.an && (st.dm === 'all' || (st.dm === 'fav' ? fav.includes(p.id) : [].concat(p.dm).includes(st.dm))) &&
      (!q || (p.ten + ' ' + (p.tu || '')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').includes(q)));
    $('.ka-grid', el).innerHTML = L.length ? L.map(p => card(p)).join('') : `<p class="ka-empty">${st.dm === 'fav' ? 'Bạn chưa thả tim sản phẩm nào. Mời bạn bấm ♥ trên sản phẩm muốn lưu lại.' : 'Chưa có sản phẩm phù hợp. Bạn có thể thử từ khóa khác.'}</p>`;
    $('.ka-cnt', el).textContent = L.length + ' sản phẩm';
  }

  // ---------- tấm chi tiết ----------
  let shade, pd, ct;
  function shell() {
    if (shade) return;
    shade = document.createElement('div'); shade.className = 'ka-shade';
    pd = document.createElement('div'); pd.className = 'ka-sh pd'; pd.setAttribute('role', 'dialog'); pd.setAttribute('aria-modal', 'true');
    ct = document.createElement('div'); ct.className = 'ka-sh ct'; ct.setAttribute('role', 'dialog'); ct.setAttribute('aria-modal', 'true'); ct.setAttribute('aria-label', 'Giỏ hàng');
    document.body.append(shade, pd, ct);
    shade.onclick = close;
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  let lastFocus;
  function openSh(s) { lastFocus = document.activeElement; shade.classList.add('on'); [pd, ct].forEach(x => x.classList.toggle('on', x === s)); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('.ka-sh-x', s)?.focus(), 50); }
  function close() { if (!shade) return; shade.classList.remove('on'); pd.classList.remove('on'); ct.classList.remove('on'); document.documentElement.style.overflow = ''; lastFocus?.focus?.(); }

  function opt(c) { return (c.ds || []).map(x => Array.isArray(x) ? x : [x]); }
  function mo(id) {
    const p = byId[id]; if (!p) return; shell();
    const C = p.ch || [], pick = C.map(c => c.kieu === 'them' ? [] : (c.mac ?? 0));
    let qty = 1;
    const extra = () => C.reduce((a, c, k) => a + (c.kieu === 'them' ? pick[k].reduce((s, j) => s + (+opt(c)[j][1] || 0), 0) : (c.kieu === 'mau' ? 0 : (+opt(c)[pick[k]][1] || 0))), 0);
    const unit = () => p.gia + extra();
    const vText = () => C.map((c, k) => c.kieu === 'them' ? pick[k].map(j => opt(c)[j][0]).join(', ') : opt(c)[pick[k]][0]).filter(Boolean).join(' · ');
    const vRows = () => C.map((c, k) => [c.ten, c.kieu === 'them' ? pick[k].map(j => opt(c)[j][0]).join(', ') : opt(c)[pick[k]][0]]).filter(r => r[1]);
    pd.setAttribute('aria-label', p.ten);
    pd.innerHTML = `<button class="ka-sh-x" aria-label="Đóng">✕</button><div class="ka-sh-sc">
      <div class="ka-gal"><div class="ka-gal-tr">${p.anh.map((a, k) => `<img src="${IMG(a, 900, 900)}" alt="${esc(p.ten)} ảnh ${k + 1}" ${k ? 'loading="lazy"' : ''}>`).join('')}</div>
      <span class="ka-gal-sold">${ic('fire', 'width="14" height="14"')} ${sold(p.ban || 120)}+ đã bán</span><span class="ka-gal-n">1 / ${p.anh.length}</span></div>
      <div class="ka-det"><h3>${esc(p.ten)}</h3><div class="ka-meta"><span class="st">★ ${p.sao || 4.8}</span><span>(${p.dg || 86} đánh giá)</span>${p.xuat ? `<span>· ${esc(p.xuat)}</span>` : ''}</div>
      <div class="pr"><b data-ka-gia>${vnd(p.gia)}</b>${p.goc ? `<s>${vnd(p.goc)}</s><em>-${pct(p)}%</em>` : ''}</div>
      ${A.khuyen ? `<div class="ka-promo">${ic('tag')}<span>${A.khuyen}</span></div>` : ''}
      ${C.map((c, k) => `<div class="ka-op"><div class="ka-op-h">${esc(c.ten)}${c.kieu === 'mau' ? `: <span data-ka-ten="${k}">${esc(opt(c)[pick[k]][0])}</span>` : c.ghi ? ` <span>${esc(c.ghi)}</span>` : ''}${c.bang ? `<button data-ka-bang="${k}">Bảng ${esc(c.ten.toLowerCase())} ›</button>` : ''}</div>
        <div class="ka-op-l ${c.kieu || 'chip'}" data-o="${k}">${opt(c).map((x, j) => `<button data-j="${j}" aria-pressed="${c.kieu === 'them' ? false : j === pick[k]}" ${c.kieu !== 'mau' && x[2] === 'het' ? 'disabled title="Tạm hết"' : ''} ${c.kieu === 'mau' ? `style="background:${x[1]}" aria-label="${esc(x[0])}" title="${esc(x[0])}"` : ''}>${c.kieu === 'mau' ? '' : esc(x[0])}${c.kieu !== 'mau' && +x[1] ? `<small>${+x[1] > 0 ? '+' : ''}${vnd(+x[1]).replace(/\.000đ$/, 'k')}</small>` : ''}</button>`).join('')}</div>
        ${c.bang ? `<div data-ka-bt="${k}" hidden>${c.bang}</div>` : ''}</div>`).join('')}
      ${A.sheetExtra ? A.sheetExtra(p) : ''}
      <div class="ka-op"><div class="ka-op-h">Số lượng</div><div class="ka-qty"><button data-q="-1" aria-label="Bớt">−</button><span data-ka-sl>1</span><button data-q="1" aria-label="Thêm">+</button></div></div>
      <div class="ka-mo">${p.mo || ''}</div></div></div>
      <div class="ka-sh-ft"><button class="ka-hr" data-ka-fav="${p.id}" aria-pressed="${fav.includes(p.id)}" aria-label="Yêu thích">${ic('heart')}</button><button class="ka-btn d" data-ka-add>${ic('bag', 'width="20" height="20"')} <span>${esc(A.nutThem || 'Thêm vào giỏ')} · <b data-ka-tong></b></span></button></div>`;
    const paint = () => { $('[data-ka-gia]', pd).textContent = vnd(unit()); $('[data-ka-tong]', pd).textContent = vnd(unit() * qty); $('[data-ka-sl]', pd).textContent = qty; };
    const gal = $('.ka-gal-tr', pd);
    gal.addEventListener('scroll', () => { $('.ka-gal-n', pd).textContent = `${Math.round(gal.scrollLeft / gal.clientWidth) + 1} / ${p.anh.length}`; }, { passive: true });
    pd.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('ka-sh-x')) return close();
      const o = b.closest('[data-o]');
      if (o) {
        const k = +o.dataset.o, c = C[k], j = +b.dataset.j;
        if (c.kieu === 'them') {
          const s = pick[k], at = s.indexOf(j);
          if (at > -1) s.splice(at, 1); else { if (c.toi && s.length >= c.toi) return toast(`Chọn tối đa ${c.toi} ${c.ten.toLowerCase()}`); s.push(j); }
          b.setAttribute('aria-pressed', at === -1);
        } else {
          pick[k] = j; $$('button', o).forEach(x => x.setAttribute('aria-pressed', x === b));
          if (c.kieu === 'mau') { $(`[data-ka-ten="${k}"]`, pd).textContent = opt(c)[j][0]; const im = opt(c)[j][2]; if (im !== undefined) gal.scrollTo({ left: gal.clientWidth * im, behavior: 'smooth' }); }
        }
        paint(); A.sheetChange?.(p, pd, pick); return;
      }
      if (b.dataset.kaBang !== undefined) { const t = $(`[data-ka-bt="${b.dataset.kaBang}"]`, pd); t.hidden = !t.hidden; return; }
      if (b.dataset.q) { qty = Math.max(1, Math.min(99, qty + +b.dataset.q)); paint(); return; }
      if (b.hasAttribute('data-ka-add')) {
        const bad = A.sheetCheck?.(p, pd, pick); if (bad) return toast(bad);
        const note = A.sheetNote?.(p, pd) || '';
        them(p.id, [vText(), note].filter(Boolean).join(' · '), qty, unit(), [...vRows(), ...(note ? [['Ghi chú', note]] : [])]); close();
      }
    };
    paint(); A.sheetReady?.(p, pd);
    openSh(pd);
  }

  // ---------- giỏ hàng ----------
  function them(id, v, q = 1, price, nh) {
    const p = byId[id]; if (!p) return;
    price = price ?? p.gia;
    const it = cart.find(x => x.id === id && x.v === v && x.p === price);
    if (it) it.q += q; else cart.push({ id, v: v || '', q, p: price, ...(nh ? { nh } : {}) });
    save('-gio', cart); count();
    $$('[data-ka-gio]').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    toast(`Đã thêm ${p.ten}${q > 1 ? ' × ' + q : ''} vào giỏ`);
  }
  function count() {
    const n = cart.reduce((a, x) => a + x.q, 0);
    $$('[data-ka-gio] b, .ka-tab .c b').forEach(b => { b.textContent = n; b.dataset.n = n; });
  }
  const D = Object.assign({ kieu: ['Giao tận nơi', 'Đến lấy tại cửa hàng'] }, A.dat || {});
  let mode = 0; // thứ tự trong D.kieu; D.layI: vị trí lựa chọn "đến lấy" (mặc định 1)
  let pay = 0;  // 0 chuyển khoản QR, 1 tiền mặt (khi có APP.qrPay)

  // ---------- gọi món tại bàn (link ?ban=05) ----------
  const BAN = A.taiBan ? (new URLSearchParams(location.search).get('ban') || '').replace(/[^\w-]/g, '').slice(0, 6) : '';
  const banLink = n => { const u = new URL(location.href); u.searchParams.set('ban', n); u.hash = ''; return u.pathname + u.search; };
  const offLink = () => { const u = new URL(location.href); u.searchParams.delete('ban'); return u.pathname + u.search; };

  // ---------- mã QR minh họa (không quét được, chỉ để xem bố cục) ----------
  function qr(seed) {
    let x = [...String(seed)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 7;
    const r = () => (x = (x * 48271) % 2147483647) / 2147483647, n = 25;
    const fin = (i, j) => { for (const [a, b] of [[0, 0], [0, n - 7], [n - 7, 0]]) if (i >= a - 1 && i <= a + 7 && j >= b - 1 && j <= b + 7) { const u = i - a, v = j - b; if (u < 0 || v < 0 || u > 6 || v > 6) return 0; return u === 0 || u === 6 || v === 0 || v === 6 || (u > 1 && u < 5 && v > 1 && v < 5) ? 1 : 0; } return -1; };
    let d = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const f = fin(i, j); if (f === 1 || (f === -1 && r() < .48)) d += `M${j} ${i}h1v1h-1z`; }
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="Mã QR minh họa" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
  }

  // ---------- tem dán ly ----------
  function tems(items, ma) {
    const cups = []; items.forEach(x => { for (let i = 0; i < x.q; i++) cups.push(x); });
    const N = cups.length, t = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    return `<div class="ka-tem-l">${cups.map((x, k) => { const p = byId[x.id], rows = x.nh || (x.v ? x.v.split(' · ').map(v => ['', v]) : []);
      return `<div class="ka-tem"><div class="h"><span>${esc(A.temTen || '')}${ma ? ' · ' + esc(ma) : ''}${BAN ? ' · Bàn ' + esc(BAN) : ''} · ${t}</span><b>LY ${k + 1}/${N}</b></div>
        <h4>${esc(p ? p.ten : '')}</h4><dl>${rows.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><i class="bc" aria-hidden="true"></i></div>`; }).join('')}</div>`;
  }
  function gio() {
    shell();
    const sub = cart.reduce((a, x) => a + x.p * x.q, 0), S = A.ship || { mien: 0, phi: 0 };
    const lay = !BAN && D.kieu.length > 1 && mode === (D.layI ?? 1);
    const fee = BAN || lay || !cart.length || (S.mien && sub >= S.mien) ? 0 : S.phi;
    const Q = A.qrPay, nLy = cart.reduce((a, x) => a + x.q, 0);
    ct.innerHTML = `<button class="ka-sh-x" aria-label="Đóng">✕</button><div class="ka-sh-sc ka-ct"><h3>${esc(A.tenGio || 'Giỏ hàng')}</h3>
      <ul>${cart.length ? cart.map((x, k) => { const p = byId[x.id]; return `<li><img src="${IMG(p.anh[0], 160, 160)}" alt=""><div><b style="font-size:.9rem">${esc(p.ten)}</b><small>${esc(x.v)}</small><b style="font-size:.88rem">${vnd(x.p)}</b></div>
        <div class="ka-qty"><button data-k="${k}" data-d="-1" aria-label="Bớt">−</button><span>${x.q}</span><button data-k="${k}" data-d="1" aria-label="Thêm">+</button></div></li>`; }).join('') : `<li style="display:block;text-align:center;color:var(--mut);padding:36px 0">Giỏ đang trống. Mời bạn chọn món ưng ý nhé.</li>`}</ul>
      ${A.temLy && cart.length ? `<details class="ka-tem-d"><summary>Xem trước tem dán ly (${nLy} ly)</summary><p>Mỗi ly có 1 tem ghi đúng món bạn chọn, quầy pha theo tem nên không nhầm ly.</p>${tems(cart, '')}</details>` : ''}
      ${cart.length && S.mien && !lay && !BAN ? `<div class="ka-ship">${sub >= S.mien ? '🎉 Đơn của bạn được miễn phí giao hàng' : `Mua thêm <b>${vnd(S.mien - sub)}</b> để được miễn phí giao`}<div class="ka-bar"><i style="width:${Math.min(100, sub / S.mien * 100)}%"></i></div></div>` : ''}
      <div class="sum"><div><span>Tạm tính</span><span>${vnd(sub)}</span></div>${BAN ? '' : `<div><span>Phí giao</span><span>${fee ? vnd(fee) : 'Miễn phí'}</span></div>`}<div class="t"><span>Tổng cộng</span><span>${vnd(sub + fee)}</span></div></div>
      <form class="ka-fm" novalidate>${BAN ? `<div class="ka-banbox">${ic('seat')}<span>Gọi món tại <b>Bàn ${esc(BAN)}</b>. Món mang ra tận bàn, không tính phí giao.</span></div>
        <label>Tên để gọi món<input name="ten" autocomplete="name" placeholder="Không bắt buộc, ví dụ: Minh"></label>`
        : `${D.kieu.length > 1 ? `<div class="ka-seg" role="group">${D.kieu.map((t, k) => `<button type="button" data-m="${k}" aria-pressed="${k === mode}">${esc(t)}</button>`).join('')}</div>` : ''}
        <label>Họ tên<input name="ten" autocomplete="name" placeholder="Tên người nhận" required></label>
        <label>Số điện thoại<input name="sdt" type="tel" autocomplete="tel" placeholder="09xx xxx xxx" required></label>
        ${lay ? (D.lay || '') : `<label>Địa chỉ nhận<input name="dc" autocomplete="street-address" placeholder="Số nhà, đường, phường" required></label>`}`}
        ${D.them || ''}
        ${Q ? `<div class="ka-paylbl">Thanh toán</div><div class="ka-seg" role="group" data-pay-g>${['Chuyển khoản QR', BAN ? 'Tiền mặt tại quầy' : lay ? 'Tiền mặt khi lấy' : 'Tiền mặt khi nhận'].map((t, k) => `<button type="button" data-pay="${k}" aria-pressed="${k === pay}">${k ? '' : ic('qr', 'width="16" height="16" style="vertical-align:-3px;margin-right:4px"')}${t}</button>`).join('')}</div>` : ''}
        <button class="ka-btn d" style="height:52px;margin-top:4px">${BAN ? 'Gửi món cho quầy' : 'Đặt hàng'} · ${vnd(sub + fee)}</button></form>
      <div class="ka-ok" role="status"></div><div class="ka-after"></div></div>`;
    A.gioReady?.(ct, BAN ? -1 : mode);
    ct.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('ka-sh-x') || b.hasAttribute('data-ka-dong')) return close();
      if (b.dataset.m) { mode = +b.dataset.m; return gio(); }
      if (b.dataset.pay) { pay = +b.dataset.pay; $$('[data-pay]', ct).forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
      if (b.dataset.copy) { navigator.clipboard?.writeText(b.dataset.copy).then(() => toast('Đã chép ' + b.dataset.copy), () => toast(b.dataset.copy)); return; }
      if (b.hasAttribute('data-ka-ck')) { const q = b.closest('.ka-qr'); q.outerHTML = `<div class="ka-paid"><i>✓</i><b>Đã ghi nhận chuyển khoản ${esc(b.dataset.tien)}</b><small>Quầy kiểm tra tiền vào rồi bắt đầu pha. Bạn không cần đưa ảnh chụp cho nhân viên. (Bản mẫu)</small></div>`; return; }
      if (b.dataset.k) { const x = cart[+b.dataset.k]; x.q += +b.dataset.d; if (x.q < 1) cart.splice(+b.dataset.k, 1); save('-gio', cart); count(); gio(); }
    };
    $('form', ct).onsubmit = e => {
      e.preventDefault();
      const f = e.target, ok = $('.ka-ok', ct);
      if (!cart.length) return toast('Giỏ đang trống');
      const miss = [...f.querySelectorAll('[required]')].find(i => !i.value.trim());
      if (miss) { miss.focus(); return toast('Mời bạn điền ' + miss.closest('label').firstChild.textContent.trim().toLowerCase()); }
      if (f.sdt && !/^0\d{9}$/.test(f.sdt.value.replace(/\D/g, ''))) { f.sdt.focus(); return toast('Số điện thoại gồm 10 số, bắt đầu bằng 0'); }
      const ma = (A.maDon || 'DH') + String(Date.now()).slice(-5);
      const n = cart.reduce((a, x) => a + x.q, 0), items = cart.map(x => ({ ...x })), tong = sub + fee;
      const nd = ma + (BAN ? ' BAN' + BAN : '');
      don.unshift({ ma, t: Date.now(), n, tong, ds: items, ...(BAN ? { ban: BAN } : {}) }); don = don.slice(0, 8); save('-don', don);
      cart = []; save('-gio', cart); count(); account();
      f.remove(); $$('.ka-ct ul, .ka-ship, .ka-tem-d, .ka-ct .sum', ct).forEach(x => x.remove());
      const ck = Q && pay === 0;
      ok.innerHTML = `<b>${BAN ? 'Quầy đã nhận món!' : 'Đặt hàng thành công!'}</b><br>Mã đơn <b>${ma}</b>${BAN ? ' · Bàn <b>' + esc(BAN) + '</b>' : ''} · ${n} ${A.temLy ? 'ly' : 'sản phẩm'} · ${vnd(tong)}.<br>${BAN ? 'Món sẽ mang ra tận bàn khi pha xong.' : esc(A.camOn || 'Cửa hàng sẽ gọi xác nhận trong ít phút.')} <small>(Bản mẫu, đơn chưa gửi đi đâu.)</small>`;
      $('.ka-after', ct).innerHTML = `${ck ? `<div class="ka-qr"><h4>Chuyển khoản ${vnd(tong)}</h4>
          <div class="ka-qr-b"><div class="ka-qr-i">${qr(nd)}<small>Mã minh họa</small></div>
          <dl><dt>Số tiền</dt><dd><b>${vnd(tong)}</b></dd><dt>Nội dung</dt><dd><b>${esc(nd)}</b> <button type="button" data-copy="${esc(nd)}">Chép</button></dd><dt>Ngân hàng</dt><dd>${esc(Q.nh)}</dd><dt>Số tài khoản</dt><dd>${esc(Q.stk)} <button type="button" data-copy="${esc(Q.stk.replace(/\s/g, ''))}">Chép</button></dd><dt>Chủ tài khoản</dt><dd>${esc(Q.chu)}</dd></dl></div>
          <p>Mở app ngân hàng và quét mã: số tiền và nội dung có sẵn, khỏi gõ tay, khỏi chuyển nhầm. Bản mẫu: mã chỉ minh họa, chưa quét được. Khi làm web thật, mã tạo theo tài khoản ngân hàng của tiệm.</p>
          <button type="button" class="ka-btn d" data-ka-ck data-tien="${vnd(tong)}" style="height:46px;width:100%">Tôi đã chuyển khoản</button></div>` : ''}
        ${A.temLy ? `<div class="ka-tem-w"><h4>Tem dán lên từng ly</h4>${tems(items, ma)}</div>` : ''}
        <button type="button" class="ka-btn d" data-ka-dong style="margin:4px 22px 22px;height:44px;width:calc(100% - 44px)">${BAN ? 'Gọi thêm món' : 'Tiếp tục mua sắm'}</button>`;
      $('h3', ct).textContent = 'Cảm ơn bạn!';
      ok.classList.add('on');
    };
    openSh(ct);
  }

  // ---------- tài khoản ----------
  function account() {
    const el = $('[data-ka="tk"]'); if (!el) return;
    const T = A.the || {};
    const da = don.reduce((a, d) => a + d.tong, 0);
    const diem = (T.diem || 0) + Math.floor(da / (T.moi || 10000));
    const moc = T.moc || 500, ly = (T.ly || 0) + don.reduce((a, d) => a + d.n, 0);
    el.innerHTML = `<div class="ka-h"><div><h2>${esc(el.dataset.tieu || 'Tài khoản của bạn')}</h2><p>${esc(el.dataset.phu || 'Tích điểm mỗi đơn, đổi quà khi đủ điểm.')}</p></div></div>
      <div class="ka-me"><div class="ka-club"><small>${esc(T.nho || 'Thẻ thành viên')}</small><h3>${ic('crown')}${esc(T.ten || 'Thành viên')}</h3>
        ${T.tem ? `<div style="display:flex;gap:7px;margin-top:14px;flex-wrap:wrap;position:relative;z-index:1">${Array.from({ length: T.tem }, (_, k) => `<i style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:.9rem;${k < ly % T.tem ? 'background:var(--ac2);color:var(--dark)' : 'border:1.5px dashed rgba(255,255,255,.4)'}">${k < ly % T.tem ? '✓' : k === T.tem - 1 ? '🎁' : ''}</i>`).join('')}</div><small style="margin-top:8px;position:relative;z-index:1">${esc(T.temGhi || '')} · Đã có ${ly % T.tem}/${T.tem}</small>` : ''}
        <div class="pt"><div><small>Điểm hiện có</small><br><b>${diem.toLocaleString('vi-VN')}</b></div><small style="text-align:right">${diem >= moc ? esc(T.dat || 'Đủ điểm đổi quà') : `Còn ${moc - diem} điểm<br>${esc(T.len || 'để đổi quà')}`}</small></div>
        <div class="ka-bar" style="position:relative;z-index:1"><i style="width:${Math.min(100, diem / moc * 100)}%"></i></div></div>
      <div><div class="ka-stats"><button data-ka-don>${ic('box')}<b>${don.length}</b><small>Đơn hàng</small></button><button data-dm-go="fav">${ic('heart')}<b>${fav.length}</b><small>Yêu thích</small></button><button data-ka-gio>${ic('bag')}<b>${cart.reduce((a, x) => a + x.q, 0)}</b><small>Trong giỏ</small></button></div>
        <div class="ka-ord"><h4>Đơn gần đây</h4>${don.length ? `<ul>${don.slice(0, 3).map((d, k) => `<li><div><b>${d.ma}</b><small>${new Date(d.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' })} · ${d.n} sản phẩm · ${vnd(d.tong)}</small></div><button data-ka-lai="${k}">${esc(A.nutLai || 'Mua lại')}</button></li>`).join('')}</ul>` : `<p>Chưa có đơn nào. Đơn bạn đặt thử trên trang mẫu sẽ hiện ở đây để mua lại 1 chạm.</p>`}</div></div></div>`;
  }

  // ---------- thanh tab dưới ----------
  function tabbar() {
    const T = A.tab || [['home', 'Trang chủ', 'top'], ['grid', 'Danh mục', 'dm'], ['bag', 'Giỏ', 'gio'], ['heart', 'Yêu thích', 'fav'], ['user', 'Tài khoản', 'tk']];
    const nav = document.createElement('nav'); nav.className = 'ka-tab'; nav.setAttribute('aria-label', 'Điều hướng nhanh');
    nav.innerHTML = T.map(([i, t, go]) => go === 'gio' ? `<button class="c" data-ka-gio aria-label="${t}">${ic(i)}<b data-n="0">0</b></button>` : `<button data-go="${go}" aria-current="${go === 'top'}">${ic(i)}${t}</button>`).join('');
    document.body.appendChild(nav);
    nav.onclick = e => {
      const b = e.target.closest('[data-go]'); if (!b) return;
      const g = b.dataset.go;
      if (g === 'top') scrollTo({ top: 0, behavior: 'smooth' });
      else if (g === 'fav') setDm('fav', true);
      else $(`[data-ka="${g}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) ?? document.getElementById(g)?.scrollIntoView({ behavior: 'smooth' });
      $$('[data-go]', nav).forEach(x => x.setAttribute('aria-current', x === b));
    };
  }

  // ---------- sự kiện chung ----------
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-ka-fav]');
    if (f) {
      e.preventDefault(); e.stopPropagation();
      const id = f.dataset.kaFav, on = !fav.includes(id);
      fav = on ? [...fav, id] : fav.filter(x => x !== id); save('-fav', fav);
      $$(`[data-ka-fav="${id}"]`).forEach(x => x.setAttribute('aria-pressed', on));
      toast(on ? 'Đã lưu vào Yêu thích' : 'Đã bỏ khỏi Yêu thích');
      if (st.dm === 'fav') renderGrid(); account(); return;
    }
    const d = e.target.closest('[data-dm]'); if (d) { setDm(st.dm === d.dataset.dm && d.dataset.dm !== 'all' ? 'all' : d.dataset.dm, !!d.closest('.ka-dm')); return; }
    const dg = e.target.closest('[data-dm-go]'); if (dg) { setDm(dg.dataset.dmGo, true); return; }
    const g = e.target.closest('[data-ka-gio]'); if (g) { e.preventDefault(); gio(); return; }
    const l = e.target.closest('[data-ka-lai]');
    if (l) { const o = don[+l.dataset.kaLai]; o.ds.forEach(x => byId[x.id] && them(x.id, x.v, x.q, x.p)); gio(); return; }
    if (e.target.closest('[data-ka-don]')) { $('.ka-ord')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const m = e.target.closest('[data-ka-mo]');
    if (m && !e.target.closest('.ka-sh')) { e.preventDefault(); mo(m.dataset.kaMo); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('.ka-p[data-ka-mo]')) mo(e.target.dataset.kaMo); });
  $$('input[data-ka-tim]').forEach(i => i.addEventListener('input', () => {
    st.tim = i.value.trim(); renderGrid();
    if (st.tim && i.dataset.cuon !== '1') { i.dataset.cuon = '1'; $('[data-ka="luoi"]')?.scrollIntoView({ behavior: 'smooth' }); }
    if (!st.tim) i.dataset.cuon = '';
  }));

  // ---------- dựng trang ----------
  $$('[data-ka="banner"]').forEach(banner);
  $$('[data-ka="dm"]').forEach(dm);
  $$('[data-ka="flash"]').forEach(flash);
  $$('[data-ka="hang"]').forEach(el => { el.classList.add('ka-row'); el.innerHTML = el.dataset.ids.split(',').map(id => byId[id.trim()] && card(byId[id.trim()])).join(''); });
  $$('[data-ka="luoi"]').forEach(grid);
  if (BAN) {
    const bar = document.createElement('div'); bar.className = 'ka-banbar';
    bar.innerHTML = `${ic('seat')}<span>Bạn đang gọi món tại <b>Bàn ${esc(BAN)}</b> · món mang ra tận bàn</span><a href="${offLink()}">Đặt giao, đến lấy</a>`;
    ($('.ka-hd') || document.body.firstElementChild).insertAdjacentElement('afterend', bar);
  }
  $$('[data-ka="taiban"]').forEach(el => {
    const ds = (el.dataset.ban || '05').split(',');
    el.innerHTML = `<div class="ka-tb"><div class="ka-tb-t"><small>NGỒI TẠI QUÁN</small><h2>${esc(el.dataset.tieu || 'Quét mã trên bàn, gọi món không cần chờ')}</h2>
      <p>${esc(el.dataset.phu || 'Mỗi bàn có 1 mã QR. Khách quét bằng camera điện thoại là mở đúng thực đơn của bàn đó, chọn món, gửi cho quầy và trả tiền bằng chuyển khoản QR hoặc tiền mặt.')}</p>
      <div class="ka-tb-b">${ds.map(n => `<a class="ka-btn ${n === BAN ? 'w' : 'd'}" href="${banLink(n)}">${ic('seat', 'width="18" height="18"')} ${n === BAN ? 'Đang ở' : 'Thử ngồi'} Bàn ${esc(n)}</a>`).join('')}</div></div>
      <div class="ka-tb-q">${qr('ban' + ds[0])}<b>Bàn ${esc(ds[0])}</b><small>Mã dán trên bàn (minh họa)</small></div></div>`;
  });
  account(); tabbar(); count();
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.ka-in').forEach(x => io.observe(x));
  } else $$('.ka-in').forEach(x => x.classList.add('on'));
  const q = new URLSearchParams(location.search).get('sp'); if (q) mo(q);
  window.KA = { mo, them, gio, toast, vnd, IMG, sp: byId, ic, dong: close, qr, ban: BAN };
})();
