// ハンバーガーメニューとフッター（全ページ共通）。ページは <body data-page="game|navi|research|credits"> で見分ける。
(function () {
  var X = window.SITE_EXTRA || {};
  var page = document.body.getAttribute("data-page") || "";
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

  var items = [
    ["game", "index.html", "ホーム", "HOME"],
    ["navi", "navi.html", "キャラクター紹介", "CHARACTER"],
    ["research", "research.html", "卒業研究まとめ", "RESEARCH"],
    ["credits", "credits.html", "クレジット", "CREDITS"]
  ];
  var main = items.map(function (it) {
    return '<a href="' + it[1] + '"' + (it[0] === page ? ' aria-current="page"' : "") + "><span class=\"lbl\">" + it[2] + "</span><small>" + it[3] + "</small></a>";
  }).join("");

  var wrap = document.createElement("div");
  wrap.innerHTML =
    '<button class="menu-btn" id="menuBtn" aria-label="メニューを開く" aria-expanded="false" aria-controls="menuPanel"><span></span><span></span><span></span></button>' +
    '<nav class="menu-panel" id="menuPanel" aria-label="メニュー" aria-hidden="true">' +
    '<div class="menu-deco" aria-hidden="true"><div class="mwm"><div class="r">UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;</div><div>UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;</div><div class="r">UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;UI MATCH!&nbsp;</div></div><div class=\"mstar\" style=\"--cx:10vw;--cy:23vh;--s:78;--c:#fff;--o:0.4;--r:-12deg;--d:0s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div><div class=\"mstar\" style=\"--cx:96vw;--cy:42vh;--s:62;--c:#1f86e6;--o:0.75;--r:18deg;--d:0.08s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div><div class=\"mstar\" style=\"--cx:18vw;--cy:90vh;--s:88;--c:#ff5ab2;--o:0.55;--r:10deg;--d:0.16s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div><div class=\"mstar\" style=\"--cx:92vw;--cy:93vh;--s:46;--c:#fff;--o:0.4;--r:-20deg;--d:0.24s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div><div class=\"mstar f\" style=\"--cx:78vw;--cy:9vh;--s:24;--c:#fff;--o:0.3;--r:25deg;--d:0.12s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div><div class=\"mstar f\" style=\"--cx:4vw;--cy:52vh;--s:22;--c:#ff5ab2;--o:0.45;--r:-15deg;--d:0.2s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div><div class=\"mstar f\" style=\"--cx:64vw;--cy:79vh;--s:20;--c:#1f86e6;--o:0.6;--r:12deg;--d:0.28s\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><polygon points=\"12.00,4.60 14.12,9.89 19.80,10.27 15.42,13.91 16.82,19.43 12.00,16.40 7.18,19.43 8.58,13.91 4.20,10.27 9.88,9.89\"/></svg></div></div>' +
      '<div class="menu-head">' + (X.logo ? '<img src="' + esc(X.logo) + '" alt="UI MATCH!">' : "") + '<div class="portal">ポータルサイト</div></div>' +
      '<div class="menu-main">' + main + "</div>" +
    "</nav>";
  while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

  // ---- ヘッダー帯（ロゴ。右上のボタンはこの帯の上に重なる）----
  var hd = document.createElement("header");
  hd.className = "site-header";
  hd.innerHTML = '<a href="index.html" aria-label="ホームへ">' + (X.logo ? '<img src="' + esc(X.logo) + '" alt="UI MATCH!">' : "UI MATCH!") + "</a>";
  document.body.insertBefore(hd, document.body.firstChild);

  // ---- フッター（ロゴ・SNS・コピーライトのみ）----
  var ICON = {
    x: '<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/></svg>',
    web: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 9h-3a15.6 15.6 0 0 0-1.2-5A8 8 0 0 1 18.9 11zM12 4c.8 1 1.6 3 1.9 7h-3.8C10.4 7 11.2 5 12 4zM9.3 6a15.6 15.6 0 0 0-1.2 5h-3A8 8 0 0 1 9.300 6zM5.1 13h3a15.6 15.6 0 0 0 1.2 5A8 8 0 0 1 5.100 13zM12 20c-.8-1-1.6-3-1.9-7h3.800C13.600 17 12.800 19 12 20zm2.700-2a15.600 15.600 0 0 0 1.200-5h3a8 8 0 0 1-4.200 5z"/></svg>'
  };
  var sns = (X.sns || []).map(function (s) {
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label || s.type) + '">' + (ICON[s.type] || ICON.web) + "</a>";
  }).join("");
  var f = document.createElement("footer");
  f.className = "site-footer";
  f.innerHTML = (X.logo ? '<img class="f-logo" src="' + esc(X.logo) + '" alt="UI MATCH!">' : "") +
    (sns ? '<div class="f-sns">' + sns + "</div>" : "") +
    '<div class="f-copy">' + esc(X.copyright || "") + "</div>";
  document.body.appendChild(f);

  // ---- 開閉 ----
  var root = document.documentElement;
  // ヘッダー下の線：ページ全体のスクロール進行度
  function sp() { var h = document.documentElement.scrollHeight - innerHeight; root.style.setProperty("--sp", h > 0 ? Math.min(1, scrollY / h) : 0);
    root.classList.toggle("at-bottom", scrollY > h / 2); }   // 下半分ではページの外側を白に（引っぱったとき、上はヘッダーの青・下はフッターの白が見える）
  addEventListener("scroll", sp, { passive: true }); addEventListener("resize", sp); sp();
  var btn = document.getElementById("menuBtn"), panel = document.getElementById("menuPanel");
  function setOpen(o) {
    root.classList.toggle("menu-open", o);
    document.body.style.overflow = o ? "hidden" : "";
    btn.setAttribute("aria-expanded", o ? "true" : "false");
    btn.setAttribute("aria-label", o ? "メニューを閉じる" : "メニューを開く");
    panel.setAttribute("aria-hidden", o ? "false" : "true");
  }
  btn.addEventListener("click", function () { setOpen(!root.classList.contains("menu-open")); });
  panel.addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    e.preventDefault();
    a.classList.remove("poyo"); void a.offsetWidth; a.classList.add("poyo");
    setTimeout(function () { setOpen(false); location.href = a.href; }, 280);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
})();

// ---- スライドをPCのマウスでもドラッグで動かせるようにする（スマホの指のスワイプはブラウザがそのまま動かす）----
// el＝横に並んだスライドの箱。onGrab＝つかんだとき（自動送りのタイマーを止める・やり直すなど）。
// ドラッグ中は箱に .dragging が付く（その間は端の複製から本物へ飛ばさない）。離すと、少しでも動かしていれば隣の1枚へ、ほぼ動かしていなければ元の1枚へ戻る
window.mouseDragSlides = function (el, onGrab) {
  var sx = 0, sl = 0, id = null;
  el.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    e.preventDefault();
    id = e.pointerId; sx = e.clientX; sl = el.scrollLeft;
    el.setPointerCapture(id); el.classList.add("dragging");
    if (onGrab) onGrab();
  });
  el.addEventListener("pointermove", function (e) {
    if (e.pointerId !== id) return;
    el.scrollLeft = sl - (e.clientX - sx);
  });
  function end(e) {
    if (e.pointerId !== id) return;
    id = null;
    var w = el.clientWidth, dx = e.clientX - sx, p = Math.round(sl / w);
    if (Math.abs(dx) > w * 0.12) p += dx < 0 ? 1 : -1;
    el.classList.remove("dragging");
    el.scrollTo({ left: p * w, behavior: "smooth" });
    if (onGrab) onGrab();
  }
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
};
