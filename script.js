// script.js

function sendMessage() {
  const userInput = document.getElementById("user-input").value;
  if (userInput.trim() === "") return;

  const chatBox = document.getElementById("chat-box");

  // Show user's message
  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = userInput;
  chatBox.appendChild(userMessage);

  // Bot's reply
  const botMessage = document.createElement("div");
  botMessage.className = "bot-message";
  botMessage.textContent = getBotReply(userInput);
  chatBox.appendChild(botMessage);

  // Clear input field
  document.getElementById("user-input").value = "";

  // Scroll to the bottom
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Bot reply based on mood
function getBotReply(message) {
  const mood = message.toLowerCase();

  if (mood.includes("sad") || mood.includes("down") || mood.includes("bad")) {
    return "I'm sorry you're feeling this way 🥺. I'm sending you a big virtual hug! 💖";
  } else if (mood.includes("happy") || mood.includes("good") || mood.includes("great")) {
    return "Yay! That's wonderful to hear! 🌈 Keep shining! ✨";
  } else if (mood.includes("angry") || mood.includes("mad")) {
    return "Take a deep breath 🧘‍♀️... It's okay to feel angry sometimes. I'm here for you. 💕";
  } else if (mood.includes("anxious") || mood.includes("nervous")) {
    return "Everything will be alright 🌸. You're stronger than you think! 🌟";
  } else {
    return "Thank you for sharing your feelings with me 💬. I'm always here to listen! 🐣";
  }
}

function sendMessage() {
  const userInput = document.getElementById("user-input").value;
  if (userInput.trim() === "") return;

  const chatBox = document.getElementById("chat-box");

  // Show user's message
  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = userInput;
  chatBox.appendChild(userMessage);

  // Bot's typing placeholder
  const botMessage = document.createElement("div");
  botMessage.className = "bot-message";
  botMessage.textContent = "Typing...";
  chatBox.appendChild(botMessage);

  chatBox.scrollTop = chatBox.scrollHeight;

  // Simulate typing delay
  setTimeout(() => {
    typeBotReply(botMessage, getBotReply(userInput));
  }, 1000); // 1 second delay before typing starts
}

// Bot reply based on mood
function getBotReply(message) {
  const mood = message.toLowerCase();

  if (mood.includes("sad") || mood.includes("down") || mood.includes("bad")) {
    return "I'm sorry you're feeling this way 🥺. I'm sending you a big virtual hug! 💖";
  } else if (mood.includes("happy") || mood.includes("good") || mood.includes("great")) {
    return "Yay! That's wonderful to hear! 🌈 Keep shining! ✨";
  } else if (mood.includes("angry") || mood.includes("mad")) {
    return "Take a deep breath 🧘‍♀️... It's okay to feel angry sometimes. I'm here for you. 💕";
  } else if (mood.includes("anxious") || mood.includes("nervous")) {
    return "Everything will be alright 🌸. You're stronger than you think! 🌟";
  } else {
    return "Thank you for sharing your feelings with me 💬. I'm always here to listen! 🐣";
  }
}

// Type text letter by letter
function typeBotReply(botMessageElement, fullText) {
  botMessageElement.textContent = "";
  let index = 0;
  const typingSpeed = 50; // milliseconds per character

  function type() {
    if (index < fullText.length) {
      botMessageElement.textContent += fullText.charAt(index);
      index++;
      setTimeout(type, typingSpeed);
    }
  }
  type();
}
// script.js

function sendMessage() {
  const userInput = document.getElementById("user-input").value;
  if (userInput.trim() === "") return;

  const chatBox = document.getElementById("chat-box");

  // Show user's message
  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = userInput;
  chatBox.appendChild(userMessage);

  // Bot's typing placeholder
  const botMessage = document.createElement("div");
  botMessage.className = "bot-message";
  botMessage.textContent = "Typing...";
  chatBox.appendChild(botMessage);

  chatBox.scrollTop = chatBox.scrollHeight;

  // Simulate typing delay
  setTimeout(() => {
    typeBotReply(botMessage, getBotReply(userInput));
  }, 1000); // 1 second delay before typing starts
}

// Bot reply based on sentiment analysis (keywords for simplicity)
function getBotReply(message) {
  const sentiment = analyzeSentiment(message.toLowerCase());

  switch (sentiment) {
    case "sad":
      return "I'm sorry you're feeling this way 🥺. I'm sending you a big virtual hug! 💖";
    case "happy":
      return "Yay! That's wonderful to hear! 🌈 Keep shining! ✨";
    case "angry":
      return "Take a deep breath 🧘‍♀️... It's okay to feel angry sometimes. I'm here for you. 💕";
    case "anxious":
      return "Everything will be alright 🌸. You're stronger than you think! 🌟";
    default:
      return "Thank you for sharing your feelings with me 💬. I'm always here to listen! 🐣";
  }
}

// Simple Sentiment Analysis (basic keyword matching)
function analyzeSentiment(text) {
  const happyWords = ["happy", "good", "great", "joy", "excited"];
  const sadWords = ["sad", "down", "bad", "depressed", "unhappy"];
  const angryWords = ["angry", "mad", "furious", "rage"];
  const anxiousWords = ["anxious", "nervous", "worried", "uneasy"];

  if (containsKeyword(text, happyWords)) return "happy";
  if (containsKeyword(text, sadWords)) return "sad";
  if (containsKeyword(text, angryWords)) return "angry";
  if (containsKeyword(text, anxiousWords)) return "anxious";
  
  return "neutral"; // If no keywords match
}

function containsKeyword(text, keywords) {
  for (let word of keywords) {
    if (text.includes(word)) return true;
  }
  return false;
}

// Type text letter by letter
function typeBotReply(botMessageElement, fullText) {
  botMessageElement.textContent = "";
  let index = 0;
  const typingSpeed = 50; // milliseconds per character

  function type() {
    if (index < fullText.length) {
      botMessageElement.textContent += fullText.charAt(index);
      index++;
      setTimeout(type, typingSpeed);
    }
  }
  type();
}
