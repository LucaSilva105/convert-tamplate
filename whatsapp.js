/**
 * WhatsApp Message Responder
 * Sistema para responder mensagens no WhatsApp Web
 */

class WhatsAppResponder {
  constructor() {
    this.connected = false;
    this.autoReplyEnabled = true;
    this.autoReplyMessage = "Olá! Obrigado pela sua mensagem. Responderei em breve! 😊";
    this.messages = [];
    this.activityLog = [];
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.addLog("Sistema iniciado. Aguardando conexão...", "info");
    this.updateStatus(false);
  }

  setupEventListeners() {
    // Botão de conectar
    const connectBtn = document.getElementById("connect-btn");
    connectBtn.addEventListener("click", () => this.handleConnect());

    // Formulário de resposta automática
    const autoReplyForm = document.getElementById("auto-reply-form");
    autoReplyForm.addEventListener("submit", (e) => this.handleAutoReplySubmit(e));

    // Formulário de mensagem manual
    const manualReplyForm = document.getElementById("manual-reply-form");
    manualReplyForm.addEventListener("submit", (e) => this.handleManualReplySubmit(e));

    // Checkbox de ativar/desativar respostas automáticas
    const autoReplyCheckbox = document.getElementById("auto-reply-enabled");
    autoReplyCheckbox.addEventListener("change", (e) => {
      this.autoReplyEnabled = e.target.checked;
      this.addLog(
        `Respostas automáticas ${this.autoReplyEnabled ? "ativadas" : "desativadas"}`,
        "info"
      );
    });
  }

  handleConnect() {
    if (this.connected) {
      this.disconnect();
    } else {
      this.connect();
    }
  }

  connect() {
    this.addLog("Tentando conectar ao WhatsApp Web...", "info");
    
    // Simulação de conexão (em produção, isso usaria WhatsApp Web API ou biblioteca)
    setTimeout(() => {
      this.connected = true;
      this.updateStatus(true);
      this.addLog("Conectado ao WhatsApp Web com sucesso! ✓", "success");
      
      // Simular recebimento de mensagens
      this.startMessageSimulation();
    }, 2000);
  }

  disconnect() {
    this.connected = false;
    this.updateStatus(false);
    this.addLog("Desconectado do WhatsApp Web", "warning");
  }

  updateStatus(connected) {
    const statusBox = document.getElementById("connection-status");
    const statusText = document.getElementById("status-text");
    const connectBtn = document.getElementById("connect-btn");

    if (connected) {
      statusBox.classList.remove("disconnected");
      statusBox.classList.add("connected");
      statusText.textContent = "Conectado";
      connectBtn.textContent = "Desconectar";
      connectBtn.classList.remove("btn-primary");
      connectBtn.classList.add("btn-error");
    } else {
      statusBox.classList.remove("connected");
      statusBox.classList.add("disconnected");
      statusText.textContent = "Desconectado";
      connectBtn.textContent = "Conectar ao WhatsApp Web";
      connectBtn.classList.remove("btn-error");
      connectBtn.classList.add("btn-primary");
    }
  }

  handleAutoReplySubmit(e) {
    e.preventDefault();
    
    const replyMessage = document.getElementById("reply-message").value;
    this.autoReplyMessage = replyMessage;
    
    this.addLog("Configurações de resposta automática salvas", "success");
    
    // Mostrar feedback visual
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "✓ Salvo!";
    submitBtn.style.background = "#25D366";
    
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.style.background = "";
    }, 2000);
  }

  handleManualReplySubmit(e) {
    e.preventDefault();
    
    const phoneNumber = document.getElementById("phone-number").value;
    const message = document.getElementById("manual-message").value;
    
    if (!this.connected) {
      this.addLog("Erro: Conecte ao WhatsApp Web primeiro", "error");
      alert("Por favor, conecte ao WhatsApp Web primeiro!");
      return;
    }
    
    this.sendMessage(phoneNumber, message, true);
    
    // Limpar formulário
    document.getElementById("phone-number").value = "";
    document.getElementById("manual-message").value = "";
  }

  sendMessage(to, message, isManual = false) {
    this.addLog(
      `${isManual ? "Mensagem manual" : "Resposta automática"} enviada para ${to}`,
      "success"
    );
    
    // Em produção, aqui seria a integração real com WhatsApp Web API
    console.log(`Enviando mensagem para ${to}: ${message}`);
    
    // Simular envio bem-sucedido
    return true;
  }

  receiveMessage(from, message, timestamp) {
    const messageObj = {
      from,
      message,
      timestamp,
      replied: false
    };
    
    this.messages.unshift(messageObj);
    this.displayMessage(messageObj);
    
    this.addLog(`Nova mensagem recebida de ${from}`, "info");
    
    // Enviar resposta automática se estiver habilitado
    if (this.autoReplyEnabled && this.connected) {
      setTimeout(() => {
        this.sendAutoReply(from, messageObj);
      }, 1000);
    }
  }

  sendAutoReply(to, originalMessage) {
    const sent = this.sendMessage(to, this.autoReplyMessage, false);
    
    if (sent) {
      originalMessage.replied = true;
      this.updateMessageDisplay(originalMessage);
    }
  }

  displayMessage(messageObj) {
    const messagesContainer = document.getElementById("messages-container");
    
    // Remover estado vazio
    const emptyState = messagesContainer.querySelector(".empty-state");
    if (emptyState) {
      emptyState.remove();
    }
    
    const messageElement = document.createElement("div");
    messageElement.className = "message-item";
    messageElement.dataset.timestamp = messageObj.timestamp;
    
    const time = new Date(messageObj.timestamp).toLocaleTimeString("pt-BR");
    
    messageElement.innerHTML = `
      <div class="message-header">
        <span class="message-sender">${messageObj.from}</span>
        <span class="message-time">${time}</span>
      </div>
      <div class="message-content">${this.escapeHtml(messageObj.message)}</div>
      <div class="message-status">
        ${messageObj.replied ? "✓ Respondida automaticamente" : "⏳ Aguardando resposta..."}
      </div>
    `;
    
    messagesContainer.insertBefore(messageElement, messagesContainer.firstChild);
  }

  updateMessageDisplay(messageObj) {
    const messagesContainer = document.getElementById("messages-container");
    const messageElement = messagesContainer.querySelector(
      `[data-timestamp="${messageObj.timestamp}"]`
    );
    
    if (messageElement) {
      const statusElement = messageElement.querySelector(".message-status");
      statusElement.textContent = "✓ Respondida automaticamente";
    }
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  addLog(message, type = "info") {
    const timestamp = new Date().toLocaleTimeString("pt-BR");
    const logEntry = { timestamp, message, type };
    
    this.activityLog.unshift(logEntry);
    this.displayLog(logEntry);
  }

  displayLog(logEntry) {
    const activityLog = document.getElementById("activity-log");
    
    const logElement = document.createElement("p");
    logElement.className = `log-entry ${logEntry.type}`;
    logElement.textContent = `[${logEntry.timestamp}] ${logEntry.message}`;
    
    activityLog.insertBefore(logElement, activityLog.firstChild);
    
    // Limitar a 50 entradas
    while (activityLog.children.length > 50) {
      activityLog.removeChild(activityLog.lastChild);
    }
  }

  startMessageSimulation() {
    // Simulação de mensagens recebidas (apenas para demonstração)
    const sampleMessages = [
      { from: "+55 11 98765-4321", message: "Olá! Gostaria de saber mais informações." },
      { from: "+55 21 91234-5678", message: "Bom dia! Vocês estão abertos?" },
      { from: "+55 85 99876-5432", message: "Qual é o horário de atendimento?" },
      { from: "+55 11 97654-3210", message: "Preciso de ajuda com um pedido." },
    ];
    
    let messageIndex = 0;
    
    const sendSampleMessage = () => {
      if (!this.connected || messageIndex >= sampleMessages.length) {
        return;
      }
      
      const sample = sampleMessages[messageIndex];
      this.receiveMessage(sample.from, sample.message, Date.now());
      messageIndex++;
      
      // Agendar próxima mensagem em 5-10 segundos
      if (messageIndex < sampleMessages.length) {
        setTimeout(sendSampleMessage, 5000 + Math.random() * 5000);
      }
    };
    
    // Primeira mensagem após 3 segundos
    setTimeout(sendSampleMessage, 3000);
  }
}

// Inicializar o sistema quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
  window.whatsappResponder = new WhatsAppResponder();
});

/**
 * NOTA IMPORTANTE:
 * 
 * Este é um sistema de demonstração que simula o recebimento e resposta de mensagens.
 * 
 * Para usar com WhatsApp Web real, você precisará:
 * 
 * 1. Usar uma biblioteca como whatsapp-web.js (Node.js):
 *    npm install whatsapp-web.js
 * 
 * 2. Ou usar a API oficial do WhatsApp Business:
 *    https://developers.facebook.com/docs/whatsapp
 * 
 * 3. Ou usar serviços como:
 *    - Twilio WhatsApp API
 *    - MessageBird
 *    - 360dialog
 * 
 * Exemplo de integração com whatsapp-web.js (backend Node.js):
 * 
 * const { Client, LocalAuth } = require('whatsapp-web.js');
 * 
 * const client = new Client({
 *   authStrategy: new LocalAuth()
 * });
 * 
 * client.on('qr', (qr) => {
 *   // Gerar QR code para autenticação
 *   console.log('QR RECEIVED', qr);
 * });
 * 
 * client.on('ready', () => {
 *   console.log('Client is ready!');
 * });
 * 
 * client.on('message', async (msg) => {
 *   // Responder automaticamente
 *   await msg.reply('Obrigado pela sua mensagem!');
 * });
 * 
 * client.initialize();
 */
