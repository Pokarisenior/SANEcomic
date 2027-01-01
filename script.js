// ================================
// ① ゲームの基本設定
// ================================

// 漫画のページ数
const TOTAL_PAGES = 50;


// ================================
// ② ページごとの解説文章
// ================================

// 1番目が1ページ目、2番目が2ページ目です。

const pageMessages = [

  "タイトルは、いけ！うちゅうれんじゃー\n「ら」と「わ」はまちがいだよ。",

  "もくじだよ。\n1 じけんはっせい\n2 はんにんをおいかける\n3 はんにんとたたかう\n4 うちゅうせん\nろけっともいます。",

  "はじまりはじまり〜\n1 でも、いもうとがらくがきしちゃった。\n2 ひ（火）にしました。",

  "また、ろけっと",

  "うちゅうせんがとんでます。",

  "うちゅうせんがちきゅうにとうちゃくします。",

  "うちゅうれんじゃーが、いい気持ちだな〜ってしてます。",

  "怪しい木を見つけたので、じっと見つめています。",

  "ポカリでした。",

  "ポカリが逃げました。",

  "うちゅうれんじゃーが追いかけてます。",

  "第二話です。まだ、追いかけてます。",

  "一回おかいものにいってます。\n追いかけるためのエネルギーを買ってます。",

  "第３話。まだ、追いかけてます。",

  "ロケットはマンションに帰りました。",

  "ポカリがマッチョになりました。",

  "「へー」ってみてます。",

  "眺めてたら、筋肉攻撃してきました！！",

  "うちゅうれんじゃーがガードの体制です！",

  "ポカリ「きんにくこわれた」",

  "うちゅうれんじゃー銃をうちます！",

  "ポカリ「きんにく、やべぇ」\nどうなってるのかは、ぼくにもわからないや",

  "うちゅうれんじゃーが、たたかいはおしまいだ！と剣をもってもえあがっています！！",

  "ポカリ「くー」\nもう穴だらけです。",

  "うちゅうれんじゃー「はあぁ！」\nロケットもエネルギーをもってきてくれました！",

  "ポカリ「ごめんなさい」\nうちゅうれんじゃー「いいよ」\nあやまったら、ゆるします。",

  "第４話です。",

  "うちゅうれんじゃーが家にかえってきます。\nロケットちゃんが見ています。",

  "これは、なんにもないです",

  "「がちゃ」\nカギをあけて、おうちに入ります。",

  "「いただきます」\nご飯のじかんです。",

  "「ぶーん」\nさっきまでのは、おばあちゃん家だったので、車で家に向かいます。",

  "うちゅうのなかを移動します。",

  "これがうちゅうれんじゃーのホンモノの家です。\n月にあります。",

  "「いただきます」\n次は夜ごはんを食べます",

  "「ばぁぁ」って言いながら、月を走ります。",

  "「おっ」きれいな石を見つけました。",

  "石を眺めて、「すごい」",

  "「ぽよーん」月の上だから、はねます。",

  "", // 43ページ目：あとから追加

  "", // 44ページ目

  "", // 45ページ目

  "", // 46ページ目

  "", // 47ページ目

  "", // 48ページ目

  "", // 49ページ目

  ""  // 50ページ目

];


// ================================
// ③ HTMLの部品を取得
// ================================

const titleScreen = document.getElementById("title-screen");

const readerScreen = document.getElementById("reader-screen");

const startButton = document.getElementById("start-button");

const backButton = document.getElementById("back-button");

const comicPage = document.getElementById("comic-page");

const pageCounter = document.getElementById("page-counter");

const prevButton = document.getElementById("prev-button");

const nextButton = document.getElementById("next-button");

const progressBar = document.getElementById("progress-bar");

const pageHelp = document.getElementById("page-help");

const pageMessage = document.getElementById("page-message");

const comicStage = document.getElementById("comic-stage");

const loadingMessage = document.getElementById("loading-message");

const loadingCount = document.getElementById("loading-count");

const loadingBar = document.getElementById("loading-bar");


// ================================
// ④ 現在のページ番号
// ================================

let currentPage = 1;


// ================================
// ⑤ 漫画画像をすべて読み込む
// ================================

let loadedCount = 0;

let failedImages = [];


// 画像を1枚ずつ読み込む
function preloadImages() {

  for (let i = 1; i <= TOTAL_PAGES; i++) {

    const image = new Image();

    const fileName =
      `img/page-${String(i).padStart(2, "0")}.jpg`;

    image.onload = function () {

      loadedCount++;

      updateLoading();

    };

    image.onerror = function () {

      loadedCount++;

      failedImages.push(fileName);

      updateLoading();

    };

    image.src = fileName;

  }

}


// 読み込み状況を更新する
function updateLoading() {

  const percentage =
    (loadedCount / TOTAL_PAGES) * 100;

  loadingBar.style.width = `${percentage}%`;

  loadingCount.textContent =
    `${loadedCount} / ${TOTAL_PAGES} ページ`;


  // 50枚すべて読み込みが終わった場合
  if (loadedCount === TOTAL_PAGES) {

    if (failedImages.length === 0) {

      loadingMessage.textContent =
        "準備完了！いつでも読めます！";

      startButton.disabled = false;

    } else {

      loadingMessage.textContent =
        `${failedImages.length}枚の画像を読み込めませんでした。`;

      loadingCount.textContent =
        failedImages.join("、");

      startButton.disabled = true;

    }

  }

}


// ================================
// ⑥ 画像ファイル名を作る
// ================================

function getPageImage(pageNumber) {

  return `img/page-${String(pageNumber).padStart(2, "0")}.jpg`;

}


// ================================
// ⑦ 漫画のページを表示する
// ================================

function showPage(pageNumber) {

  currentPage = Math.max(
    1,
    Math.min(TOTAL_PAGES, pageNumber)
  );


  // 漫画画像を変更
  comicPage.src = getPageImage(currentPage);

  comicPage.alt = `漫画の${currentPage}ページ目`;


  // ページ番号を表示
  pageCounter.textContent =
    `${currentPage} / ${TOTAL_PAGES}`;


  // 解説文章を表示
  pageMessage.textContent =
    pageMessages[currentPage - 1] || "";


  // ページ進行バーを更新
  progressBar.style.width =
    `${(currentPage / TOTAL_PAGES) * 100}%`;


  // 1ページ目では前へボタンを薄くする
  prevButton.disabled = currentPage === 1;

  prevButton.style.opacity =
    currentPage === 1 ? "0.25" : "1";


  // 最終ページでは次へボタンを薄くする
  nextButton.disabled = currentPage === TOTAL_PAGES;

  nextButton.style.opacity =
    currentPage === TOTAL_PAGES ? "0.25" : "1";


  // 最終ページのメッセージ
  if (currentPage === TOTAL_PAGES) {

    pageHelp.textContent =
      "最後まで読んでくれてありがとう！";

  } else {

    pageHelp.textContent =
      "左右にスワイプしてページをめくろう";

  }

}


// ================================
// ⑧ タイトル画面からスタート
// ================================

startButton.addEventListener("click", function () {

  titleScreen.classList.add("hidden");

  readerScreen.classList.remove("hidden");

  showPage(1);

});


// ================================
// ⑨ タイトル画面に戻る
// ================================

backButton.addEventListener("click", function () {

  readerScreen.classList.add("hidden");

  titleScreen.classList.remove("hidden");

});


// ================================
// ⑩ 矢印ボタンでページ移動
// ================================

// 前のページ
prevButton.addEventListener("click", function () {

  showPage(currentPage - 1);

});


// 次のページ
nextButton.addEventListener("click", function () {

  showPage(currentPage + 1);

});


// ================================
// ⑪ スマートフォンのスワイプ操作
// ================================

let touchStartX = 0;

let touchStartY = 0;


// 指が画面に触れたとき
comicStage.addEventListener("touchstart", function (event) {

  touchStartX = event.changedTouches[0].screenX;

  touchStartY = event.changedTouches[0].screenY;

}, { passive: true });


// 指が画面から離れたとき
comicStage.addEventListener("touchend", function (event) {

  const touchEndX =
    event.changedTouches[0].screenX;

  const touchEndY =
    event.changedTouches[0].screenY;


  const diffX = touchEndX - touchStartX;

  const diffY = touchEndY - touchStartY;


  // 横方向に40px以上動いた場合だけページをめくる
  if (
    Math.abs(diffX) > 40 &&
    Math.abs(diffX) > Math.abs(diffY)
  ) {

    // 左スワイプ：次のページ
    if (diffX < 0) {

      showPage(currentPage + 1);

    }

    // 右スワイプ：前のページ
    else {

      showPage(currentPage - 1);

    }

  }

}, { passive: true });


// ================================
// ⑫ 最初に画像をすべて読み込む
// ================================

preloadImages();
