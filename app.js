/**
 * Aplicação principal - Integração do agente com a interface
 */

// Inicializa o agente
const agent = new MessageAgent({
  name: 'Assistente de Conversão',
  maxHistoryLength: 100
});

// Elementos do DOM
const agentChat = document.getElementById('agent-chat');
const agentMessages = document.getElementById('agent-messages');
const agentInput = document.getElementById('agent-input');
const sendMessageBtn = document.getElementById('send-message');
const toggleChatBtn = document.getElementById('toggle-chat');

// Estado do chat
let isChatOpen = true;

/**
 * Adiciona uma mensagem ao chat
 */
function addMessageToUI(message, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = isUser ? 'message user-message' : 'message agent-message';

  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';
  messageContent.textContent = message;

  const timestamp = document.createElement('span');
  timestamp.className = 'message-time';
  timestamp.textContent = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });

  messageDiv.appendChild(messageContent);
  messageDiv.appendChild(timestamp);
  agentMessages.appendChild(messageDiv);

  // Scroll para a última mensagem
  agentMessages.scrollTop = agentMessages.scrollHeight;
}

/**
 * Processa e envia mensagem
 */
function sendMessage() {
  const message = agentInput.value.trim();

  if (!message) return;

  // Adiciona mensagem do usuário
  addMessageToUI(message, true);

  // Limpa o input
  agentInput.value = '';

  // Simula digitação do agente
  setTimeout(() => {
    const response = agent.respond(message);
    addMessageToUI(response.message, false);
  }, 500);
}

/**
 * Toggle do chat (minimizar/maximizar)
 */
function toggleChat() {
  isChatOpen = !isChatOpen;

  if (isChatOpen) {
    agentChat.classList.remove('minimized');
    toggleChatBtn.textContent = '_';
  } else {
    agentChat.classList.add('minimized');
    toggleChatBtn.textContent = '+';
  }
}

/**
 * Inicialização
 */
function init() {
  // Mensagem de boas-vindas
  setTimeout(() => {
    addMessageToUI('Olá! Sou seu assistente virtual. Como posso ajudar?', false);
  }, 1000);

  // Event listeners
  sendMessageBtn.addEventListener('click', sendMessage);
  toggleChatBtn.addEventListener('click', toggleChat);

  agentInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // Foco no input quando o chat é aberto
  agentInput.addEventListener('focus', () => {
    if (!isChatOpen) {
      toggleChat();
    }
  });
}

// Integração com o formulário de conversão existente
const form = document.querySelector('form');
const footer = document.querySelector('footer');
const amountInput = document.getElementById('amount');
const currencySelect = document.getElementById('currency');
const description = document.getElementById('description');
const result = document.getElementById('result');

// Taxas de câmbio (simuladas - em produção viriam de uma API)
const exchangeRates = {
  USD: 4.86,
  EUR: 5.32,
  GBP: 6.15
};

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const amount = parseFloat(amountInput.value);
    const currency = currencySelect.value;

    if (!amount || !currency) {
      addMessageToUI('Por favor, preencha todos os campos!', false);
      return;
    }

    const rate = exchangeRates[currency];
    const convertedAmount = amount * rate;

    // Atualiza a interface
    const currencySymbols = {
      USD: 'US$',
      EUR: '€',
      GBP: '£'
    };

    description.textContent = `${currencySymbols[currency]} 1 = R$ ${rate.toFixed(2)}`;
    result.textContent = `${convertedAmount.toFixed(2).replace('.', ',')} Reais`;

    footer.classList.add('show-result');

    // Notifica o agente
    addMessageToUI(
      `Conversão realizada: ${currencySymbols[currency]} ${amount.toFixed(2)} = R$ ${convertedAmount.toFixed(2).replace('.', ',')}`,
      false
    );
  });
}

// Inicializa a aplicação quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Exporta funções úteis para debugging
window.agentDebug = {
  getHistory: () => agent.getHistory(),
  clearHistory: () => agent.clearHistory(),
  addResponse: (category, response) => agent.addCustomResponse(category, response),
  agent: agent
};
