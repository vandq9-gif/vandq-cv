/* ====== THÔNG TIN CỦA ANH – sửa tại đây, cả web tự cập nhật ====== */
const PROFILE = {
  name: "Đinh Quý Văn",
  short: "Văn Đinh",
  title: "Quản lý sản xuất · Trợ lý Giám đốc · 9 năm kinh nghiệm",
  phone: "0777001183",
  zalo: "0777001183",
  email: "vandq9@gmail.com",
  area: "Hải Phòng",
  photo: "images/anh-trang-chu.jpg",
  photoCv: "images/avatar-cv.jpg",
  logo: "images/logo.png",
  heroPhotos: ["images/xuong-block.jpg", "images/new-journey.jpg"],
  pageBg: { cv: "images/xuong-block.jpg", run: "images/strava-6km.jpg" },
  covers: {
    "bai-hoc-quan-ly-nhan-su-9-nam": "images/posts/bai-hoc-quan-ly-nhan-su-9-nam.jpg",
    "chay-bo-co-phai-phi-thoi-gian": "images/posts/chay-bo-co-phai-phi-thoi-gian.jpg",
    "chinh-phuc-yen-tu-1-thang-tap-luyen": "images/posts/chinh-phuc-yen-tu-1-thang-tap-luyen.jpg",
    "cong-viec-ban-hay-sach-de-hay-kho-nang-hay-nhe-khong-phai-dieu-quan-trong-nhat": "images/posts/cong-viec-ban-hay-sach.jpg",
    "khoanh-khac-dau-tien-toi-chay-5km-khong-nghi-mot-cot-moc-nho-nhung-day-y-nghia": "images/posts/khoanh-khac-5km.jpg",
    "tuoi-30-moi-bat-dau-tich-luy-co-muon-khong": "images/posts/tuoi-30-moi-bat-dau-tich-luy-co-muon-khong.jpg"
},
  motto: "Chỉ cần có sự quyết tâm và kỷ luật, chắc chắn sẽ thành công."
};

/* Mạng xã hội – điền link là web tự hiện khung nhúng */
const SOCIAL = {
  facebookPage: "https://www.facebook.com/vandq96",
  tiktok: "https://www.tiktok.com/@vandq96",
  tiktokRun: "https://www.tiktok.com/@vanrunn",
  tiktokStats: { followers: "1.2K+", likes: "16.8K+", topViews: "130K+" },
  /* Bài FB / video TikTok nổi bật: dán link bài viết hoặc link video */
  featured: [
    "https://www.tiktok.com/@vandq96/video/7601400343624240402",  // Nghỉ việc sau 9 năm khó hơn tôi nghĩ
    "https://www.tiktok.com/@vandq96/video/7608578844013939986",  // Thất nghiệp có đáng sợ?
    "https://www.tiktok.com/@vandq96/video/7710803177699872007",  // P7: Chỉ vì một tờ giấy
    "https://www.tiktok.com/@vandq96/video/7707844987957923090",  // Tổ trưởng sản xuất
    "https://www.tiktok.com/@vandq96/video/7711712204197760308",  // P10: 30 tuổi được trọng dụng
    "https://www.tiktok.com/@vandq96/video/7706851282635590920"   // PR 10km 49:40
  ]
};

/* Menu, chữ trên đầu trang và chân trang – sửa trong /admin */
const SITE = {
  initials: "VĐ",
  brandSub: "Quản lý sản xuất · Kỷ luật · Học tập",
  navCta: "Kết nối",
  navCtaHref: "lien-he.html",
  nav: [
    { key: "home", href: "index.html", text: "Trang chủ" },
    { key: "cv", href: "ho-so.html", text: "Hồ sơ" },
    { key: "posts", href: "bai-viet.html", text: "Bài viết" },
    { key: "projects", href: "du-an.html", text: "Dự án" },
    { key: "video", href: "video.html", text: "Video" },
    { key: "run", href: "chay-bo.html", text: "Chạy bộ" },
    { key: "contact", href: "lien-he.html", text: "Liên hệ" }
  ],
  footPages: "Trang",
  footConnect: "Kết nối",
  tiktokLabel: "TikTok @vandq96",
  copyright: "Hải Phòng",
  openWork: {
    on: false,
    title: "Đang tìm kiếm cơ hội công việc mới",
    text: "9 năm sản xuất tại LG Display VH, kinh nghiệm Trợ lý Giám đốc về dự án, nhân sự, tài chính và 2 chứng chỉ kế toán năm 2026. Tôi sẵn sàng trao đổi với quý nhà tuyển dụng về các vị trí:",
    roles: ["Quản lý / Giám sát sản xuất", "Trợ lý Giám đốc · Quản lý dự án", "Kế toán tổng hợp / nội bộ", "Hành chính – nhân sự"]
  }
};
