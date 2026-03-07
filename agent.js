/**
 * Message Response Agent
 * Agente para responder mensagens automaticamente
 */

class MessageAgent {
  constructor(config = {}) {
    this.name = config.name || 'Agente de Conversão';
    this.responses = config.responses || this.getDefaultResponses();
    this.conversationHistory = [];
    this.maxHistoryLength = config.maxHistoryLength || 50;
  }

  /**
   * Respostas padrão do agente
   */
  getDefaultResponses() {
    return {
      greeting: [
        'Olá! Como posso ajudar você hoje?',
        'Oi! Estou aqui para ajudar com conversões de moeda.',
        'Bem-vindo! Precisa converter alguma moeda?'
      ],
      help: [
        'Posso ajudar você a converter valores entre Real (BRL) e outras moedas como Dólar (USD), Euro (EUR) e Libra Esterlina (GBP).',
        'Para converter, selecione a moeda e digite o valor. É simples e rápido!',
        'Use o formulário acima para fazer conversões de moeda em tempo real.'
      ],
      error: [
        'Desculpe, não entendi sua mensagem. Você pode reformular?',
        'Hmm, não consegui processar isso. Pode tentar de novo?',
        'Não compreendi. Tente fazer uma pergunta sobre conversão de moedas.'
      ],
      conversion: [
        'Ótimo! Use o formulário acima para converter seu valor.',
        'Perfeito! Selecione a moeda e digite o valor para converter.',
        'Vamos lá! Preencha os campos acima e clique em "Converter em reais".'
      ],
      currencies: [
        'Trabalhamos com Dólar Americano (USD), Euro (EUR) e Libra Esterlina (GBP).',
        'Você pode converter de USD, EUR ou GBP para Reais (BRL).',
        'As moedas disponíveis são: Dólar, Euro e Libra Esterlina.'
      ],
      thanks: [
        'De nada! Estou sempre aqui para ajudar.',
        'Por nada! Volte sempre que precisar.',
        'Fico feliz em ajudar! Até logo!'
      ]
    };
  }

  /**
   * Analisa a mensagem e determina a intenção
   */
  analyzeIntent(message) {
    const messageLower = message.toLowerCase().trim();

    // Saudações
    if (/^(oi|olá|ola|hey|ei|bom dia|boa tarde|boa noite)/.test(messageLower)) {
      return 'greeting';
    }

    // Agradecimentos
    if (/(obrigad[oa]|valeu|thanks|muito obrigad[oa])/.test(messageLower)) {
      return 'thanks';
    }

    // Ajuda
    if (/(ajuda|help|como|funciona|o que)/.test(messageLower)) {
      return 'help';
    }

    // Conversão
    if (/(converter|conversão|conversao|calcular|quanto)/.test(messageLower)) {
      return 'conversion';
    }

    // Moedas
    if (/(moeda|dolar|dólar|euro|libra|usd|eur|gbp|brl|real)/.test(messageLower)) {
      return 'currencies';
    }

    // Padrão: erro/não compreendido
    return 'error';
  }

  /**
   * Seleciona uma resposta aleatória de uma categoria
   */
  getRandomResponse(category) {
    const responses = this.responses[category] || this.responses.error;
    const randomIndex = Math.floor(Math.random() * responses.length);
    return responses[randomIndex];
  }

  /**
   * Processa uma mensagem e retorna uma resposta
   */
  respond(message) {
    if (!message || message.trim() === '') {
      return this.getRandomResponse('error');
    }

    // Adiciona à história
    this.addToHistory('user', message);

    // Analisa a intenção
    const intent = this.analyzeIntent(message);

    // Gera resposta
    const response = this.getRandomResponse(intent);

    // Adiciona resposta à história
    this.addToHistory('agent', response);

    return {
      message: response,
      intent: intent,
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Adiciona mensagem ao histórico
   */
  addToHistory(role, message) {
    this.conversationHistory.push({
      role: role,
      message: message,
      timestamp: new Date().toISOString()
    });

    // Limita o tamanho do histórico
    if (this.conversationHistory.length > this.maxHistoryLength) {
      this.conversationHistory.shift();
    }
  }

  /**
   * Retorna o histórico de conversação
   */
  getHistory() {
    return this.conversationHistory;
  }

  /**
   * Limpa o histórico
   */
  clearHistory() {
    this.conversationHistory = [];
  }

  /**
   * Adiciona resposta customizada
   */
  addCustomResponse(category, response) {
    if (!this.responses[category]) {
      this.responses[category] = [];
    }
    this.responses[category].push(response);
  }

  /**
   * Processa múltiplas mensagens em sequência
   */
  async respondBatch(messages) {
    return messages.map(msg => this.respond(msg));
  }

  /**
   * Reseta o agente ao estado inicial
   */
  reset() {
    this.clearHistory();
  }
}

// Exporta a classe para uso global
if (typeof window !== 'undefined') {
  window.MessageAgent = MessageAgent;
}

// Exporta para Node.js se disponível
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MessageAgent;
}
