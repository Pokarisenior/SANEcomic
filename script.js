// HTMLの読み込みが完了してから実行する
document.addEventListener("DOMContentLoaded", function () {

  // ================================
  // ① ゲームの基本設定
  // ================================

  // 漫画のページ数
  const TOTAL_PAGES = 50;


  // ================================
  // ② HTMLの部品を取得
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

  const comicStage = document.getElementById("comic-stage");


  // ================================
  // ③ HTMLの部品が存在するか確認
  // ================================

  const requiredElements = [
    titleScreen,
    readerScreen,
    startButton,
    backButton,
    comicPage,
    pageCounter,
    prevButton,
    nextButton,
    progressBar,
    pageHelp,
    comicStage
  ];

  if (requiredElements.some(element => element === null)) {
    console.error("HTMLの部品が見つかりません。IDを確認してください。");
    return;
  }


  // ================================
  // ④ 現在のページ番号
  // ================================

  let currentPage = 1;


  // ================================
  // ⑤ 画像ファイル名を作る
  // ================================

  function getPageImage(pageNumber) {

    return `img/page-${String(pageNumber).padStart(2, "0")}.jpg`;

  }


  // ================================
  // ⑥ 漫画のページを表示する
  // ================================

  function showPage(pageNumber) {

    // ページ番号が範囲外にならないようにする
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


    // ページ進行バーを更新
    progressBar.style.width =
      `${(currentPage / TOTAL_PAGES) * 100}%`;


    // 1ページ目では前へボタンを薄くする
    prevButton.disabled = currentPage === 1;

    prevButton.style.opacity =
      currentPage === 1 ? "0.25" : "1";


    // 50ページ目では次へボタンを薄くする
    nextButton.disabled = currentPage === TOTAL_PAGES;

    nextButton.style.opacity =
      currentPage === TOTAL_PAGES ? "0.25" : "1";


    // 最終ページに到達した場合
    if (currentPage === TOTAL_PAGES) {

      pageHelp.textContent =
        "最後まで読んでくれてありがとう！";

    } else {

      pageHelp.textContent =
        "左右にスワイプしてページをめくろう";

    }

  }


  // ================================
  // ⑦ タイトル画面からスタート
  // ================================

  startButton.addEventListener("click", function () {

    titleScreen.classList.add("hidden");

    readerScreen.classList.remove("hidden");

    showPage(1);

  });


  // ================================
  // ⑧ タイトル画面に戻る
  // ================================

  backButton.addEventListener("click", function () {

    readerScreen.classList.add("hidden");

    titleScreen.classList.remove("hidden");

  });


  // ================================
  // ⑨ 矢印ボタンでページ移動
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
  // ⑩ スマートフォンのスワイプ操作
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

    const touchEndX = event.changedTouches[0].screenX;

    const touchEndY = event.changedTouches[0].screenY;


    // 指が動いた距離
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
  // ⑪ 最初のページを準備
  // ================================

  showPage(1);

});
