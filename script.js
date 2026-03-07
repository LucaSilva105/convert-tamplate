const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messagesContainer = document.getElementById('messages');

// Auto-responses
const responses = [
  'Entendi! Obrigado pela mensagem.',
  'Interessante! Conte-me mais.',
  'Estou aqui para ajudar!',
  'Boa pergunta! Deixe-me pensar...',
  'Compreendo perfeitamente.',
  'Isso faz sentido!',
  'Posso ajudar com isso.',
  'Excelente ponto!',
  'Vou verificar isso para você.',
  'Claro! Estou à disposição.'
];

function getTimeString() {
  const now = new Date();
  return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function addMessage(text, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;
  
  const timeDiv = document.createElement('div');
  timeDiv.className = 'message-time';
  timeDiv.textContent = getTimeString();
  
  messageDiv.appendChild(contentDiv);
  messageDiv.appendChild(timeDiv);
  messagesContainer.appendChild(messageDiv);
  
  // Scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getRandomResponse() {
  return responses[Math.floor(Math.random() * responses.length)];
}

messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const messageText = messageInput.value.trim();
  if (!messageText) return;
  
  // Add user message
  addMessage(messageText, 'sent');
  
  // Clear input
  messageInput.value = '';
  
  // Simulate typing delay and add auto-response
  setTimeout(() => {
    addMessage(getRandomResponse(), 'received');
  }, 500 + Math.random() * 1000);
});

// Focus input on load
messageInput.focus();
