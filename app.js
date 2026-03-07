// Elementos do DOM
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const messagesArea = document.getElementById('messagesArea');
const sentCount = document.getElementById('sentCount');
const receivedCount = document.getElementById('receivedCount');

// Contadores
let sentMessages = 0;
let receivedMessages = 0;

// Respostas automáticas
const autoResponses = [
  "Olá! Como posso ajudar você hoje?",
  "Obrigado pela sua mensagem! Vou responder em breve.",
  "Interessante! Me conte mais sobre isso.",
  "Entendo. Deixe-me processar essa informação.",
  "Ótima pergunta! Vou verificar isso para você.",
  "Recebi sua mensagem! Estou analisando...",
  "Perfeito! Vou cuidar disso agora.",
  "Compreendo sua solicitação. Um momento, por favor.",
  "Muito bem! Vamos resolver isso juntos.",
  "Sua mensagem foi recebida com sucesso!",
  "Excelente! Estou trabalhando nisso.",
  "Certo! Vou te ajudar com isso.",
  "Entendido! Processando sua solicitação...",
  "Boa! Deixe comigo.",
  "Perfeito! Já estou cuidando disso."
];

// Respostas baseadas em palavras-chave
const keywordResponses = {
  'olá': 'Olá! Seja bem-vindo! Como posso ajudar?',
  'oi': 'Oi! Tudo bem? Em que posso ser útil?',
  'bom dia': 'Bom dia! Espero que esteja tendo um ótimo dia!',
  'boa tarde': 'Boa tarde! Como posso ajudar você?',
  'boa noite': 'Boa noite! Em que posso ser útil?',
  'ajuda': 'Claro! Estou aqui para ajudar. O que você precisa?',
  'obrigado': 'De nada! Fico feliz em ajudar! 😊',
  'obrigada': 'De nada! Fico feliz em ajudar! 😊',
  'tchau': 'Até logo! Foi um prazer conversar com você!',
  'adeus': 'Até breve! Volte sempre!',
  'como vai': 'Estou muito bem, obrigado por perguntar! E você?',
  'tudo bem': 'Tudo ótimo! E com você?',
  'nome': 'Meu nome é Bot Assistant! Prazer em conhecê-lo!',
  'quem é você': 'Sou um assistente virtual criado para responder suas mensagens!',
  'hora': `Agora são ${new Date().toLocaleTimeString('pt-BR')}`,
  'data': `Hoje é ${new Date().toLocaleDateString('pt-BR')}`,
};

// Função para formatar hora
function formatTime() {
  const now = new Date();
  return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

// Função para criar mensagem
function createMessage(content, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = content;
  
  const timeDiv = document.createElement('div');
  timeDiv.className = 'message-time';
  timeDiv.textContent = formatTime();
  
  messageDiv.appendChild(contentDiv);
  messageDiv.appendChild(timeDiv);
  
  return messageDiv;
}

// Função para criar indicador de digitação
function createTypingIndicator() {
  const typingDiv = document.createElement('div');
  typingDiv.className = 'typing-indicator';
  typingDiv.id = 'typingIndicator';
  
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('span');
    typingDiv.appendChild(dot);
  }
  
  return typingDiv;
}

// Função para remover mensagem de boas-vindas
function removeWelcomeMessage() {
  const welcomeMessage = messagesArea.querySelector('.welcome-message');
  if (welcomeMessage) {
    welcomeMessage.remove();
  }
}

// Função para rolar para o final
function scrollToBottom() {
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Função para obter resposta automática
function getAutoResponse(userMessage) {
  const messageLower = userMessage.toLowerCase();
  
  // Verificar palavras-chave
  for (const [keyword, response] of Object.entries(keywordResponses)) {
    if (messageLower.includes(keyword)) {
      return response;
    }
  }
  
  // Resposta aleatória
  return autoResponses[Math.floor(Math.random() * autoResponses.length)];
}

// Função para enviar mensagem
function sendMessage(content) {
  removeWelcomeMessage();
  
  // Adicionar mensagem do usuário
  const userMessage = createMessage(content, 'sent');
  messagesArea.appendChild(userMessage);
  scrollToBottom();
  
  // Atualizar contador
  sentMessages++;
  sentCount.textContent = sentMessages;
  
  // Mostrar indicador de digitação
  const typingIndicator = createTypingIndicator();
  messagesArea.appendChild(typingIndicator);
  scrollToBottom();
  
  // Simular tempo de resposta (1-3 segundos)
  const responseTime = Math.random() * 2000 + 1000;
  
  setTimeout(() => {
    // Remover indicador de digitação
    typingIndicator.remove();
    
    // Adicionar resposta automática
    const response = getAutoResponse(content);
    const botMessage = createMessage(response, 'received');
    messagesArea.appendChild(botMessage);
    scrollToBottom();
    
    // Atualizar contador
    receivedMessages++;
    receivedCount.textContent = receivedMessages;
  }, responseTime);
}

// Event listener para o formulário
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const message = messageInput.value.trim();
  
  if (message) {
    sendMessage(message);
    messageInput.value = '';
    messageInput.focus();
  }
});

// Focar no input ao carregar a página
window.addEventListener('load', () => {
  messageInput.focus();
});

// Adicionar mensagem de boas-vindas automática após 2 segundos
setTimeout(() => {
  if (sentMessages === 0) {
    const welcomeMsg = messagesArea.querySelector('.welcome-message');
    if (welcomeMsg) {
      const hint = document.createElement('p');
      hint.textContent = '💡 Dica: Experimente enviar "olá", "ajuda" ou qualquer mensagem!';
      hint.style.marginTop = '1rem';
      hint.style.color = '#4a5dcd';
      welcomeMsg.appendChild(hint);
    }
  }
}, 2000);
