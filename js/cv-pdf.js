/* CV bản in (A4) – chọn mẫu theo vị trí ứng tuyển. Dữ liệu: js/cv-print.js (CV_PRINT), thông tin chung: PROFILE */
(function () {
  if (typeof CV_PRINT === "undefined" || !document.getElementById("print-cv")) return;
  const C = CV_PRINT, P = typeof PROFILE !== "undefined" ? PROFILE : {};
  const root = document.body.dataset.root || "";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "cv_print_tpl";
  let cur = (() => { try { return localStorage.getItem(KEY); } catch (e) { return null; } })() || C.defaultId || (C.templates[0] || {}).code;
  let photo = C.showPhoto !== false;
  const tpl = id => C.templates.find(t => t.code === id) || C.templates[0];

  function sheet(t) {
    const cm = C.common || {};
    const phone = P.phone ? String(P.phone).replace(/^(\d{4})(\d{3})(\d+)$/, "$1 $2 $3") : "";
    const contact = [
      phone && ["☎", phone], P.email && ["✉", P.email], P.zalo && ["Z", "Zalo " + P.zalo], P.area && ["⌂", P.area], cm.website && ["⊕", cm.website]
    ].filter(Boolean);
    const side = `
      ${photo && (P.photoCv || P.photo) ? `<div class="cvp-photo"><img src="${root}${esc(P.photoCv || P.photo)}" alt=""></div>` : ""}
      <h4>Liên hệ</h4><ul class="cvp-contact">${contact.map(([i, v]) => `<li><span>${i}</span>${esc(v)}</li>`).join("")}</ul>
      <h4>Kỹ năng</h4><ul class="cvp-list">${(t.skills || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul>
      ${(cm.tools || []).length ? `<h4>Công cụ</h4><ul class="cvp-list">${cm.tools.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
      ${(cm.languages || []).length ? `<h4>Ngôn ngữ</h4><ul class="cvp-list">${cm.languages.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
      ${cm.interests ? `<h4>Sở thích</h4><p>${esc(cm.interests)}</p>` : ""}`;
    const main = `
      <header class="cvp-head"><h1>${esc(P.name || "")}</h1><div class="cvp-pos">${esc(t.position || t.name)}</div></header>
      ${t.summary ? `<section><h3>Mục tiêu &amp; tóm tắt</h3><p>${esc(t.summary)}</p></section>` : ""}
      ${(t.highlights || []).length ? `<div class="cvp-hl">${t.highlights.map(h => `<div><b>${esc(h.v)}</b><span>${esc(h.l)}</span></div>`).join("")}</div>` : ""}
      <section><h3>Kinh nghiệm làm việc</h3>${(t.experience || []).map(x => `
        <div class="cvp-job"><div class="cvp-job-h"><b>${esc(x.role)}</b><em>${esc(x.time)}</em></div><div class="cvp-org">${esc(x.org)}</div>
        <ul>${(x.bullets || []).map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}</section>
      ${(cm.education || []).length ? `<section><h3>Học vấn &amp; chứng chỉ</h3>${cm.education.map(e => `<div class="cvp-edu"><div class="cvp-job-h"><b>${esc(e.title)}</b><em>${esc(e.time)}</em></div><div class="cvp-org">${esc(e.org)}</div></div>`).join("")}</section>` : ""}
      ${(cm.awards || []).length ? `<section><h3>Thành tích</h3><ul class="cvp-awards">${cm.awards.map(a => `<li>${esc(a)}</li>`).join("")}</ul></section>` : ""}
      <footer class="cvp-foot">Hồ sơ đầy đủ, bài viết và các ứng dụng đã xây dựng: <b>${esc(cm.website || location.host)}</b></footer>`;
    return `<div class="cvp-sheet"><aside class="cvp-side">${side}</aside><main class="cvp-main">${main}</main></div>`;
  }
  const PAGE_H = 1122; // A4 ở 96dpi
  function fit(el) {
    el.classList.remove("tight", "tighter");
    const s = el.querySelector(".cvp-sheet");
    if (s.scrollHeight > PAGE_H + 2) el.classList.add("tight");
    if (s.scrollHeight > PAGE_H + 2) el.classList.add("tighter");
  }
  // bản dùng khi in
  const wrap = document.createElement("div");
  wrap.id = "cvp-print"; wrap.className = "cvp-root";
  document.body.appendChild(wrap); document.body.classList.add("has-cvp");
  function renderPrint() { wrap.innerHTML = sheet(tpl(cur)); fit(wrap); }
  renderPrint();
  window.addEventListener("load", () => fit(wrap));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fit(wrap));

  function open() {
    const m = document.createElement("div");
    m.className = "cvp-modal";
    m.innerHTML = `<div class="cvp-box">
      <div class="cvp-pick"><h3>Chọn mẫu CV để in</h3><p class="cvp-sub">Mỗi mẫu được sắp xếp lại nội dung theo vị trí ứng tuyển, gọn trong 1 trang A4.</p>
        <div class="cvp-opts">${C.templates.map(t => `<label class="cvp-opt"><input type="radio" name="cvp-t" value="${esc(t.code)}"${t.code === cur ? " checked" : ""}><span><b>${esc(t.name)}</b><small>${esc(t.note || "")}</small></span></label>`).join("")}</div>
        <label class="cvp-chk"><input type="checkbox" id="cvp-photo"${photo ? " checked" : ""}> Kèm ảnh chân dung</label>
        <div class="cvp-tip">Khi hộp thoại in hiện ra: chọn <b>Lưu dưới dạng PDF</b> (Save as PDF), khổ <b>A4</b>, và bỏ tick <b>Đầu trang và chân trang</b>.</div>
        <div class="cvp-act"><button type="button" class="cvp-btn" data-x>Đóng</button><button type="button" class="cvp-btn pri" data-p>🖨️ In / Lưu PDF</button></div>
      </div>
      <div class="cvp-prev"><div class="cvp-scale cvp-root"></div></div></div>`;
    document.body.appendChild(m);
    document.documentElement.style.overflow = "hidden";
    const prev = m.querySelector(".cvp-scale");
    const draw = () => { prev.innerHTML = sheet(tpl(cur)); fit(prev); const w = m.querySelector(".cvp-prev").clientWidth - 24; prev.style.setProperty("--s", Math.min(1, w / 794)); };
    draw(); setTimeout(draw, 300);
    const close = () => { m.remove(); document.documentElement.style.overflow = ""; };
    m.addEventListener("change", e => {
      if (e.target.name === "cvp-t") { cur = e.target.value; try { localStorage.setItem(KEY, cur); } catch (x) {} }
      if (e.target.id === "cvp-photo") photo = e.target.checked;
      draw(); renderPrint();
    });
    m.querySelector("[data-x]").onclick = close;
    m.addEventListener("click", e => { if (e.target === m) close(); });
    m.querySelector("[data-p]").onclick = () => { renderPrint(); close(); setTimeout(() => window.print(), 80); };
    addEventListener("resize", draw, { once: true });
  }
  window.CVPDF = { open };
})();
