
const micBtn = document.getElementById("micBtn");
const stopBtn = document.getElementById("stopBtn");
const sendBtn = document.getElementById("sendBtn");

const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const statusText = document.getElementById("statusText");
const language = document.getElementById("language");
const reactor = document.getElementById("reactor");

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;
let listening = false;

// Check browser voice recognition support
if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = language.value;

  recognition.onstart = () => {
    listening = true;
    reactor.classList.add("active");
    statusText.textContent = "Listening to your command...";
  };

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript;

    userInput.value = command;
    addMessage("You: " + command, "user");

    processCommand(command);
  };

  recognition.onerror = (event) => {
    statusText.textContent =
      "Voice error: " + event.error;
  };

  recognition.onend = () => {
    listening = false;
    reactor.classList.remove("active");

    if (statusText.textContent.includes("Listening")) {
      statusText.textContent = "Ready, Boss.";
    }
  };

} else {
  statusText.textContent =
    "Voice recognition not supported in this browser.";
}

// Start microphone
micBtn.addEventListener("click", () => {
  if (!recognition) {
    alert("Please use a supported browser such as Chrome.");
    return;
  }

  if (listening) return;

  recognition.lang = language.value;

  try {
    recognition.start();
  } catch (error) {
    statusText.textContent = "Please try again.";
  }
});

// Stop microphone and speech
stopBtn.addEventListener("click", () => {
  if (recognition && listening) {
    recognition.stop();
  }

  window.speechSynthesis.cancel();

  reactor.classList.remove("active");
  statusText.textContent = "System stopped.";
});

// Language selection
language.addEventListener("change", () => {
  if (recognition) {
    recognition.lang = language.value;
  }

  window.speechSynthesis.cancel();
});

// Add messages
function addMessage(text, type) {
  const div = document.createElement("div");

  div.className = "message " + type;
  div.textContent = text;

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Automatic speaking
function speak(text) {
  if (!("speechSynthesis" in window)) {
    statusText.textContent = "Voice output unavailable.";
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = language.value;
  speech.rate = 0.95;
  speech.pitch = 1;

  speech.onstart = () => {
    statusText.textContent = "JARVIS is speaking...";
    reactor.classList.add("active");
  };

  speech.onend = () => {
    statusText.textContent = "Ready, Boss.";
    reactor.classList.remove("active");
  };

  speech.onerror = () => {
    statusText.textContent = "Voice output error.";
    reactor.classList.remove("active");
  };

  window.speechSynthesis.speak(speech);
}

// Basic Stage 1 commands
function processCommand(command) {
  const text = command.toLowerCase().trim();
  let answer = "";

  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("హలో")
  ) {
    answer = language.value === "te-IN"
      ? "హలో బాస్! నేను మీకు ఎలా సహాయం చేయగలను?"
      : "Hello Boss! How can I help you?";
  }

  else if (
    text.includes("your name") ||
    text.includes("నీ పేరు")
  ) {
    answer = language.value === "te-IN"
      ? "నా పేరు జార్విస్ ప్రో."
      : "My name is JARVIS PRO.";
  }

  else if (
    text.includes("time") ||
    text.includes("సమయం")
  ) {
    answer = language.value === "te-IN"
      ? "ప్రస్తుత సమయం " +
        new Date().toLocaleTimeString("en-IN")
      : "The current time is " +
        new Date().toLocaleTimeString();
  }

  else if (
    text.includes("date") ||
    text.includes("తేదీ")
  ) {
    answer = language.value === "te-IN"
      ? "ఈరోజు తేదీ " +
        new Date().toLocaleDateString("en-IN")
      : "Today's date is " +
        new Date().toDateString();
  }

  else if (
    text.includes("how are you") ||
    text.includes("ఎలా ఉన్నావు")
  ) {
    answer = language.value === "te-IN"
      ? "నేను బాగున్నాను బాస్. మీకు సహాయం చేయడానికి సిద్ధంగా ఉన్నాను."
      : "I am doing great, Boss. Ready to assist you.";
  }

  else if (
    text.includes("stop speaking") ||
    text.includes("మాట్లాడటం ఆపు")
  ) {
    window.speechSynthesis.cancel();
    answer = language.value === "te-IN"
      ? "సరే బాస్."
      : "Okay Boss.";
  }

  else {
    answer = language.value === "te-IN"
      ? "బాస్, ఈ కమాండ్ ఇంకా నా సిస్టమ్‌లో లేదు. తరువాతి వెర్షన్‌లో AI బ్రెయిన్ జోడిస్తాము."
      : "Boss, this command is not available yet. We will add the AI Brain in the next version.";
  }

  addMessage("JARVIS: " + answer, "jarvis");
  speak(answer);
}

// Send typed message
function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  addMessage("You: " + message, "user");

  userInput.value = "";

  processCommand(message);
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

console.log("JARVIS PRO Stage 1 initialized.");
