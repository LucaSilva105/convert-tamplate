const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const config = require('./config');

// Create WhatsApp client with local authentication
const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: './.wwebjs_auth'
    }),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu'
        ]
    }
});

// Utility functions
const log = (message, type = 'info') => {
    if (!config.logging.enabled) return;
    
    const timestamp = new Date().toLocaleString('pt-BR');
    const prefix = {
        'info': 'ℹ️',
        'success': '✅',
        'error': '❌',
        'warning': '⚠️',
        'message': '📩',
        'sent': '📤'
    }[type] || 'ℹ️';
    
    console.log(`[${timestamp}] ${prefix} ${message}`);
};

const isBusinessHours = () => {
    if (!config.businessHours.enabled) return true;
    
    const now = new Date();
    const day = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][now.getDay()];
    const schedule = config.businessHours.schedule[day];
    
    if (!schedule) return false;
    
    const currentTime = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return currentTime >= schedule.start && currentTime <= schedule.end;
};

const findResponse = (messageText) => {
    const text = messageText.toLowerCase().trim();
    
    // Check for keyword matches in configured responses
    for (const [category, responseConfig] of Object.entries(config.responses)) {
        if (responseConfig.keywords.some(keyword => text.includes(keyword))) {
            return responseConfig.reply;
        }
    }
    
    // Return default message if enabled
    if (config.defaultMessage.enabled) {
        return config.defaultMessage.text;
    }
    
    return null;
};

const simulateTyping = async (chat) => {
    if (!config.typingSimulation.enabled) return;
    
    await chat.sendStateTyping();
    const delay = Math.floor(
        Math.random() * (config.typingSimulation.maxDelay - config.typingSimulation.minDelay) + 
        config.typingSimulation.minDelay
    );
    await new Promise(resolve => setTimeout(resolve, delay));
};

// Event handlers
client.on('qr', (qr) => {
    console.log('\n');
    log('Escaneie o QR Code com seu WhatsApp:', 'info');
    console.log('');
    qrcode.generate(qr, { small: true });
    console.log('');
    console.log('Para escanear:');
    console.log('1. Abra o WhatsApp no seu celular');
    console.log('2. Toque em Menu ou Configurações');
    console.log('3. Selecione "Aparelhos conectados"');
    console.log('4. Toque em "Conectar um aparelho"');
    console.log('5. Aponte a câmera para o QR Code acima');
    console.log('');
});

client.on('ready', () => {
    log('Cliente WhatsApp está pronto!', 'success');
    log('Bot está aguardando mensagens...', 'info');
    console.log('\n' + '='.repeat(50));
    console.log('BOT ATIVO - Pressione Ctrl+C para encerrar');
    console.log('='.repeat(50) + '\n');
});

client.on('authenticated', () => {
    log('Autenticação bem-sucedida!', 'success');
});

client.on('auth_failure', (msg) => {
    log(`Falha na autenticação: ${msg}`, 'error');
});

client.on('disconnected', (reason) => {
    log(`Cliente desconectado: ${reason}`, 'warning');
});

// Main message handler
client.on('message', async (message) => {
    try {
        // Skip if auto-response is disabled
        if (!config.autoResponse.enabled) return;

        const chat = await message.getChat();
        const contact = await message.getContact();
        
        // Log received message
        if (config.logging.logMessages) {
            log(`Mensagem de ${contact.pushname || contact.name || message.from}: ${message.body.substring(0, 50)}${message.body.length > 50 ? '...' : ''}`, 'message');
        }

        // Ignore own messages
        if (message.fromMe) return;

        // Ignore group messages if configured
        if (config.autoResponse.ignoreGroups && chat.isGroup) {
            log('Ignorando mensagem de grupo', 'info');
            return;
        }

        // Ignore broadcast messages if configured
        if (config.autoResponse.ignoreBroadcast && message.broadcast) {
            log('Ignorando mensagem de broadcast', 'info');
            return;
        }

        // Check business hours
        if (config.businessHours.enabled && !isBusinessHours()) {
            const response = config.businessHours.outsideHoursMessage;
            
            if (config.markAsRead) await chat.sendSeen();
            await simulateTyping(chat);
            await message.reply(response);
            
            log(`Resposta enviada (fora do horário): ${response}`, 'sent');
            return;
        }

        // Find appropriate response
        const response = findResponse(message.body);
        
        if (response) {
            // Mark as read if configured
            if (config.markAsRead) {
                await chat.sendSeen();
            }

            // Simulate typing
            await simulateTyping(chat);

            // Send response
            await message.reply(response);
            
            log(`Resposta enviada: ${response.substring(0, 50)}${response.length > 50 ? '...' : ''}`, 'sent');
        }

    } catch (error) {
        if (config.logging.logErrors) {
            log(`Erro ao processar mensagem: ${error.message}`, 'error');
            console.error(error);
        }
    }
});

// Track sent messages
client.on('message_create', async (message) => {
    if (message.fromMe && config.logging.logMessages) {
        log(`Você enviou: ${message.body.substring(0, 50)}${message.body.length > 50 ? '...' : ''}`, 'sent');
    }
});

// Initialize the client
log('Iniciando WhatsApp Bot...', 'info');
log('Configurações carregadas:', 'info');
log(`- Auto-resposta: ${config.autoResponse.enabled ? 'Ativada' : 'Desativada'}`, 'info');
log(`- Ignorar grupos: ${config.autoResponse.ignoreGroups ? 'Sim' : 'Não'}`, 'info');
log(`- Horário comercial: ${config.businessHours.enabled ? 'Ativado' : 'Desativado'}`, 'info');
console.log('');

client.initialize();

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n\n');
    log('Encerrando bot...', 'warning');
    await client.destroy();
    log('Bot encerrado com sucesso!', 'success');
    process.exit(0);
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
    log(`Erro não capturado: ${error.message}`, 'error');
    console.error(error);
});

process.on('unhandledRejection', (reason, promise) => {
    log(`Promise rejeitada: ${reason}`, 'error');
    console.error(reason);
});
