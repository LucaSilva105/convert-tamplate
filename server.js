const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// In-memory message storage
let messages = [
  {
    id: 1,
    sender: 'João Silva',
    avatar: '👨',
    content: 'Olá! Você pode me ajudar com uma questão sobre o projeto?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    replies: [
      {
        id: 101,
        sender: 'Você',
        content: 'Claro! Como posso ajudar?',
        timestamp: new Date(Date.now() - 3500000).toISOString(),
        isOwn: true
      }
    ]
  },
  {
    id: 2,
    sender: 'Maria Santos',
    avatar: '👩',
    content: 'Preciso de uma revisão no documento que enviei ontem.',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    replies: []
  },
  {
    id: 3,
    sender: 'Pedro Costa',
    avatar: '👦',
    content: 'A reunião de amanhã foi confirmada?',
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    replies: [
      {
        id: 301,
        sender: 'Você',
        content: 'Sim, está confirmada para as 14h.',
        timestamp: new Date(Date.now() - 10500000).toISOString(),
        isOwn: true
      },
      {
        id: 302,
        sender: 'Pedro Costa',
        content: 'Perfeito! Obrigado pela confirmação.',
        timestamp: new Date(Date.now() - 10400000).toISOString(),
        isOwn: false
      }
    ]
  },
  {
    id: 4,
    sender: 'Ana Oliveira',
    avatar: '👧',
    content: 'Você tem tempo para uma ligação rápida?',
    timestamp: new Date(Date.now() - 14400000).toISOString(),
    replies: []
  }
];

let messageIdCounter = 5;
let replyIdCounter = 400;

// API Routes

// Get all messages
app.get('/api/messages', (req, res) => {
  res.json(messages);
});

// Get a specific message
app.get('/api/messages/:id', (req, res) => {
  const message = messages.find(m => m.id === parseInt(req.params.id));
  if (!message) {
    return res.status(404).json({ error: 'Message not found' });
  }
  res.json(message);
});

// Create a new message
app.post('/api/messages', (req, res) => {
  const { sender, content, avatar } = req.body;
  
  if (!sender || !content) {
    return res.status(400).json({ error: 'Sender and content are required' });
  }

  const newMessage = {
    id: messageIdCounter++,
    sender,
    avatar: avatar || '👤',
    content,
    timestamp: new Date().toISOString(),
    replies: []
  };

  messages.unshift(newMessage);
  res.status(201).json(newMessage);
});

// Reply to a message
app.post('/api/messages/:id/reply', (req, res) => {
  const messageId = parseInt(req.params.id);
  const message = messages.find(m => m.id === messageId);
  
  if (!message) {
    return res.status(404).json({ error: 'Message not found' });
  }

  const { content, sender } = req.body;
  
  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }

  const reply = {
    id: replyIdCounter++,
    sender: sender || 'Você',
    content,
    timestamp: new Date().toISOString(),
    isOwn: sender === 'Você' || !sender
  };

  message.replies.push(reply);
  res.status(201).json(reply);
});

// Delete a message
app.delete('/api/messages/:id', (req, res) => {
  const messageId = parseInt(req.params.id);
  const index = messages.findIndex(m => m.id === messageId);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Message not found' });
  }

  messages.splice(index, 1);
  res.json({ message: 'Message deleted successfully' });
});

// Serve the app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'app.html'));
});

app.listen(PORT, () => {
  console.log(`✨ Message Response App running on http://localhost:${PORT}`);
  console.log(`📱 Open your browser and navigate to the URL above`);
});
