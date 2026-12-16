// サイトだけの設定（ここは卒制の content.js とは別。sync.bat では上書きされません）
window.SITE_EXTRA = {
  logo: "img/logo.png",
  copyright: "© 2026 UI MATCH!",

  // フッターのSNS。使うときは // を外して書き換える。type は "x" "instagram" "web"
  sns: [
    { type: "x", url: "https://x.com/Snow_alf10", label: "X" },
    // { type: "instagram", url: "https://www.instagram.com/アカウント名/", label: "Instagram" },
  ],

  // ページトップボタンの絵（空ならピンクの丸ボタン）
  totop: "",

  // トップの切り替えスライド。最初の1枚はタイトル画面の絵（key16.jpg）。
  // 2枚目以降は、ゲームのスクリーンショットを img に入れて下に並べる（16:9がきれい）。
  // 空のあいだは「SCREENSHOT」の仮スライドが3枚出る。例：{ src: "img/shot01.png", alt: "診断の画面" }
  key: { src: "img/key16.jpg", alt: "UI MATCH! ナビがヘッドセットを直している" },
  shots: [
    { src: "img/shot01.webp", alt: "ミニゲーム①：ナビとのクイズバトル（PC・右手の画面）" },
  ],

  // クレジット（中央揃えで表示）
  credits: [
    { head: "Creator", lines: [
      ["ひいらぎ", "X:＠Snow_alf10"]
    ]},
    { head: "BGM", lines: [
      ["「Mini_mini_Kawaii_Pop」", "蒲鉾さちこ様／OpenTracks（旧DOVA-SYNDROME）"],
      ["「うさんくさいなっ！？」", "マイマイシ様／OpenTracks（旧DOVA-SYNDROME）"],
      ["「おやつタイム」", "takai様／音楽の卵"],
      ["「どこいった？」", "takai様／音楽の卵"],
      ["「poppop」", "Sakuttipanda様／OpenTracks（旧DOVA-SYNDROME）"]
      // あと1曲入る予定
    ]},
    { head: "SE", lines: [
      ["On-jin～音人～"],
      ["OtoLogic"],
      ["効果音ラボ"],
      ["OpenTracks（旧DOVA-SYNDROME）"]
    ]},
    { head: "Voice", lines: [
      ["Irodori-TTS"]
    ]},
    { head: "Font", lines: [
      ["M+ FONT LICENSE"],
      ["SIL Open Font License 1.1"]
    ]}
  ]
};
