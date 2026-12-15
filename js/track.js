/* Đếm lượt xem & lượt bấm (GoatCounter: vandq.goatcounter.com) */
(function () {
  // Không đếm khi xem thử trong trang quản trị, khung nhúng hoặc máy thử
  if (/\/admin\//.test(location.pathname) || window.top !== window || !/^https?:$/.test(location.protocol)) { window.goatcounter = { no_onload: true, no_events: true }; return; }
  const q = new URLSearchParams(location.search);
  const ref = q.get("ref") || q.get("utm_source");
  window.goatcounter = {
    path: p => location.host + location.pathname,          // tách web CV và web chính
    referrer: () => ref ? "link-rieng:" + ref : document.referrer
  };
  function ev(name) {
    const gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: name + " @ " + location.host + location.pathname, title: document.title, event: true });
  }
  window.trackEvent = ev;
  document.addEventListener("click", e => {
    const el = e.target.closest("a,button"); if (!el) return;
    const h = el.getAttribute("href") || "";
    if (el.dataset.track) return ev(el.dataset.track);
    if (/zalo\.me/.test(h)) return ev("Nhắn Zalo");
    if (/^tel:/.test(h)) return ev("Gọi điện");
    if (/^mailto:/.test(h)) return ev("Gửi email");
    if (el.matches("[data-pdf]")) return ev("Mở hộp tải CV");
    if (el.matches(".cvp-go")) { const s = (window.CVP && window.CVP.state) || {}; return ev("Tải CV PDF – mẫu " + (s.layout || "?")); }
    if (/tiktok\.com|facebook\.com/.test(h)) return ev("Mở mạng xã hội");
  }, true);
})();
