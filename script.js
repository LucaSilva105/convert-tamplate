// Message storage
let messages = [];
let replyingToId = null;

// DOM elements
const messageForm = document.getElementById('messageForm');
const replyForm = document.getElementById('replyForm');
const messagesContainer = document.getElementById('messagesContainer');
const replySection = document.getElementById('replySection');
const replyingTo = document.getElementById('replyingTo');
const cancelReplyBtn = document.getElementById('cancelReply');

// Initialize app
function init() {
  loadMessages();
  renderMessages();
  setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
  messageForm.addEventListener('submit', handleMessageSubmit);
  replyForm.addEventListener('submit', handleReplySubmit);
  cancelReplyBtn.addEventListener('click', cancelReply);
}

// Handle message submission
function handleMessageSubmit(e) {
  e.preventDefault();

  const senderName = document.getElementById('senderName').value;
  const messageText = document.getElementById('message').value;

  const newMessage = {
    id: Date.now(),
    sender: senderName,
    text: messageText,
    timestamp: new Date().toISOString(),
    replies: []
  };

  messages.push(newMessage);
  saveMessages();
  renderMessages();

  // Reset form
  messageForm.reset();

  // Show success feedback
  showFeedback('Mensagem enviada com sucesso!');
}

// Handle reply submission
function handleReplySubmit(e) {
  e.preventDefault();

  if (replyingToId === null) return;

  const replyText = document.getElementById('replyMessage').value;

  const message = messages.find(m => m.id === replyingToId);
  if (message) {
    const reply = {
      id: Date.now(),
      text: replyText,
      timestamp: new Date().toISOString()
    };

    message.replies.push(reply);
    saveMessages();
    renderMessages();
    cancelReply();

    showFeedback('Resposta enviada com sucesso!');
  }
}

// Show reply section
function showReplySection(messageId) {
  replyingToId = messageId;
  const message = messages.find(m => m.id === messageId);

  if (message) {
    replyingTo.innerHTML = `
      <strong>Respondendo a ${message.sender}:</strong>
      <p>${message.text}</p>
    `;
    replySection.style.display = 'block';
    document.getElementById('replyMessage').focus();

    // Scroll to reply section
    replySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// Cancel reply
function cancelReply() {
  replyingToId = null;
  replySection.style.display = 'none';
  replyForm.reset();
}

// Delete message
function deleteMessage(messageId) {
  if (confirm('Tem certeza que deseja excluir esta mensagem?')) {
    messages = messages.filter(m => m.id !== messageId);
    saveMessages();
    renderMessages();
    showFeedback('Mensagem excluída com sucesso!');
  }
}

// Delete reply
function deleteReply(messageId, replyId) {
  if (confirm('Tem certeza que deseja excluir esta resposta?')) {
    const message = messages.find(m => m.id === messageId);
    if (message) {
      message.replies = message.replies.filter(r => r.id !== replyId);
      saveMessages();
      renderMessages();
      showFeedback('Resposta excluída com sucesso!');
    }
  }
}

// Render messages
function renderMessages() {
  if (messages.length === 0) {
    messagesContainer.innerHTML = `
      <div class="empty-state">
        <p>Nenhuma mensagem ainda. Envie uma mensagem para começar!</p>
      </div>
    `;
    return;
  }

  // Sort messages by timestamp (newest first)
  const sortedMessages = [...messages].sort((a, b) =>
    new Date(b.timestamp) - new Date(a.timestamp)
  );

  messagesContainer.innerHTML = sortedMessages.map(message => `
    <div class="message-card" data-id="${message.id}">
      <div class="message-header">
        <div class="message-sender">
          <span class="sender-avatar">${message.sender.charAt(0).toUpperCase()}</span>
          <strong>${message.sender}</strong>
        </div>
        <span class="message-time">${formatTime(message.timestamp)}</span>
      </div>

      <div class="message-body">
        <p>${escapeHtml(message.text)}</p>
      </div>

      ${message.replies.length > 0 ? `
        <div class="replies">
          <div class="replies-header">
            <span>${message.replies.length} resposta${message.replies.length > 1 ? 's' : ''}</span>
          </div>
          ${message.replies.map(reply => `
            <div class="reply-card">
              <div class="reply-header">
                <span class="reply-time">${formatTime(reply.timestamp)}</span>
                <button class="btn-delete-reply" onclick="deleteReply(${message.id}, ${reply.id})" title="Excluir resposta">
                  🗑️
                </button>
              </div>
              <p>${escapeHtml(reply.text)}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="message-actions">
        <button class="btn-reply" onclick="showReplySection(${message.id})">
          💬 Responder
        </button>
        <button class="btn-delete" onclick="deleteMessage(${message.id})">
          🗑️ Excluir
        </button>
      </div>
    </div>
  `).join('');
}

// Format timestamp
function formatTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Agora';
  if (diffMins < 60) return `${diffMins} min atrás`;
  if (diffHours < 24) return `${diffHours}h atrás`;
  if (diffDays < 7) return `${diffDays}d atrás`;

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Show feedback message
function showFeedback(message) {
  const feedback = document.createElement('div');
  feedback.className = 'feedback';
  feedback.textContent = message;
  document.body.appendChild(feedback);

  setTimeout(() => {
    feedback.classList.add('show');
  }, 10);

  setTimeout(() => {
    feedback.classList.remove('show');
    setTimeout(() => {
      feedback.remove();
    }, 300);
  }, 3000);
}

// Save messages to localStorage
function saveMessages() {
  localStorage.setItem('messages', JSON.stringify(messages));
}

// Load messages from localStorage
function loadMessages() {
  const stored = localStorage.getItem('messages');
  if (stored) {
    messages = JSON.parse(stored);
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
