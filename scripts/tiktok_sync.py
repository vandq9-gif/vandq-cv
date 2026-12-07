#!/usr/bin/env python3
"""Tự động lấy tiêu đề, lượt xem, lượt thích của các video TikTok trong js/content.js (VIDEOS)
và số người theo dõi của các kênh, ghi ra js/tiktok-data.js. Chạy bằng GitHub Actions."""
import json, re, os, time, urllib.request, urllib.parse, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
OUT = os.path.join(ROOT, "js", "tiktok-data.js")

def get(url, binary=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8", "Referer": "https://www.tiktok.com/"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = r.read()
    return data if binary else data.decode("utf-8", "replace")

def rehydration(html):
    m = re.search(r'<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>', html, re.S)
    return json.loads(m.group(1))["__DEFAULT_SCOPE__"] if m else {}

def load_old():
    try:
        s = open(OUT, encoding="utf-8").read()
        return json.loads(s.split("=", 1)[1].strip().rstrip(";"))
    except Exception:
        return {"videos": {}, "channels": {}}

def main():
    src = open(os.path.join(ROOT, "js", "content.js"), encoding="utf-8").read()
    vsec = src[src.index("VIDEOS"):src.index("RUN_STATS")] if "RUN_STATS" in src else src
    ids = list(dict.fromkeys(re.findall(r'"?id"?\s*:\s*"(\d{15,})"', vsec)))
    prof = open(os.path.join(ROOT, "js", "profile.js"), encoding="utf-8").read()
    handles = list(dict.fromkeys(re.findall(r'tiktok(?:Run)?"?\s*:\s*"https://www\.tiktok\.com/@([\w.]+)', prof)))
    old = load_old()
    new = {"videos": {}, "channels": {}}
    for vid in ids:
        o = dict(old.get("videos", {}).get(vid, {}))
        try:
            oe = json.loads(get("https://www.tiktok.com/oembed?url=" + urllib.parse.quote(f"https://www.tiktok.com/@x/video/{vid}")))
            o["author"] = oe.get("author_unique_id") or o.get("author")
            o["title"] = (oe.get("title") or o.get("title") or "").strip()
            thumb = oe.get("thumbnail_url")
            img = os.path.join(ROOT, "images", "videos", f"{vid}.jpg")
            if thumb and not os.path.exists(img):
                try:
                    open(img, "wb").write(get(thumb, binary=True)); print("cover", vid)
                except Exception as e:
                    print("cover fail", vid, e)
        except Exception as e:
            print("oembed fail", vid, e)
        try:
            d = rehydration(get(f"https://www.tiktok.com/@{o.get('author') or 'tiktok'}/video/{vid}"))
            it = d["webapp.video-detail"]["itemInfo"]["itemStruct"]
            st = it.get("statsV2") or it.get("stats") or {}
            o["views"] = int(st.get("playCount", 0)); o["likes"] = int(st.get("diggCount", 0)); o["comments"] = int(st.get("commentCount", 0))
            o["date"] = datetime.datetime.utcfromtimestamp(int(it.get("createTime", 0))).strftime("%Y-%m-%d")
            if it.get("desc"): o["title"] = it["desc"].strip()
            au = (it.get("author") or {}).get("uniqueId") if isinstance(it.get("author"), dict) else it.get("author")
            if au: o["author"] = au
            print("ok", vid, o.get("views"))
        except Exception as e:
            print("stats fail", vid, repr(e)[:120])
        if o: new["videos"][vid] = o
        time.sleep(2)
    for h in handles:
        c = dict(old.get("channels", {}).get(h, {}))
        try:
            d = rehydration(get(f"https://www.tiktok.com/@{h}"))
            st = d["webapp.user-detail"]["userInfo"].get("statsV2") or d["webapp.user-detail"]["userInfo"]["stats"]
            c.update(followers=int(st.get("followerCount", 0)), likes=int(st.get("heartCount", 0)), videos=int(st.get("videoCount", 0)))
            print("channel", h, c)
        except Exception as e:
            print("channel fail", h, repr(e)[:120])
        if c: new["channels"][h] = c
        time.sleep(2)
    if new["videos"] == old.get("videos") and new["channels"] == old.get("channels"):
        print("không có thay đổi"); return
    new["updated"] = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%MZ")
    open(OUT, "w", encoding="utf-8").write("/* Tự động cập nhật từ TikTok (GitHub Actions) – không sửa tay */\nconst TIKTOK_LIVE = " + json.dumps(new, ensure_ascii=False, indent=1) + ";\n")
    print("đã ghi", OUT)

if __name__ == "__main__":
    main()
