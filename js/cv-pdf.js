/* CV bản in (A4): chọn VỊ TRÍ ỨNG TUYỂN (nội dung) + MẪU THIẾT KẾ (bố cục) + MÀU NHẤN.
   Dữ liệu: js/cv-print.js (CV_PRINT), thông tin chung: PROFILE */
(function () {
  if (typeof CV_PRINT === "undefined" || !document.getElementById("print-cv")) return;
  const C = CV_PRINT, P = typeof PROFILE !== "undefined" ? PROFILE : {};
  const root = document.body.dataset.root || "";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DESIGNS = [
    { id: "modern", name: "Hiện đại", note: "Cột trái màu nhạt, ảnh + liên hệ + kỹ năng" },
    { id: "banner", name: "Thanh lịch", note: "Dải màu đầu trang, ảnh tròn, cột phải" },
    { id: "dark", name: "Nổi bật", note: "Cột trái nền tối, kinh nghiệm dạng dòng thời gian" },
    { id: "classic", name: "Cổ điển", note: "Một cột, chữ có chân, trang trọng – hợp hồ sơ giấy" },
    { id: "minimal", name: "Tối giản", note: "Một cột, nhãn mục bên trái, nhiều khoảng trắng" }
  ];
  const COLORS = [["#0f766e", "Xanh ngọc"], ["#1e3a8a", "Xanh navy"], ["#9f1239", "Đỏ đô"], ["#334155", "Xám than"], ["#b45309", "Nâu đồng"]];
  const ls = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const S = {
    pos: ls("cv_print_tpl") || C.defaultId || (C.templates[0] || {}).code,
    design: ls("cv_print_design") || C.defaultDesign || "modern",
    color: ls("cv_print_color") || C.accent || COLORS[0][0],
    photo: C.showPhoto !== false
  };
  const tpl = id => C.templates.find(t => t.code === id) || C.templates[0];

  /* ---------- các khối nội dung ---------- */
  function parts(t) {
    const cm = C.common || {};
    const phone = P.phone ? String(P.phone).replace(/^(\d{4})(\d{3})(\d+)$/, "$1 $2 $3") : "";
    const contact = [phone && ["☎", phone], P.email && ["✉", P.email], P.zalo && ["Z", "Zalo " + P.zalo], P.area && ["⌂", P.area], cm.website && ["⊕", cm.website]].filter(Boolean);
    const img = S.photo && (P.photoCv || P.photo) ? `<div class="cvp-photo"><img src="${root}${esc(P.photoCv || P.photo)}" alt=""></div>` : "";
    const list = a => `<ul class="cvp-list">${(a || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul>`;
    const sec = (title, body, cls = "") => body ? `<section class="${cls}"><h3>${title}</h3><div class="cvp-sb">${body}</div></section>` : "";
    return {
      name: esc(P.name || ""), pos: esc(t.position || t.name), img,
      contactList: `<ul class="cvp-contact">${contact.map(([i, v]) => `<li><span>${i}</span>${esc(v)}</li>`).join("")}</ul>`,
      contactLine: `<div class="cvp-cline">${contact.map(([, v]) => `<span>${esc(v)}</span>`).join("")}</div>`,
      summary: t.summary ? `<p>${esc(t.summary)}</p>` : "",
      hl: (t.highlights || []).length ? `<div class="cvp-hl">${t.highlights.map(h => `<div><b>${esc(h.v)}</b><span>${esc(h.l)}</span></div>`).join("")}</div>` : "",
      exp: (t.experience || []).map(x => `<div class="cvp-job"><div class="cvp-job-h"><b>${esc(x.role)}</b><em>${esc(x.time)}</em></div><div class="cvp-org">${esc(x.org)}</div><ul>${(x.bullets || []).map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join(""),
      edu: (cm.education || []).map(e => `<div class="cvp-edu"><div class="cvp-job-h"><b>${esc(e.title)}</b><em>${esc(e.time)}</em></div><div class="cvp-org">${esc(e.org)}</div></div>`).join(""),
      awards: (cm.awards || []).length ? `<ul class="cvp-awards">${cm.awards.map(a => `<li>${esc(a)}</li>`).join("")}</ul>` : "",
      skills: (t.skills || []).length ? list(t.skills) : "",
      skillsInline: (t.skills || []).length ? `<div class="cvp-tags">${t.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>` : "",
      tools: (cm.tools || []).length ? list(cm.tools) : "", toolsText: esc((cm.tools || []).join(" · ")),
      langs: (cm.languages || []).length ? list(cm.languages) : "", langsText: esc((cm.languages || []).join(" · ")),
      interests: cm.interests ? `<p>${esc(cm.interests)}</p>` : "",
      foot: `<footer class="cvp-foot">Hồ sơ đầy đủ, bài viết và các ứng dụng đã xây dựng: <b>${esc(cm.website || location.host)}</b></footer>`,
      sec
    };
  }
  function sheet(t) {
    const p = parts(t), sec = p.sec, d = S.design;
    const sideStd = `${sec("Liên hệ", p.contactList)}${sec("Kỹ năng", p.skills)}${sec("Công cụ", p.tools)}${sec("Ngôn ngữ", p.langs)}${sec("Sở thích", p.interests)}`;
    const mainStd = `${sec("Mục tiêu &amp; tóm tắt", p.summary)}${p.hl}${sec("Kinh nghiệm làm việc", p.exp)}${sec("Học vấn &amp; chứng chỉ", p.edu)}${sec("Thành tích", p.awards)}`;
    let body;
    if (d === "banner") {
      body = `<header class="cvp-band"><div><h1>${p.name}</h1><div class="cvp-pos">${p.pos}</div>${p.contactLine}</div>${p.img}</header>
        <div class="cvp-cols"><main class="cvp-main">${mainStd}${p.foot}</main><aside class="cvp-side">${sec("Kỹ năng", p.skills)}${sec("Công cụ", p.tools)}${sec("Ngôn ngữ", p.langs)}${sec("Sở thích", p.interests)}</aside></div>`;
    } else if (d === "classic" || d === "minimal") {
      const head = d === "classic"
        ? `<header class="cvp-chead">${p.img}<h1>${p.name}</h1><div class="cvp-pos">${p.pos}</div>${p.contactLine}</header>`
        : `<header class="cvp-mhead">${p.img}<div><h1>${p.name}</h1><div class="cvp-pos">${p.pos}</div>${p.contactLine}</div></header>`;
      const extra = [p.toolsText && `<p><b>Công cụ:</b> ${p.toolsText}</p>`, p.langsText && `<p><b>Ngôn ngữ:</b> ${p.langsText}</p>`, p.interests && `<p><b>Sở thích:</b> ${esc((C.common || {}).interests)}</p>`].filter(Boolean).join("");
      body = `<main class="cvp-one">${head}${sec("Mục tiêu nghề nghiệp", p.summary)}${d === "minimal" ? p.hl : ""}${sec("Kinh nghiệm làm việc", p.exp)}${sec("Học vấn &amp; chứng chỉ", p.edu)}${sec("Kỹ năng", p.skillsInline)}${sec("Thành tích", p.awards)}${sec("Thông tin thêm", extra)}${p.foot}</main>`;
    } else {
      body = `<aside class="cvp-side">${p.img}${d === "dark" ? `<div class="cvp-sname"><h1>${p.name}</h1><div class="cvp-pos">${p.pos}</div></div>` : ""}${sideStd}</aside>
        <main class="cvp-main">${d === "dark" ? "" : `<header class="cvp-head"><h1>${p.name}</h1><div class="cvp-pos">${p.pos}</div></header>`}${mainStd}${p.foot}</main>`;
    }
    return `<div class="cvp-sheet d-${d}" style="--cv-acc:${esc(S.color)}">${body}</div>`;
  }
  const PAGE_H = 1122; // A4 ở 96dpi
  function fit(el) {
    // co nhỏ vừa đủ để nằm gọn 1 trang A4 (giữ nguyên khổ giấy)
    const s = el.querySelector(".cvp-sheet"); if (!s) return;
    let z = 1;
    const apply = () => { s.style.zoom = z; s.style.width = (794 / z) + "px"; s.style.minHeight = (PAGE_H / z) + "px"; };
    apply();
    while (s.scrollHeight * z > PAGE_H + 1 && z > 0.8) { z = Math.round((z - 0.02) * 100) / 100; apply(); }
  }
  const wrap = document.createElement("div");
  wrap.id = "cvp-print"; wrap.className = "cvp-root";
  document.body.appendChild(wrap); document.body.classList.add("has-cvp");
  function renderPrint() { wrap.innerHTML = sheet(tpl(S.pos)); fit(wrap); }
  renderPrint();
  window.addEventListener("load", () => fit(wrap));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fit(wrap));

  function open() {
    const m = document.createElement("div");
    m.className = "cvp-modal";
    m.innerHTML = `<div class="cvp-box"><div class="cvp-pick">
        <div class="cvp-step"><span>1</span>Vị trí ứng tuyển</div>
        <div class="cvp-opts">${C.templates.map(t => `<label class="cvp-opt"><input type="radio" name="cvp-t" value="${esc(t.code)}"${t.code === S.pos ? " checked" : ""}><span><b>${esc(t.name)}</b><small>${esc(t.note || "")}</small></span></label>`).join("")}</div>
        <div class="cvp-step"><span>2</span>Mẫu thiết kế</div>
        <div class="cvp-designs">${DESIGNS.map(x => `<label class="cvp-des"><input type="radio" name="cvp-d" value="${x.id}"${x.id === S.design ? " checked" : ""}><i class="mini mini-${x.id}"><s></s><s></s><s></s></i><b>${x.name}</b><small>${x.note}</small></label>`).join("")}</div>
        <div class="cvp-step"><span>3</span>Màu nhấn</div>
        <div class="cvp-colors">${COLORS.map(([c, n]) => `<label title="${n}"><input type="radio" name="cvp-c" value="${c}"${c === S.color ? " checked" : ""}><i style="background:${c}"></i></label>`).join("")}</div>
        <label class="cvp-chk"><input type="checkbox" id="cvp-photo"${S.photo ? " checked" : ""}> Kèm ảnh chân dung</label>
        <div class="cvp-tip">Khi hộp thoại in hiện ra: chọn <b>Lưu dưới dạng PDF</b>, khổ <b>A4</b>, bỏ tick <b>Đầu trang và chân trang</b>.</div>
        <div class="cvp-act"><button type="button" class="cvp-btn" data-x>Đóng</button><button type="button" class="cvp-btn pri" data-p>🖨️ In / Lưu PDF</button></div>
      </div><div class="cvp-prev"><div class="cvp-scale cvp-root"></div></div></div>`;
    document.body.appendChild(m);
    document.documentElement.style.overflow = "hidden";
    const prev = m.querySelector(".cvp-scale"), pv = m.querySelector(".cvp-prev");
    const draw = () => { prev.innerHTML = sheet(tpl(S.pos)); fit(prev); const sc = Math.min(1, (pv.clientWidth - 24) / 794); prev.style.setProperty("--s", sc); prev.style.height = (1122 * sc) + "px"; };
    draw(); setTimeout(draw, 300);
    const close = () => { m.remove(); document.documentElement.style.overflow = ""; removeEventListener("resize", draw); };
    addEventListener("resize", draw);
    m.addEventListener("change", e => {
      const n = e.target.name;
      if (n === "cvp-t") { S.pos = e.target.value; save("cv_print_tpl", S.pos); }
      if (n === "cvp-d") { S.design = e.target.value; save("cv_print_design", S.design); }
      if (n === "cvp-c") { S.color = e.target.value; save("cv_print_color", S.color); }
      if (e.target.id === "cvp-photo") S.photo = e.target.checked;
      draw(); renderPrint();
    });
    m.querySelector("[data-x]").onclick = close;
    m.addEventListener("click", e => { if (e.target === m) close(); });
    m.querySelector("[data-p]").onclick = () => { renderPrint(); close(); setTimeout(() => window.print(), 80); };
  }
  window.CVPDF = { open };
})();
