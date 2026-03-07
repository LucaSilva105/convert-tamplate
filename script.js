const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const chatContainer = document.getElementById('chat-container');

// Auto-responses based on keywords
const autoResponses = {
  'olá': 'Olá! Tudo bem?',
  'oi': 'Oi! Como posso ajudar você?',
  'tudo bem': 'Tudo ótimo! E você?',
  'como vai': 'Vou bem, obrigado! E você?',
  'bom dia': 'Bom dia! Tenha um ótimo dia!',
  'boa tarde': 'Boa tarde! Como posso ajudar?',
  'boa noite': 'Boa noite! Precisa de algo?',
  'obrigado': 'De nada! Estou aqui para ajudar.',
  'obrigada': 'De nada! Estou aqui para ajudar.',
  'tchau': 'Até logo! Foi um prazer conversar com você.',
  'até logo': 'Até mais! Volte sempre.',
  'ajuda': 'Claro! Estou aqui para ajudar. O que você precisa?',
  'help': 'Claro! Estou aqui para ajudar. O que você precisa?',
  'preço': 'Para informações sobre preços, entre em contato com nossa equipe comercial.',
  'horário': 'Nosso horário de atendimento é de segunda a sexta, das 9h às 18h.',
  'default': 'Recebi sua mensagem! Em breve retornarei.'
};

function getCurrentTime() {
  const now = new Date();
  return now.getHours().toString().padStart(2, '0') + ':' + 
         now.getMinutes().toString().padStart(2, '0');
}

function addMessage(text, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  
  const messageText = document.createElement('p');
  messageText.textContent = text;
  
  const timeSpan = document.createElement('span');
  timeSpan.className = 'time';
  timeSpan.textContent = getCurrentTime();
  
  messageDiv.appendChild(messageText);
  messageDiv.appendChild(timeSpan);
  chatContainer.appendChild(messageDiv);
  
  // Scroll to bottom
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function getAutoResponse(message) {
  const lowerMessage = message.toLowerCase().trim();
  
  // Check for exact matches or keywords
  for (const [keyword, response] of Object.entries(autoResponses)) {
    if (lowerMessage.includes(keyword)) {
      return response;
    }
  }
  
  return autoResponses.default;
}

function sendAutoResponse(userMessage) {
  setTimeout(() => {
    const response = getAutoResponse(userMessage);
    addMessage(response, 'received');
  }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
}

messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const messageText = messageInput.value.trim();
  
  if (messageText) {
    // Add user message
    addMessage(messageText, 'sent');
    
    // Clear input
    messageInput.value = '';
    
    // Send auto-response
    sendAutoResponse(messageText);
  }
});

// Focus input on load
messageInput.focus();
