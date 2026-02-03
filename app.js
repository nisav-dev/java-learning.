const state = {
  topics: [],
  currentTopicIndex: -1,
  currentQuestionIndex: 0,
  wordItems: [],
  assignments: [],
  wordUsage: new Map(),
  selectedWordId: null
};

const dom = {
  topicList: document.getElementById("topic-list"),
  topicTitle: document.getElementById("topic-title"),
  progress: document.getElementById("progress"),
  prompt: document.getElementById("prompt"),
  codeBlock: document.getElementById("code-block"),
  wordList: document.getElementById("word-list"),
  feedback: document.getElementById("feedback"),
  explanation: document.getElementById("explanation"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  checkBtn: document.getElementById("check-btn"),
  resetBtn: document.getElementById("reset-btn")
};

function init() {
  if (!window.QUESTIONS_DATA || !Array.isArray(window.QUESTIONS_DATA.topics)) {
    dom.prompt.textContent =
      "לא נמצא מאגר שאלות. ודאו שקיים קובץ questions.js עם הנתונים.";
    return;
  }

  state.topics = window.QUESTIONS_DATA.topics;
  renderTopics();
  bindEvents();
}

function bindEvents() {
  dom.prevBtn.addEventListener("click", () => navigateQuestion(-1));
  dom.nextBtn.addEventListener("click", () => navigateQuestion(1));
  dom.checkBtn.addEventListener("click", checkAnswers);
  dom.resetBtn.addEventListener("click", resetCurrentQuestion);
}

function renderTopics() {
  dom.topicList.innerHTML = "";

  state.topics.forEach((topic, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-button";
    button.textContent = topic.title;
    button.addEventListener("click", () => selectTopic(index));
    dom.topicList.appendChild(button);
  });

  if (state.topics.length > 0) {
    selectTopic(0);
  }
}

function selectTopic(index) {
  state.currentTopicIndex = index;
  state.currentQuestionIndex = 0;

  document
    .querySelectorAll(".topic-button")
    .forEach((button, i) => {
      button.classList.toggle("active", i === index);
    });

  renderQuestion();
}

function getCurrentTopic() {
  return state.topics[state.currentTopicIndex] || null;
}

function getCurrentQuestion() {
  const topic = getCurrentTopic();
  if (!topic || !Array.isArray(topic.questions)) {
    return null;
  }
  return topic.questions[state.currentQuestionIndex] || null;
}

function navigateQuestion(delta) {
  const topic = getCurrentTopic();
  if (!topic) return;

  const total = topic.questions.length;
  let nextIndex = state.currentQuestionIndex + delta;
  if (nextIndex < 0) nextIndex = total - 1;
  if (nextIndex >= total) nextIndex = 0;
  state.currentQuestionIndex = nextIndex;
  renderQuestion();
}

function renderQuestion() {
  const topic = getCurrentTopic();
  const question = getCurrentQuestion();

  if (!topic || !question) {
    dom.prompt.textContent = "אין שאלות להצגה בנושא זה.";
    return;
  }

  dom.topicTitle.textContent = topic.title;
  dom.progress.textContent = `שאלה ${
    state.currentQuestionIndex + 1
  } מתוך ${topic.questions.length}`;
  dom.prompt.textContent = question.prompt;

  state.selectedWordId = null;
  buildWordItems(question);
  state.assignments = new Array(question.answers.length).fill(null);
  state.wordUsage = new Map();

  renderCode(question);
  renderWordBank();
  clearFeedback();
  renderExplanation(question, false);
}

function buildWordItems(question) {
  const bank = Array.isArray(question.wordBank)
    ? question.wordBank
    : question.answers;

  state.wordItems = bank.map((text, index) => ({
    id: `w${index}`,
    text
  }));
}

function renderCode(question) {
  dom.codeBlock.innerHTML = "";

  const fragments = parseCode(question.code);
  fragments.forEach((fragment) => {
    if (fragment.type === "text") {
      dom.codeBlock.appendChild(document.createTextNode(fragment.value));
      return;
    }

    const blank = document.createElement("span");
    blank.className = "blank";
    blank.dataset.blankIndex = fragment.index;
    blank.textContent = "____";

    blank.addEventListener("click", () => handleBlankClick(fragment.index));
    blank.addEventListener("dragover", (event) => event.preventDefault());
    blank.addEventListener("drop", (event) => handleDrop(event, fragment.index));

    dom.codeBlock.appendChild(blank);
  });

  updateBlankDisplay();
}

function parseCode(codeText) {
  const fragments = [];
  const regex = /\{\{(\d+)\}\}/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(codeText)) !== null) {
    if (match.index > lastIndex) {
      fragments.push({
        type: "text",
        value: codeText.slice(lastIndex, match.index)
      });
    }

    fragments.push({
      type: "blank",
      index: Number(match[1]) - 1
    });

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < codeText.length) {
    fragments.push({
      type: "text",
      value: codeText.slice(lastIndex)
    });
  }

  return fragments;
}

function renderWordBank() {
  dom.wordList.innerHTML = "";

  state.wordItems.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "word";
    button.textContent = item.text;
    button.dataset.wordId = item.id;
    button.draggable = true;

    button.addEventListener("click", () => handleWordClick(item.id));
    button.addEventListener("dragstart", (event) =>
      event.dataTransfer.setData("text/plain", item.id)
    );

    dom.wordList.appendChild(button);
  });

  updateWordBankDisplay();
}

function handleWordClick(wordId) {
  if (isWordUsed(wordId)) return;
  state.selectedWordId = state.selectedWordId === wordId ? null : wordId;
  updateWordBankDisplay();
}

function handleBlankClick(blankIndex) {
  const currentWordId = state.assignments[blankIndex];

  if (state.selectedWordId) {
    setAssignment(blankIndex, state.selectedWordId);
    state.selectedWordId = null;
  } else if (currentWordId) {
    clearAssignment(blankIndex);
  }

  updateBlankDisplay();
  updateWordBankDisplay();
}

function handleDrop(event, blankIndex) {
  event.preventDefault();
  const wordId = event.dataTransfer.getData("text/plain");
  if (!wordId || isWordUsed(wordId)) return;
  setAssignment(blankIndex, wordId);
  updateBlankDisplay();
  updateWordBankDisplay();
}

function setAssignment(blankIndex, wordId) {
  const currentWordId = state.assignments[blankIndex];

  if (currentWordId === wordId) return;

  if (currentWordId) {
    clearAssignment(blankIndex);
  }

  const occupiedIndex = state.wordUsage.get(wordId);
  if (occupiedIndex !== undefined && occupiedIndex !== blankIndex) {
    clearAssignment(occupiedIndex);
  }

  state.assignments[blankIndex] = wordId;
  state.wordUsage.set(wordId, blankIndex);
}

function clearAssignment(blankIndex) {
  const wordId = state.assignments[blankIndex];
  if (!wordId) return;

  state.assignments[blankIndex] = null;
  state.wordUsage.delete(wordId);
}

function updateBlankDisplay() {
  const blankElements = dom.codeBlock.querySelectorAll(".blank");

  blankElements.forEach((blank) => {
    const blankIndex = Number(blank.dataset.blankIndex);
    const wordId = state.assignments[blankIndex];
    const text = wordId ? getWordText(wordId) : "____";

    blank.textContent = text;
    blank.classList.toggle("filled", Boolean(wordId));
    blank.classList.remove("correct", "incorrect");
  });
}

function updateWordBankDisplay() {
  const wordButtons = dom.wordList.querySelectorAll(".word");

  wordButtons.forEach((button) => {
    const wordId = button.dataset.wordId;
    const used = isWordUsed(wordId);

    button.classList.toggle("used", used);
    button.classList.toggle("selected", state.selectedWordId === wordId);
    button.disabled = used;
  });
}

function isWordUsed(wordId) {
  return state.wordUsage.has(wordId);
}

function getWordText(wordId) {
  const item = state.wordItems.find((word) => word.id === wordId);
  return item ? item.text : "";
}

function checkAnswers() {
  const question = getCurrentQuestion();
  if (!question) return;

  let correctCount = 0;
  const blankElements = dom.codeBlock.querySelectorAll(".blank");

  blankElements.forEach((blank) => {
    const blankIndex = Number(blank.dataset.blankIndex);
    const wordId = state.assignments[blankIndex];
    const wordText = wordId ? getWordText(wordId).trim() : "";
    const expected = question.answers[blankIndex];

    if (wordText && wordText === expected) {
      blank.classList.add("correct");
      correctCount += 1;
    } else {
      blank.classList.add("incorrect");
    }
  });

  if (correctCount === question.answers.length) {
    dom.feedback.textContent = "מעולה! כל ההשלמות נכונות.";
    dom.feedback.className = "feedback success";
  } else {
    dom.feedback.textContent =
      "יש עדיין השלמות שדורשות תיקון. נסו שוב או השתמשו ברמזים.";
    dom.feedback.className = "feedback error";
  }

  renderExplanation(question, true);
}

function resetCurrentQuestion() {
  const question = getCurrentQuestion();
  if (!question) return;

  state.assignments = new Array(question.answers.length).fill(null);
  state.wordUsage = new Map();
  state.selectedWordId = null;

  updateBlankDisplay();
  updateWordBankDisplay();
  clearFeedback();
  renderExplanation(question, false);
}

function clearFeedback() {
  dom.feedback.textContent = "";
  dom.feedback.className = "feedback";
}

function renderExplanation(question, show) {
  if (question.explanation) {
    dom.explanation.textContent = `הסבר: ${question.explanation}`;
    dom.explanation.classList.toggle("show", show);
  } else {
    dom.explanation.textContent = "";
    dom.explanation.classList.remove("show");
  }
}

init();
