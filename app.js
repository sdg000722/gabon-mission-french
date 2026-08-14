const views = {

  home:
    document.getElementById("homeView"),

  phrases:
    document.getElementById("phraseView"),

  favorites:
    document.getElementById("favoritesView"),

  quick:
    document.getElementById("quickView")

};


const phraseList =
  document.getElementById("phraseList");


const favoritesList =
  document.getElementById("favoritesList");


const homePhraseList =
  document.getElementById("homePhraseList");


const categoryTitle =
  document.getElementById("phraseCategoryTitle");


const categoryLabel =
  document.getElementById("phraseCategoryLabel");


const searchInput =
  document.getElementById("searchInput");



const modal =
  document.getElementById("phraseModal");


const modalFrench =
  document.getElementById("modalFrench");


const modalKorean =
  document.getElementById("modalKorean");



const posterModal =
  document.getElementById("posterModal");



let currentCategory = null;

let currentModalPhrase = null;



// =========================
// 빠른 전도
// =========================

let quickPhrases = [];

let quickIndex = 0;


const quickFrench =
  document.getElementById("quickFrench");


const quickKorean =
  document.getElementById("quickKorean");


const quickCounter =
  document.getElementById("quickCounter");


const quickPreviousButton =
  document.getElementById("quickPreviousButton");


const quickNextButton =
  document.getElementById("quickNextButton");



const categoryInfo = {

  evangelism: {
    title: "노방전도",
    label: "EVANGELISM"
  },

  convention: {
    title: "컨벤션 초청",
    label: "CONVENTION"
  },

  help: {
    title: "대화 막혔을 때",
    label: "HELP"
  },

  visit: {
    title: "가정심방",
    label: "HOME VISIT"
  }

};



// =========================
// 화면
// =========================

function showView(viewName) {

  Object.values(views).forEach(view => {

    view.classList.remove("active");

  });


  views[viewName]
    .classList
    .add("active");


  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

}



// =========================
// 즐겨찾기
// =========================

function getFavorites() {

  try {

    return JSON.parse(
      localStorage.getItem(
        "gabonFavorites"
      )
    ) || [];

  }

  catch {

    return [];

  }

}



function saveFavorites(favorites) {

  localStorage.setItem(
    "gabonFavorites",
    JSON.stringify(favorites)
  );

}



function isFavorite(id) {

  return getFavorites()
    .includes(id);

}



function toggleFavorite(id) {

  let favorites =
    getFavorites();


  if (favorites.includes(id)) {

    favorites =
      favorites.filter(
        item => item !== id
      );

  }

  else {

    favorites.push(id);

  }


  saveFavorites(favorites);


  renderCurrentCategory();

  renderFavorites();

  renderHomePhrases();

}



// =========================
// 문장 카드
// =========================

function createPhraseCard(phrase) {

  const card =
    document.createElement("article");


  card.className =
    "phrase-card";



  const french =
    document.createElement("p");


  french.className =
    "phrase-french";


  french.textContent =
    phrase.french;



  const korean =
    document.createElement("p");


  korean.className =
    "phrase-korean";


  korean.textContent =
    phrase.korean;



  const actions =
    document.createElement("div");


  actions.className =
    "phrase-actions";



  // 듣기

  const speakButton =
    document.createElement("button");


  speakButton.className =
    "speak";


  speakButton.textContent =
    "🔊 듣기";


  speakButton.addEventListener(
    "click",
    () =>
      speakFrench(
        phrase.french,
        false
      )
  );



  // 느리게

  const slowButton =
    document.createElement("button");


  slowButton.textContent =
    "🐢 천천히";


  slowButton.addEventListener(
    "click",
    () =>
      speakFrench(
        phrase.french,
        true
      )
  );



  // 크게

  const showButton =
    document.createElement("button");


  showButton.textContent =
    "⛶ 크게";


  showButton.addEventListener(
    "click",
    () =>
      openPhraseModal(phrase)
  );



  // 즐겨찾기

  const favoriteButton =
    document.createElement("button");


  favoriteButton.className =
    "favorite" +
    (
      isFavorite(phrase.id)
        ? " active"
        : ""
    );


  favoriteButton.textContent =
    isFavorite(phrase.id)
      ? "★"
      : "☆";


  favoriteButton.addEventListener(
    "click",
    () =>
      toggleFavorite(
        phrase.id
      )
  );



  actions.appendChild(
    speakButton
  );


  actions.appendChild(
    slowButton
  );


  actions.appendChild(
    showButton
  );


  actions.appendChild(
    favoriteButton
  );



  card.appendChild(french);

  card.appendChild(korean);

  card.appendChild(actions);


  return card;

}



// =========================
// 목록 렌더링
// =========================

function renderPhraseList(
  items,
  container
) {

  container.innerHTML = "";


  if (items.length === 0) {

    container.innerHTML = `

      <div class="empty-state">

        해당하는 문장이 없습니다.

      </div>

    `;

    return;

  }


  items.forEach(phrase => {

    container.appendChild(
      createPhraseCard(phrase)
    );

  });

}



// =========================
// 카테고리
// =========================

function openCategory(category) {

  currentCategory =
    category;


  const info =
    categoryInfo[category];


  categoryTitle.textContent =
    info.title;


  categoryLabel.textContent =
    info.label;


  searchInput.value = "";


  showView("phrases");


  renderCurrentCategory();

}



function renderCurrentCategory() {

  if (!currentCategory) {
    return;
  }


  const keyword =
    searchInput.value
      .trim()
      .toLowerCase();


  let items =
    PHRASES.filter(
      phrase =>
        phrase.category ===
        currentCategory
    );


  if (keyword) {

    items =
      items.filter(
        phrase =>

          phrase.french
            .toLowerCase()
            .includes(keyword)

          ||

          phrase.korean
            .toLowerCase()
            .includes(keyword)
      );

  }


  renderPhraseList(
    items,
    phraseList
  );

}



// =========================
// 즐겨찾기 목록
// =========================

function renderFavorites() {

  const favorites =
    getFavorites();


  const items =
    PHRASES.filter(
      phrase =>
        favorites.includes(
          phrase.id
        )
    );


  renderPhraseList(
    items,
    favoritesList
  );

}



// =========================
// 홈 추천 문장
// =========================

function renderHomePhrases() {

  const IDs = [

    "ev02",

    "ev03",

    "cv02",

    "cv03",

    "cv04",

    "hp01"

  ];


  const items =
    IDs

      .map(
        id =>
          PHRASES.find(
            phrase =>
              phrase.id === id
          )
      )

      .filter(Boolean);


  renderPhraseList(
    items,
    homePhraseList
  );

}



// =========================
// 프랑스어 음성
// =========================

function speakFrench(
  text,
  slow = false
) {

  if (
    !(
      "speechSynthesis"
      in window
    )
  ) {

    alert(
      "이 기기에서는 음성 기능을 사용할 수 없습니다."
    );

    return;

  }


  window
    .speechSynthesis
    .cancel();



  const utterance =
    new SpeechSynthesisUtterance(
      text
    );


  utterance.lang =
    "fr-FR";


  utterance.rate =
    slow
      ? 0.68
      : 0.92;


  utterance.pitch = 1;



  const voices =
    window
      .speechSynthesis
      .getVoices();



  const frenchVoice =
    voices.find(
      voice =>
        voice.lang
          .toLowerCase()
          .startsWith("fr")
    );



  if (frenchVoice) {

    utterance.voice =
      frenchVoice;

  }



  window
    .speechSynthesis
    .speak(
      utterance
    );

}



// =========================
// 문장 크게
// =========================

function openPhraseModal(
  phrase
) {

  currentModalPhrase =
    phrase;


  modalFrench.textContent =
    phrase.french;


  modalKorean.textContent =
    phrase.korean;


  modal
    .classList
    .add("active");

}



function closePhraseModal() {

  modal
    .classList
    .remove("active");


  currentModalPhrase =
    null;


  if (
    "speechSynthesis"
    in window
  ) {

    window
      .speechSynthesis
      .cancel();

  }

}



// =========================
// 포스터
// =========================

function openPoster() {

  posterModal
    .classList
    .add("active");

}



function closePoster() {

  posterModal
    .classList
    .remove("active");

}



// =========================
// 빠른 전도
// =========================

function startQuickEvangelism() {

  quickPhrases =
    QUICK_EVANGELISM_IDS

      .map(
        id =>
          PHRASES.find(
            phrase =>
              phrase.id === id
          )
      )

      .filter(Boolean);


  quickIndex = 0;


  showView("quick");


  renderQuickPhrase();

}



function renderQuickPhrase() {

  const phrase =
    quickPhrases[
      quickIndex
    ];


  if (!phrase) {
    return;
  }


  quickFrench.textContent =
    phrase.french;


  quickKorean.textContent =
    phrase.korean;


  quickCounter.textContent =
    `${quickIndex + 1} / ${quickPhrases.length}`;


  quickPreviousButton.disabled =
    quickIndex === 0;


  if (
    quickIndex ===
    quickPhrases.length - 1
  ) {

    quickNextButton.textContent =
      "처음으로";

  }

  else {

    quickNextButton.textContent =
      "다음 →";

  }

}



function nextQuickPhrase() {

  if (
    quickIndex <
    quickPhrases.length - 1
  ) {

    quickIndex += 1;

  }

  else {

    quickIndex = 0;

  }


  renderQuickPhrase();

}



function previousQuickPhrase() {

  if (quickIndex > 0) {

    quickIndex -= 1;

    renderQuickPhrase();

  }

}



// =========================
// 네트워크 상태
// =========================

function updateNetworkStatus() {

  const status =
    document.getElementById(
      "networkStatus"
    );


  if (navigator.onLine) {

    status.textContent =
      "● 온라인";


    status.classList
      .remove("offline");

  }

  else {

    status.textContent =
      "● 오프라인";


    status.classList
      .add("offline");

  }

}



// =========================
// 빠른 메뉴
// =========================

document
  .querySelectorAll(
    ".quick-card"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        openCategory(
          button.dataset.category
        );

      }
    );

  });



// =========================
// 뒤로가기
// =========================

document
  .getElementById(
    "backButton"
  )
  .addEventListener(
    "click",
    () =>
      showView("home")
  );


document
  .getElementById(
    "favoriteBackButton"
  )
  .addEventListener(
    "click",
    () =>
      showView("home")
  );



// =========================
// 검색
// =========================

searchInput
  .addEventListener(
    "input",
    renderCurrentCategory
  );



// =========================
// 즐겨찾기
// =========================

document
  .getElementById(
    "favoriteHeaderButton"
  )
  .addEventListener(
    "click",
    () => {

      renderFavorites();

      showView(
        "favorites"
      );

    }
  );



// =========================
// 문장 모달
// =========================

document
  .getElementById(
    "closeModalButton"
  )
  .addEventListener(
    "click",
    closePhraseModal
  );


document
  .getElementById(
    "modalSpeakButton"
  )
  .addEventListener(
    "click",
    () => {

      if (
        !currentModalPhrase
      ) {
        return;
      }


      speakFrench(
        currentModalPhrase.french,
        false
      );

    }
  );


document
  .getElementById(
    "modalSlowButton"
  )
  .addEventListener(
    "click",
    () => {

      if (
        !currentModalPhrase
      ) {
        return;
      }


      speakFrench(
        currentModalPhrase.french,
        true
      );

    }
  );


modal.addEventListener(
  "click",
  event => {

    if (
      event.target === modal
    ) {

      closePhraseModal();

    }

  }
);



// =========================
// 포스터
// =========================

document
  .getElementById(
    "posterButton"
  )
  .addEventListener(
    "click",
    openPoster
  );


document
  .getElementById(
    "quickPosterButton"
  )
  .addEventListener(
    "click",
    openPoster
  );


document
  .getElementById(
    "closePosterButton"
  )
  .addEventListener(
    "click",
    closePoster
  );



// =========================
// 빠른 전도
// =========================

document
  .getElementById(
    "quickEvangelismButton"
  )
  .addEventListener(
    "click",
    startQuickEvangelism
  );


document
  .getElementById(
    "quickCloseButton"
  )
  .addEventListener(
    "click",
    () =>
      showView("home")
  );


quickNextButton
  .addEventListener(
    "click",
    nextQuickPhrase
  );


quickPreviousButton
  .addEventListener(
    "click",
    previousQuickPhrase
  );


document
  .getElementById(
    "quickSpeakButton"
  )
  .addEventListener(
    "click",
    () => {

      const phrase =
        quickPhrases[
          quickIndex
        ];


      if (phrase) {

        speakFrench(
          phrase.french,
          false
        );

      }

    }
  );


document
  .getElementById(
    "quickSlowButton"
  )
  .addEventListener(
    "click",
    () => {

      const phrase =
        quickPhrases[
          quickIndex
        ];


      if (phrase) {

        speakFrench(
          phrase.french,
          true
        );

      }

    }
  );



// =========================
// 온라인 / 오프라인
// =========================

window.addEventListener(
  "online",
  updateNetworkStatus
);


window.addEventListener(
  "offline",
  updateNetworkStatus
);



// =========================
// Service Worker
// =========================

if (
  "serviceWorker"
  in navigator
) {

  window.addEventListener(
    "load",
    () => {

      navigator
        .serviceWorker
        .register(
          "./service-worker.js"
        )

        .catch(
          error => {

            console.error(
              "Service Worker 등록 실패:",
              error
            );

          }
        );

    }
  );

}



// =========================
// 시작
// =========================

renderHomePhrases();

renderFavorites();

updateNetworkStatus();