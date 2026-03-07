/**
 * WhatsApp Backend Integration Example
 * 
 * Este arquivo demonstra como integrar com WhatsApp Web real usando Node.js
 * 
 * INSTALAÇÃO:
 * npm init -y
 * npm install whatsapp-web.js qrcode-terminal express cors
 */

// ============================================
// EXEMPLO 1: WhatsApp Web.js (Básico)
// ============================================

/*
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

// Evento: QR Code para autenticação
client.on('qr', (qr) => {
    console.log('📱 Escaneie o QR Code com WhatsApp:');
    qrcode.generate(qr, {small: true});
});

// Evento: Cliente pronto
client.on('ready', () => {
    console.log('✅ WhatsApp conectado e pronto!');
});

// Evento: Nova mensagem recebida
client.on('message', async (msg) => {
    console.log(`📩 Mensagem de ${msg.from}: ${msg.body}`);
    
    // Resposta automática
    if (!msg.fromMe) {
        await msg.reply('Olá! Obrigado pela sua mensagem. Responderei em breve! 😊');
        console.log(`✅ Resposta automática enviada para ${msg.from}`);
    }
});

// Evento: Mensagem enviada
client.on('message_create', (msg) => {
    if (msg.fromMe) {
        console.log(`📤 Mensagem enviada: ${msg.body}`);
    }
});

// Evento: Autenticação bem-sucedida
client.on('authenticated', () => {
    console.log('🔐 Autenticado com sucesso!');
});

// Evento: Erro de autenticação
client.on('auth_failure', (msg) => {
    console.error('❌ Erro de autenticação:', msg);
});

// Evento: Cliente desconectado
client.on('disconnected', (reason) => {
    console.log('⚠️ Cliente desconectado:', reason);
});

// Inicializar cliente
client.initialize();
*/

// ============================================
// EXEMPLO 2: API REST com Express
// ============================================

/*
const express = require('express');
const cors = require('cors');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode');

const app = express();
app.use(cors());
app.use(express.json());

let whatsappClient = null;
let qrCodeData = null;
let isReady = false;
let autoReplyEnabled = true;
let autoReplyMessage = 'Olá! Obrigado pela sua mensagem. Responderei em breve! 😊';

// Inicializar WhatsApp Client
function initializeWhatsApp() {
    whatsappClient = new Client({
        authStrategy: new LocalAuth(),
        puppeteer: {
            headless: true,
            args: ['--no-sandbox']
        }
    });

    whatsappClient.on('qr', async (qr) => {
        qrCodeData = await qrcode.toDataURL(qr);
        console.log('QR Code gerado');
    });

    whatsappClient.on('ready', () => {
        isReady = true;
        console.log('WhatsApp conectado!');
    });

    whatsappClient.on('message', async (msg) => {
        if (!msg.fromMe && autoReplyEnabled) {
            await msg.reply(autoReplyMessage);
        }
    });

    whatsappClient.initialize();
}

// Rotas da API

// GET /status - Verificar status da conexão
app.get('/api/status', (req, res) => {
    res.json({
        connected: isReady,
        autoReplyEnabled: autoReplyEnabled
    });
});

// GET /qr - Obter QR Code
app.get('/api/qr', (req, res) => {
    if (qrCodeData) {
        res.json({ qr: qrCodeData });
    } else {
        res.status(404).json({ error: 'QR Code não disponível' });
    }
});

// POST /send - Enviar mensagem
app.post('/api/send', async (req, res) => {
    const { phone, message } = req.body;
    
    if (!isReady) {
        return res.status(400).json({ error: 'WhatsApp não conectado' });
    }
    
    try {
        const chatId = phone.includes('@') ? phone : `${phone}@c.us`;
        await whatsappClient.sendMessage(chatId, message);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /auto-reply - Configurar resposta automática
app.post('/api/auto-reply', (req, res) => {
    const { enabled, message } = req.body;
    
    if (enabled !== undefined) {
        autoReplyEnabled = enabled;
    }
    
    if (message) {
        autoReplyMessage = message;
    }
    
    res.json({
        autoReplyEnabled,
        autoReplyMessage
    });
});

// GET /chats - Listar conversas
app.get('/api/chats', async (req, res) => {
    if (!isReady) {
        return res.status(400).json({ error: 'WhatsApp não conectado' });
    }
    
    try {
        const chats = await whatsappClient.getChats();
        const chatList = chats.map(chat => ({
            id: chat.id._serialized,
            name: chat.name,
            isGroup: chat.isGroup,
            unreadCount: chat.unreadCount
        }));
        res.json(chatList);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST /disconnect - Desconectar
app.post('/api/disconnect', async (req, res) => {
    if (whatsappClient) {
        await whatsappClient.destroy();
        isReady = false;
        qrCodeData = null;
        res.json({ success: true });
    } else {
        res.status(400).json({ error: 'Cliente não inicializado' });
    }
});

// Inicializar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    initializeWhatsApp();
});
*/

// ============================================
// EXEMPLO 3: Respostas Inteligentes com IA
// ============================================

/*
const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
    authStrategy: new LocalAuth()
});

// Regras de resposta baseadas em palavras-chave
const autoResponses = {
    'horário': 'Nosso horário de atendimento é de segunda a sexta, das 9h às 18h. 🕐',
    'preço': 'Para informações sobre preços, por favor entre em contato com nosso time de vendas. 💰',
    'suporte': 'Nosso suporte está disponível 24/7. Como posso ajudar? 🆘',
    'localização': 'Estamos localizados em São Paulo, SP. Você pode nos visitar com agendamento prévio. 📍',
    'obrigado': 'Por nada! Estamos sempre à disposição. 😊',
    'olá': 'Olá! Como posso ajudar você hoje? 👋',
    'tchau': 'Até logo! Tenha um ótimo dia! 👋',
};

client.on('message', async (msg) => {
    if (msg.fromMe) return;
    
    const messageBody = msg.body.toLowerCase();
    
    // Verificar palavras-chave
    for (const [keyword, response] of Object.entries(autoResponses)) {
        if (messageBody.includes(keyword)) {
            await msg.reply(response);
            console.log(`Resposta enviada para palavra-chave: ${keyword}`);
            return;
        }
    }
    
    // Resposta padrão
    await msg.reply('Obrigado pela sua mensagem! Um de nossos atendentes responderá em breve. ⏰');
});

client.on('ready', () => {
    console.log('Bot de respostas inteligentes ativo!');
});

client.initialize();
*/

// ============================================
// EXEMPLO 4: Broadcast (Envio em Massa)
// ============================================

/*
async function sendBroadcast(client, phoneNumbers, message) {
    const results = [];
    
    for (const phone of phoneNumbers) {
        try {
            const chatId = phone.includes('@') ? phone : `${phone}@c.us`;
            await client.sendMessage(chatId, message);
            results.push({ phone, status: 'success' });
            console.log(`✅ Mensagem enviada para ${phone}`);
            
            // Aguardar 2 segundos entre cada envio (evitar bloqueio)
            await new Promise(resolve => setTimeout(resolve, 2000));
        } catch (error) {
            results.push({ phone, status: 'error', error: error.message });
            console.error(`❌ Erro ao enviar para ${phone}:`, error.message);
        }
    }
    
    return results;
}

// Uso:
// const phoneList = ['+5511999999999', '+5521988888888', '+5585977777777'];
// const broadcastMessage = 'Olá! Esta é uma mensagem importante.';
// sendBroadcast(client, phoneList, broadcastMessage);
*/

// ============================================
// EXEMPLO 5: Agendamento de Mensagens
// ============================================

/*
const schedule = require('node-schedule');

function scheduleMessage(client, phone, message, scheduledTime) {
    const job = schedule.scheduleJob(scheduledTime, async () => {
        try {
            const chatId = phone.includes('@') ? phone : `${phone}@c.us`;
            await client.sendMessage(chatId, message);
            console.log(`✅ Mensagem agendada enviada para ${phone}`);
        } catch (error) {
            console.error(`❌ Erro ao enviar mensagem agendada:`, error);
        }
    });
    
    return job;
}

// Uso:
// const scheduledTime = new Date('2024-12-25 10:00:00');
// scheduleMessage(client, '+5511999999999', 'Feliz Natal! 🎄', scheduledTime);
*/

// ============================================
// NOTAS DE INSTALAÇÃO
// ============================================

console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║  WhatsApp Backend Integration - Guia de Instalação            ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝

📦 INSTALAÇÃO DE DEPENDÊNCIAS:

npm init -y
npm install whatsapp-web.js qrcode-terminal express cors node-schedule

🚀 PARA EXECUTAR:

1. Descomente o exemplo que deseja usar acima
2. Execute: node whatsapp-backend.js
3. Escaneie o QR Code com seu WhatsApp
4. Pronto! O bot estará funcionando

📚 EXEMPLOS DISPONÍVEIS:

1️⃣  Cliente Básico - Resposta automática simples
2️⃣  API REST - Servidor com endpoints HTTP
3️⃣  Respostas Inteligentes - Bot com palavras-chave
4️⃣  Broadcast - Envio em massa
5️⃣  Agendamento - Mensagens programadas

⚠️  IMPORTANTE:

- Use apenas para automação pessoal/empresarial
- Respeite os Termos de Serviço do WhatsApp
- Não use para spam
- Implemente rate limiting para evitar bloqueios
- Mantenha suas credenciais seguras

📖 DOCUMENTAÇÃO:

WhatsApp Web.js: https://wwebjs.dev/
GitHub: https://github.com/pedroslopez/whatsapp-web.js

═══════════════════════════════════════════════════════════════════
`);
