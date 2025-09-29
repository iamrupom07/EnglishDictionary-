// Load all levels from API
const loadLevel = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((res) => res.json())
    .then((resdata) => displayLevel(resdata.data));
};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadingmanage = (status) => {
  if (status == true) {
    document.getElementById("loading-Container").classList.remove("hidden");

    document.getElementById("cards").classList.add("hidden");
  } else {
    document.getElementById("loading-Container").classList.add("hidden");

    document.getElementById("cards").classList.remove("hidden");
  }
};
// Remove active class from all level buttons
const removeActive = () => {
  const activeLesson = document.getElementsByClassName("activelesson");
  Array.from(activeLesson).forEach((btn) => {
    btn.classList.remove("active");
  });
};

// Load vocabulary words for a specific level
const loadWords = (id) => {
  loadingmanage(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((respons) => {
      removeActive();
      const clickBtn = document.getElementById(`level-btn-${id}`);
      clickBtn.classList.add("active");
      displayCards(respons.data);
    });

  document.getElementById("defult").classList.add("hidden");
  document.getElementById("lesson").classList.remove("hidden");
};

// Load details for a specific word
const loadwordDeatils = (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((resdata) => displaywordDeatils(resdata.data));
};

// Display word details in modal
const displaywordDeatils = (details) => {
  const levelContainer = document.getElementById("details-Container");
  levelContainer.innerHTML = `
    <div class="card flex flex-col gap-5 bg-white p-10">
      <div class="card-text space-y-3">
        <p class="text-2xl font-bold">${details.word || "Word Not Found"}</p>
        <p><span class="font-bold">Meaning /Pronunciation: </span>"${
          details.meaning || "Meaning Not Found"
        } / ${details.pronunciation || "Pronunciation Not Found"}"</p>
        <p><span class="font-bold">Sentence: </span>${
          details.sentence || "Meaning Not Found"
        }</p>
        <p><span class="font-bold">Synonyms: </span>${
          details.synonyms || "Meaning Not Found"
        }</p>
        <p><span class="font-bold">PartsOfSpeech: </span>${
          details.partsOfSpeech || "Meaning Not Found"
        }</p>
      </div>
    </div>
  `;
  document.getElementById("word_modal").showModal();
};

// Display level buttons
const displayLevel = (levels) => {
  const levelContainer = document.getElementById("levels");
  levelContainer.innerHTML = "";

  levels.forEach((level) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <button
        class="btn activelesson btn-outline hover:bg-blue-700 hover:text-white text-blue-700"
        onclick="loadWords(${level.level_no})"
        id="level-btn-${level.level_no}"
      >
        <i class="fa-solid fa-book-open"></i> Level ${level.level_no}
      </button>
    `;
    levelContainer.appendChild(div);
  });
};

// Display vocabulary cards
const displayCards = (cards) => {
  const cardContainer = document.getElementById("cards");
  cardContainer.innerHTML = "";

  if (cards.length === 0) {
    cardContainer.innerHTML = `
      <div class="text-center p-12 bg-gray-100 space-y-2 rounded-2xl col-span-3 row-span-2 flex flex-col justify-center items-center">
        <img src="./assets/alert-error.png">
        <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <p class="text-3xl font-bold">নেক্সট Lesson এ যান</p>
      </div>
    `;
    loadingmanage(false);
    return;
  }

  cards.forEach((card) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="card flex flex-col gap-5 bg-white p-10">
        <div class="card-text space-y-3">
          <p class="text-2xl font-bold">${card.word || "Word Not Found"}</p>
          <p>Meaning /Pronunciation</p>
          <p>"${card.meaning || "Meaning Not Found"} / ${
      card.pronunciation || "Pronunciation Not Found"
    }"</p>
        </div>
        <div class="card-btn flex justify-between">
          <button class="btn btn-square" onclick="loadwordDeatils(${card.id})">
            <img src="./assets/fi-sr-info.png" alt="">
          </button>
          <button class="btn btn-square" onclick="pronounceWord('${
            card.word
          }')">
            <img src="./assets/fi-sr-volume.png" alt="">
          </button>
        </div>
      </div>
    `;
    cardContainer.appendChild(div);
    loadingmanage(false);
  });
};

// Initialize levels on page load
loadLevel();

document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();

  const url = "https://openapi.programming-hero.com/api/words/all";
  fetch(url)
    .then((res) => res.json())
    .then((words) => {
      const allwords = words.data;
      const filterwords = allwords.filter((word) =>
        word.word.toLowerCase().includes(searchValue)
      );
      displayCards(filterwords);
    });
});
