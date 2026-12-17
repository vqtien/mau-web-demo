// Nút mở form báo giá của MITSOFT dạng khung nổi: <a href="…" data-quote="web" data-mau="tiem-banh">.
// Trên mitsoft.com.vn/mau-web: khung nổi tải /bao-gia?nhung=1 (form của web công ty, lưu vào /admin › Liên hệ).
// Nơi khác (bản xem thử ở github.io, máy tính): mở trang báo giá ở tab mới, vì web công ty chỉ cho nhúng trong chính nó.
(() => {
  if (window.__baoGia) return;
  window.__baoGia = true;
  const local = location.pathname.startsWith('/mau-web/');
  const base = local ? '/bao-gia' : 'https://mitsoft.com.vn/bao-gia';
  let dlg, frame;
  const css = `.bg-dlg{margin:auto;width:calc(100% - 24px);max-width:576px;max-height:calc(100dvh - 24px);padding:0;border:0;border-radius:18px;background:#fff;overflow:visible;box-shadow:0 30px 80px rgba(0,0,0,.35)}
.bg-dlg::backdrop{background:rgba(18,35,26,.55)}
.bg-dlg iframe{display:block;width:100%;height:520px;max-height:calc(100dvh - 24px);border:0;border-radius:18px}
.bg-dlg>button{position:absolute;top:-12px;right:-12px;z-index:2;width:36px;height:36px;border:0;border-radius:50%;background:#12231a;color:#fff;font:22px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.bg-dlg>button:hover{background:#1d6b0c}
html.bg-lock{overflow:hidden}`;
  const build = () => {
    const st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    dlg = document.createElement('dialog');
    dlg.className = 'bg-dlg';
    dlg.setAttribute('aria-label', 'Form báo giá');
    dlg.innerHTML = '<button type="button" aria-label="Đóng">×</button><iframe title="Form báo giá"></iframe>';
    frame = dlg.querySelector('iframe');
    dlg.querySelector('button').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => document.documentElement.classList.remove('bg-lock'));
    document.body.appendChild(dlg);
    addEventListener('message', e => {
      if (e.origin !== location.origin || !e.data || !e.data.baoGia) return;
      if (e.data.height) frame.style.height = e.data.height + 'px';
    });
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-quote]');
    if (!t || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const p = new URLSearchParams({ loai: t.dataset.quote || 'web', tu: location.pathname });
    if (t.dataset.mau) p.set('mau', t.dataset.mau);
    if (!local || typeof HTMLDialogElement !== 'function') { window.open(base + '?' + p, '_blank', 'noopener'); return; }
    p.set('nhung', '1');
    if (!dlg) build();
    const src = base + '?' + p;
    if (frame.getAttribute('src') !== src) { frame.style.height = '520px'; frame.src = src; }
    dlg.showModal();
    document.documentElement.classList.add('bg-lock');
  });
})();
