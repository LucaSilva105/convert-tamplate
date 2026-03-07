const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const messagesContainer = document.getElementById('messagesContainer');

const autoResponses = [
  "Entendi! Como posso ajudar mais?",
  "Interessante! Me conte mais sobre isso.",
  "Estou aqui para ajudar!",
  "Compreendo perfeitamente.",
  "Isso faz sentido! Alguma dúvida?",
  "Legal! Posso te ajudar com mais alguma coisa?",
  "Certo! Vou processar essa informação.",
  "Obrigado pela mensagem!",
  "Entendido! Posso esclarecer algo mais?",
  "Que ótimo! Fico feliz em ajudar."
];

function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function createMessageElement(text, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  
  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';
  
  const messageParagraph = document.createElement('p');
  messageParagraph.textContent = text;
  
  const timestamp = document.createElement('span');
  timestamp.className = 'timestamp';
  timestamp.textContent = getCurrentTime();
  
  messageContent.appendChild(messageParagraph);
  messageContent.appendChild(timestamp);
  messageDiv.appendChild(messageContent);
  
  return messageDiv;
}

function addMessage(text, type) {
  const messageElement = createMessageElement(text, type);
  messagesContainer.appendChild(messageElement);
  
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getRandomResponse() {
  const randomIndex = Math.floor(Math.random() * autoResponses.length);
  return autoResponses[randomIndex];
}

function simulateTyping() {
  const typingIndicator = document.createElement('div');
  typingIndicator.className = 'message received';
  typingIndicator.id = 'typingIndicator';
  
  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';
  messageContent.innerHTML = '<p>...</p>';
  
  typingIndicator.appendChild(messageContent);
  messagesContainer.appendChild(typingIndicator);
  
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  
  return typingIndicator;
}

function removeTypingIndicator(indicator) {
  if (indicator && indicator.parentNode) {
    indicator.parentNode.removeChild(indicator);
  }
}

function sendAutoResponse() {
  const typingIndicator = simulateTyping();
  
  setTimeout(() => {
    removeTypingIndicator(typingIndicator);
    const response = getRandomResponse();
    addMessage(response, 'received');
  }, 1000 + Math.random() * 1500);
}

messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const messageText = messageInput.value.trim();
  
  if (messageText === '') {
    return;
  }
  
  addMessage(messageText, 'sent');
  
  messageInput.value = '';
  
  sendAutoResponse();
});

messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    messageForm.dispatchEvent(new Event('submit'));
  }
});

messageInput.focus();
