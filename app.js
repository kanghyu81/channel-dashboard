/* 채널 통합 대시보드 — history.json을 읽어 화면을 그립니다. */
var CSS = [
  "*{box-sizing:border-box}",
  "body{margin:0;background:#f5f6f8;color:#14171d;font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','맑은 고딕',sans-serif;font-size:15px;line-height:1.55}",
  ".wrap{max-width:840px;margin:0 auto;padding:16px 14px 40px}",
  ".eyebrow{font-size:11px;letter-spacing:.18em;color:#5b6472;font-weight:700}",
  "h1{font-size:23px;margin:6px 0 4px}",
  ".sub{margin:0;font-size:13px;color:#5b6472}",
  ".stamp{margin-top:8px;font-size:12px;color:#5b6472;background:#fff;border:1px solid #e3e7ef;border-radius:10px;padding:8px 10px}",
  ".stamp b{color:#14171d}",
  ".grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}",
  ".sc{background:#fff;border:1px solid #e3e7ef;border-radius:14px;padding:10px 12px}",
  ".sc .nm{font-size:11px;font-weight:700;color:#5b6472}",
  ".sc .bg{font-size:20px;font-weight:800;margin-top:2px}",
  ".sc .bg span{font-size:11px;font-weight:700;color:#5b6472;margin-left:2px}",
  ".sc .mt{font-size:11px;color:#5b6472}",
  ".yt{border-top:3px solid #c4302b}.th{border-top:3px solid #111318}.ts{border-top:3px solid #e8571f}.ig{border-top:3px solid #c13584}",
  ".tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px}",

  ".tab{border:1px solid #e3e7ef;background:#fff;color:#5b6472;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;font-family:inherit;white-space:nowrap}",
  ".tab[aria-selected=true]{background:#14171d;color:#fff;border-color:#14171d}",
  ".pn{display:none}.pn.on{display:block}",
  ".card{background:#fff;border:1px solid #e3e7ef;border-radius:16px;padding:14px;margin-bottom:12px}",
  ".card h2{font-size:15px;margin:0 0 10px}",
  ".card h3{font-size:14px;margin:14px 0 6px}",
  ".stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 10px}",
  ".st{border:1px solid #e3e7ef;border-radius:12px;padding:8px 10px}",
  ".st .k{font-size:11px;color:#5b6472;font-weight:700}",
  ".st .v{font-size:18px;font-weight:800}",
  ".st .v small{font-size:11px;color:#5b6472;font-weight:700;margin-left:2px}",
  ".st .d{font-size:11px;color:#5b6472}",
  ".ch{display:inline-block;font-size:11px;font-weight:700;border-radius:999px;padding:1px 7px;margin-right:4px}",
  ".ch.up{background:#e7f6ee;color:#0b6b45}.ch.dn{background:#fdeaea;color:#a3261f}.ch.fl{background:#eef0f4;color:#5b6472}",
  ".tag{display:inline-block;font-size:11px;font-weight:700;border-radius:6px;padding:1px 6px;background:#f1f3f7;color:#4a5261;margin:0 4px 4px 0}",
  ".fine{font-size:12px;color:#5b6472;margin:6px 0}",
  ".lead{font-size:13.5px;margin:6px 0}",

  "ul.ls{list-style:none;margin:0;padding:0}",
  "ul.ls li{border-bottom:1px solid #e3e7ef;padding:7px 0;display:flex;justify-content:space-between;gap:10px;font-size:13px}",
  "ul.ls li:last-child{border-bottom:0}",
  "ul.ls .r{font-weight:800;white-space:nowrap}",
  "ul.ls .t{color:#5b6472;font-size:12px}",
  "ul.tl{list-style:none;margin:0;padding:0}",
  "ul.tl li{display:flex;gap:10px;padding:7px 0;border-bottom:1px dashed #e3e7ef;font-size:13px}",
  "ul.tl li:last-child{border-bottom:0}",
  "ul.tl .tm{flex:0 0 56px;font-weight:800;font-size:12px;color:#5b6472}",
  "table.tw{width:100%;border-collapse:collapse;font-size:12px}",
  "table.tw th,table.tw td{border-bottom:1px solid #e3e7ef;padding:5px 4px;text-align:right;white-space:nowrap}",
  "table.tw th{color:#5b6472;font-weight:700}",
  "table.tw th:first-child,table.tw td:first-child{text-align:left}",
  "a{color:#1257c8}",
  ".foot{margin-top:18px;font-size:12px;color:#5b6472;border-top:1px solid #e3e7ef;padding-top:10px}",
  ".foot a{margin-right:8px}",
  ".err{background:#fdeaea;border:1px solid #f3c7c4;color:#8c231d;border-radius:12px;padding:12px;font-size:13px;display:block}"
  ].join("\n");

var TABS = [["overview","전체 요약"],["youtube","유튜브"],["threads","스레드"],["tistory","티스토리"],["instagram","인스타"]];

var LONG = {krakatoa:"Krakatoa 1883",voyager:"Voyager Golden Record",knut:"Knut 팔라베어",hachiko:"하치코",wojtek:"보이텍",wildlife:"세계의 야생동물",cuteAnimals:"귀여운 동물들"};
var EX = {DgYmBtBv_9w:"수달",DgXhS4-vlYR:"부엉이",DgWnOCAPIfv:"제작 사자",DgWBU_DvShR:"펭귄",DgU8jnkP8ti:"농장 동물",DgUCJ5BPsBx:"독수리",DgTf4UTv4K9:"하마",DgSXwHkPl5g:"아시아사자",DgRZmv0v6cs:"판다"};

function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined && txt !== null) e.textContent = txt;
    return e;
}
function link(parent, href, txt) {
    var a = el("a", null, txt);
    a.href = href; a.target = "_blank"; a.rel = "noopener";
    parent.appendChild(a);
    return a;
}
function num(v) {
    if (v === null || v === undefined) return "-";
    if (typeof v === "string") return v;
    return Number(v).toLocaleString("ko-KR");
}
function atLabel(iso) {
    if (!iso) return "-";
    return iso.slice(5, 16).replace("T", " ");
}
function deltaChip(cur, prev, unit) {
    var s = el("span", "ch fl");
    var bad = (typeof cur !== "number") || (typeof prev !== "number");
    if (bad) { s.textContent = "기준"; return s; }
    var d = cur - prev;
    if (!d) { s.textContent = "변동 없음"; return s; }
    s.className = "ch " + (Math.sign(d) === 1 ? "up" : "dn");
    s.textContent = (Math.sign(d) === 1 ? "▲ +" : "▼ ") + num(Math.abs(d)) + (unit || "");
    return s;
}

function statCard(parent, key, val, unit, sub) {
    var box = el("div", "st");
    box.appendChild(el("div", "k", key));
    var v = el("div", "v", num(val));
    var u = el("small", null, unit || "");
    v.appendChild(u);
    box.appendChild(v);
    var d = el("div", "d");
    if (sub) { if (typeof sub === "string") d.textContent = sub; else d.appendChild(sub); }
    box.appendChild(d);
    parent.appendChild(box);
    return box;
}
function list(parent, rows) {
    var ul = el("ul", "ls");
    rows.forEach(function (r) {
          var li = el("li");
          var left = el("span");
          if (typeof r[0] === "string") left.textContent = r[0]; else left.appendChild(r[0]);
          left.appendChild(el("div", "t", r[2] || ""));
          li.appendChild(left);
          li.appendChild(el("span", "r", r[1]));
          ul.appendChild(li);
    });
    parent.appendChild(ul);
}
function likes(i) {
    var sum = 0, r = i.reels || {};
    for (var k in r) { sum += (r[k].likes || 0); }
    return sum;
}
function render(d) {
    var S = d.snapshots || [];
    if (!S.length) throw new Error("snapshot 없음");
    var L = S[S.length - 1];
    var P = S.length === 1 ? null : S[S.length - 2];
    var py = (P && P.youtube) || {}, pt = (P && P.threads) || {}, ps = (P && P.tistory) || {}, pi = (P && P.instagram) || {};
    var y = L.youtube || {}, t = L.threads || {}, s = L.tistory || {}, i = L.instagram || {};
    var app = document.getElementById("app");
    app.textContent = "";
    var wrap = el("div", "wrap");
    app.appendChild(wrap);

    var hd = el("header");
    hd.appendChild(el("span", "eyebrow", "CHANNEL OPS"));
    hd.appendChild(el("h1", null, "채널 통합 대시보드"));
    hd.appendChild(el("p", "sub", "유튜브 @TinyWow-m6x · 스레드 @chalddop · 티스토리 달구랩 · 인스타 @tinywow81"));
    var stamp = el("div", "stamp");
    stamp.appendChild(document.createTextNode("기준 시각 "));
    stamp.appendChild(el("b", null, atLabel(L.at) + " KST"));
    stamp.appendChild(document.createTextNode(" · 직전 " + (P ? atLabel(P.at) : "-") + " · 스냅샷 " + S.length + "개"));
    hd.appendChild(stamp);
    wrap.appendChild(hd);

    var grid = el("div", "grid");
    var cards = [
          ["yt", "유튜브", y.subscribers, "구독자", "영상 " + num(y.videos) + "개 · 총 " + num(y.totalViews) + "회"],
          ["th", "스레드", t.followers, "팔로워", "30일 " + num(t.views30d) + "회"],
          ["ts", "티스토리", s.publicPosts, "공개 글", "임시저장 " + num(s.drafts) + " · 오늘 조회 " + num(s.visitsToday)],
          ["ig", "인스타", i.posts, "릴스", "팔로워 " + num(i.followers) + " · 좋아요 " + num(likes(i))]
        ];
    cards.forEach(function (c) {
          var box = el("div", "sc " + c[0]);
          box.appendChild(el("div", "nm", c[1]));
          var big = el("div", "bg", num(c[2]));
          big.appendChild(el("span", null, c[3]));
          box.appendChild(big);
          box.appendChild(el("div", "mt", c[4]));
          grid.appendChild(box);
    });
    wrap.appendChild(grid);

    var bar = el("div", "tabs");
    var panels = {};
    TABS.forEach(function (x, idx) {
          var b = el("button", "tab", x[1]);
          b.setAttribute("aria-selected", idx ? "false" : "true");
          b.onclick = function () { show(x[0]); };
          b.setAttribute("data-p", x[0]);
          bar.appendChild(b);
          var p = el("section", "pn" + (idx ? "" : " on"));
          p.id = "panel-" + x[0];
          panels[x[0]] = p;
    });
    wrap.appendChild(bar);
    Object.keys(panels).forEach(function (k) { wrap.appendChild(panels[k]); });

    panels.overview.appendChild(overview(S, L, P, py, pt, ps, pi));
    panels.youtube.appendChild(youtube(y, py));
    panels.threads.appendChild(threads(t, pt));
    panels.tistory.appendChild(tistory(s, ps));
    panels.instagram.appendChild(insta(i, pi));

    var ft = el("div", "foot");
    ft.appendChild(document.createTextNode("수집 " + atLabel(L.at) + " KST · 각 플랫폼 화면 표시값 기준 · 이 페이지는 history.json을 읽어 그립니다."));
    ft.appendChild(document.createElement("br"));
    link(ft, "https://www.youtube.com/@TinyWow-m6x", "youtube.com/@TinyWow-m6x");
    link(ft, "https://www.threads.com/@chalddop", "threads.com/@chalddop");
    link(ft, "https://dalgulab.tistory.com", "dalgulab.tistory.com");
    link(ft, "https://www.instagram.com/tinywow81/", "instagram.com/tinywow81");
    wrap.appendChild(ft);

    var h = (location.hash || "").replace("#", "");
    if (h && panels[h]) show(h);
}
function overview(S, L, P, py, pt, ps, pi) {
    var y = L.youtube || {}, t = L.threads || {}, s = L.tistory || {}, i = L.instagram || {};
    var card = el("div", "card");
    card.appendChild(el("h2", null, "한눈에 보는 4채널"));

    card.appendChild(el("h3", null, "유튜브 " + num(y.subscribers) + "명 · 영상 " + num(y.videos) + "개 · 총 " + num(y.totalViews) + "회"));
    var l1 = el("p", "lead");
    l1.appendChild(deltaChip(y.subscribers, py.subscribers, "명"));
    l1.appendChild(document.createTextNode(" 구독자 · "));
    l1.appendChild(deltaChip(y.totalViews, py.totalViews, "회"));
    l1.appendChild(document.createTextNode(" 총 조회수"));
    card.appendChild(l1);
    if (y.note) card.appendChild(el("p", "fine", y.note));

    card.appendChild(el("h3", null, "스레드 " + num(t.followers) + "명 · 30일 " + num(t.views30d) + "회"));
    var l2 = el("p", "lead");
    l2.appendChild(deltaChip(t.followers, pt.followers, "명"));
    l2.appendChild(document.createTextNode(" 팔로워 · "));
    l2.appendChild(deltaChip(t.views30d, pt.views30d, "회"));
    l2.appendChild(document.createTextNode(" 30일 조회수"));
    card.appendChild(l2);
    if (t.note) card.appendChild(el("p", "fine", t.note));
    card.appendChild(el("h3", null, "티스토리 공개 글 " + num(s.publicPosts) + "편"));
    var l3 = el("p", "lead");
    l3.appendChild(deltaChip(s.publicPosts, ps.publicPosts, "편"));
    l3.appendChild(document.createTextNode(" 공개 글 · 오늘 조회 " + num(s.visitsToday) + " / 방문 " + num(s.visitorsToday)));
    card.appendChild(l3);
    if (s.note) card.appendChild(el("p", "fine", s.note));

    card.appendChild(el("h3", null, "인스타 릴스 " + num(i.posts) + "편"));
    var l4 = el("p", "lead");
    l4.appendChild(deltaChip(i.posts, pi.posts, "편"));
    l4.appendChild(document.createTextNode(" 릴스 · 좋아요 합 " + num(likes(i)) + "개"));
    card.appendChild(l4);
    if (i.note) card.appendChild(el("p", "fine", i.note));

    var holder = el("div");
    holder.appendChild(card);

    var tl = el("div", "card");
    tl.appendChild(el("h2", null, "오늘 자동화 타임라인"));
    var ul = el("ul", "tl");
    var items = [];
    var today = (L.at || "").slice(0, 10);
    var td = t.postsToday || {};
    for (var k in td) { items.push([k, "스레드 타래 · 조회 " + num(td[k]) + "회"]); }
    if (s.latestPost && s.latestPost.publishedAt && s.latestPost.publishedAt.slice(0, 10) === today) {
          items.push([s.latestPost.publishedAt.slice(11, 16), "티스토리 " + num(s.latestPost.id) + "번 글 공개 · " + (s.latestPost.category || "")]);
    }
    var reels = i.reels || {};
    for (var c in reels) {
          var r = reels[c];
          if (r.publishedAt && r.publishedAt.slice(0, 10) === today) {
                  items.push([r.publishedAt.slice(11, 16), "인스타 릴스 " + (EX[c] || c) + " · 조회 " + num(r.views) + "회"]);
          }
    }
    items.sort(function (a, b) { return a[0] === b[0] ? 0 : (a[0] === [a[0], b[0]].sort()[0] ? -1 : 1); });
    if (!items.length) items.push(["-", "오늘 새로 나간 게시물이 없습니다."]);
    items.forEach(function (x) {
          var li = el("li");
          li.appendChild(el("span", "tm", x[0]));
          li.appendChild(el("span", null, x[1]));
          ul.appendChild(li);
    });
    tl.appendChild(ul);
    tl.appendChild(el("p", "fine", "마지막 스냅샷에서 오늘 날짜 게시물만 모았습니다. 다음 회차는 스레드 19:00 · 티스토리 20:35 · 스레드 22:00 · 인스타 22:30 순입니다."));
    holder.appendChild(tl);

    var tr = el("div", "card");
    tr.appendChild(el("h2", null, "최근 측정 추이"));
    var table = el("table", "tw");
    var thead = el("thead");
    var hr = el("tr");
    ["측정", "유튜브 구독", "유튜브 조회", "스레드 팔로워", "스레드 30일", "티스토리", "인스타"].forEach(function (h) {
          hr.appendChild(el("th", null, h));
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var tb = el("tbody");
    S.slice(-8).forEach(function (x) {
          var a = x.youtube || {}, b = x.threads || {}, c2 = x.tistory || {}, e2 = x.instagram || {};
          var row = el("tr");
          [atLabel(x.at), num(a.subscribers), num(a.totalViews), num(b.followers), num(b.views30d), num(c2.publicPosts), num(e2.posts)].forEach(function (v, idx) {
                  row.appendChild(el("td", null, v));
          });
          tb.appendChild(row);
    });
    table.appendChild(tb);
    tr.appendChild(table);
    tr.appendChild(el("p", "fine", "최근 8회 측정값입니다. 전체 기록은 history.json의 snapshots 배열에 남아 있습니다."));
    holder.appendChild(tr);
    return holder;
}
function youtube(y, py) {
    var card = el("div", "card");
    card.appendChild(el("h2", null, "유튜브 Tiny Wow"));
    var st = el("div", "stats");
    var sh = y.shorts || {};
    statCard(st, "구독자", y.subscribers, "명", deltaChip(y.subscribers, py.subscribers, "명"));
    statCard(st, "동영상", y.videos, "개", deltaChip(y.videos, py.videos, "개"));
    statCard(st, "채널 총 조회수", y.totalViews, "회", deltaChip(y.totalViews, py.totalViews, "회"));
    statCard(st, "1천+ 쇼츠", sh.over1000, "편", "쇼츠 " + num(sh.publicCount) + "편 · 최고 " + num(sh.top));
    card.appendChild(st);
    if (y.note) card.appendChild(el("p", "fine", y.note));

    var lf = y.longform || {}, lk = [];
    for (var k in lf) { if (k !== "sum") lk.push([k, lf[k]]); }
    lk.sort(function (a, b) { return b[1] - a[1]; });
    card.appendChild(el("h3", null, "롱폼 합계 " + num(lf.sum) + "회"));
    list(card, lk.map(function (r) { return [LONG[r[0]] || r[0], num(r[1]) + "회"]; }));
    var ls = sh.latest || {}, sk = [];
    for (var q in ls) { sk.push([q, ls[q]]); }
    card.appendChild(el("h3", null, "최근 쇼츠 (최신 순)"));
    list(card, sk.slice(0, 8).map(function (r) { return [r[0], num(r[1]) + "회"]; }));

    var top = sk.slice();
    top.sort(function (a, b) { return b[1] - a[1]; });
    card.appendChild(el("h3", null, "쇼츠 상위 5편"));
    list(card, top.slice(0, 5).map(function (r) { return [r[0], num(r[1]) + "회"]; }));

    card.appendChild(el("p", "fine", "쇼츠 값은 화면 표시값(1.3천 같은 반올림 포함)입니다."));
    var links = el("p", "fine");
    link(links, "https://www.youtube.com/@TinyWow-m6x/shorts", "Shorts 열기");
    links.appendChild(document.createTextNode(" · "));
    link(links, "https://www.youtube.com/@TinyWow-m6x/videos", "동영상 열기");
    card.appendChild(links);
    return card;
}
function threads(t, pt) {
    var card = el("div", "card");
    card.appendChild(el("h2", null, "스레드 @chalddop"));
    var st = el("div", "stats");
    statCard(st, "팔로워", t.followers, "명", deltaChip(t.followers, pt.followers, "명"));
    statCard(st, "30일 조회수", t.views30d, "회", deltaChip(t.views30d, pt.views30d, "회"));
    statCard(st, "조회한 사람", t.visitors30d, "명", deltaChip(t.visitors30d, pt.visitors30d, "명"));
    statCard(st, "반응", t.reactions30d, "개", deltaChip(t.reactions30d, pt.reactions30d, "개"));
    card.appendChild(st);
    if (t.recentViews) card.appendChild(el("p", "fine", "프로필 표시 최근 30일 조회수 " + t.recentViews + " · 순 팔로워 " + (Math.abs(t.netFollowers) === t.netFollowers ? "+" : "") + num(t.netFollowers)));
    var au = t.audience || {}, ar = [];
    for (var k in au) { if (k !== "note") ar.push(k + ": " + au[k]); }
    if (ar.length) card.appendChild(el("p", "fine", "조회한 사람 구성 — " + ar.join(" · ")));
    var dt = t.postDetail || {};
    for (var dk in dt) {
          var dv = dt[dk];
          card.appendChild(el("p", "fine", dk + " 타래 — 조회 " + num(dv.views) + " · 조회한 사람 " + num(dv.visitors) + " · 답글 " + num(dv.replies) + " · 좋아요 " + num(dv.likes) + (dv.sources ? " · 유입 " + dv.sources : "")));
    }
    if (t.note) card.appendChild(el("p", "fine", t.note));
    card.appendChild(el("h3", null, "오늘 발행 타래"));
    var td = t.postsToday || {}, rows = [];
    for (var a in td) { rows.push([a + " 타래", num(td[a]) + "회"]); }
    if (rows.length) list(card, rows); else card.appendChild(el("p", "fine", "오늘 발행 기록이 없습니다."));
    var pd = null;
    for (var key in t) { if (key.indexOf("posts") === 0 && key !== "postsToday") pd = t[key]; }
    if (pd) {
          card.appendChild(el("h3", null, "직전일 타래"));
          var rows2 = [];
          for (var b in pd) { rows2.push([b + " 타래", num(pd[b]) + "회"]); }
          list(card, rows2);
    }
    if (t.status) card.appendChild(el("p", "fine", "상태 — " + t.status));
    var lk = el("p", "fine");
    link(lk, "https://www.threads.com/@chalddop", "프로필 열기");
    card.appendChild(lk);
    return card;
}
function tistory(s, ps) {
    var card = el("div", "card");
    card.appendChild(el("h2", null, "티스토리 달구랩"));
    var st = el("div", "stats");
    statCard(st, "공개 글", s.publicPosts, "편", deltaChip(s.publicPosts, ps.publicPosts, "편"));
    statCard(st, "임시저장", s.drafts, "편", deltaChip(s.drafts, ps.drafts, "편"));
    statCard(st, "오늘 조회", s.visitsToday, "회", "방문 " + num(s.visitorsToday) + "명 · 어제 " + num(s.visitsYesterday) + "회");
    statCard(st, "누적 조회", s.viewsTotal, "회", "누적 방문 " + num(s.visitorsTotal) + "명");
    card.appendChild(st);
    var ca = s.categories || {}, tags = el("p");
    for (var k in ca) { tags.appendChild(el("span", "tag", k + " " + num(ca[k]))); }
    if (tags.childNodes.length) { card.appendChild(el("h3", null, "카테고리")); card.appendChild(tags); }
    var ip = s.inflow || {}, ir = [];
    for (var f in ip) { ir.push(f + ": " + ip[f]); }
    if (ir.length) { card.appendChild(el("h3", null, "오늘 유입")); card.appendChild(el("p", "fine", ir.join(" · "))); }
    if (s.latestPost) {
          card.appendChild(el("h3", null, "최신 글"));
          var lp = el("p", "fine", num(s.latestPost.id) + "번 · " + (s.latestPost.publishedAt || "").replace("T", " ").slice(0, 16) + " · " + (s.latestPost.category || "") + " · ");
          var a2 = el("a", null, "글 열기");
          a2.href = "https://dalgulab.tistory.com/" + num(s.latestPost.id);
          a2.target = "_blank"; a2.rel = "noopener";
          lp.appendChild(a2);
          card.appendChild(lp);
    }
    if (s.note) card.appendChild(el("p", "fine", s.note));
    var lk = el("p", "fine");
    link(lk, "https://dalgulab.tistory.com", "블로그 열기");
    card.appendChild(lk);
    return card;
}
function insta(i, pi) {
    var card = el("div", "card");
    card.appendChild(el("h2", null, "인스타그램 @tinywow81"));
    var st = el("div", "stats");
    statCard(st, "게시물(릴스)", i.posts, "편", deltaChip(i.posts, pi.posts, "편"));
    statCard(st, "팔로워", i.followers, "명", "팔로우 " + num(i.following) + "명");
    var r = i.reels || {}, rk = [];
    for (var k in r) { rk.push([k, r[k]]); }
    rk.sort(function (a, b) { return (b[1].views || 0) - (a[1].views || 0); });
    statCard(st, "최고 조회", rk.length ? rk[0][1].views : 0, "회", rk.length ? (EX[rk[0][0]] || rk[0][0]) : "");
    statCard(st, "좋아요 합", likes(i), "개", "댓글 0");
    card.appendChild(st);
    if (i.note) card.appendChild(el("p", "fine", i.note));
    card.appendChild(el("h3", null, "최근 릴스"));
    list(card, rk.map(function (x) {
          return [(EX[x[0]] || x[0]), num(x[1].views) + "회", (x[1].publishedAt || "").replace("T", " ").slice(5, 16) + " · 좋아요 " + num(x[1].likes)];
    }));
    var lk = el("p", "fine");
    lk.appendChild(document.createTextNode("조회수는 릴스 탭 썸네일에 표시되는 값입니다. "));
    link(lk, "https://www.instagram.com/tinywow81/reels/", "릴스 열기");
    card.appendChild(lk);
    return card;
}
function show(p) {
    document.querySelectorAll(".pn").forEach(function (x) { x.classList.toggle("on", x.id === "panel-" + p); });
    document.querySelectorAll(".tab").forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-p") === p ? "true" : "false"); });
    try { history.replaceState(null, "", "#" + p); } catch (e) {}
}
function boot() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    fetch("history.json?t=" + (new Date()).getTime()).then(function (r) { return r.json(); }).then(render).catch(function (e) {
          var app = document.getElementById("app");
          app.textContent = "";
          var box = el("div", "wrap");
          var err = el("span", "err", "기록을 불러오지 못했습니다. history.json 응답을 확인해 주세요. (" + e.message + ")");
          box.appendChild(err);
          app.appendChild(box);
    });
}
if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); } else { boot(); }

  
      
  
  
  
      
      
  
  
  
  
