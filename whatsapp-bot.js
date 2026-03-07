const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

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

// When QR code is generated, display it in terminal
client.on('qr', (qr) => {
    console.log('📱 Escaneie o QR Code com seu WhatsApp:');
    console.log('');
    qrcode.generate(qr, { small: true });
    console.log('');
    console.log('Para escanear:');
    console.log('1. Abra o WhatsApp no seu celular');
    console.log('2. Toque em Menu ou Configurações');
    console.log('3. Selecione "Aparelhos conectados"');
    console.log('4. Toque em "Conectar um aparelho"');
    console.log('5. Aponte a câmera para o QR Code acima');
});

// When client is ready
client.on('ready', () => {
    console.log('✅ Cliente WhatsApp está pronto!');
    console.log('🤖 Bot está aguardando mensagens...');
});

// When authentication is successful
client.on('authenticated', () => {
    console.log('🔐 Autenticação bem-sucedida!');
});

// Handle authentication failure
client.on('auth_failure', (msg) => {
    console.error('❌ Falha na autenticação:', msg);
});

// Handle disconnection
client.on('disconnected', (reason) => {
    console.log('⚠️ Cliente desconectado:', reason);
});

// Handle incoming messages
client.on('message', async (message) => {
    try {
        // Log received message
        console.log('📩 Mensagem recebida de:', message.from);
        console.log('   Conteúdo:', message.body);

        // Get contact info
        const contact = await message.getContact();
        const chat = await message.getChat();
        
        // Don't respond to group messages or own messages
        if (chat.isGroup) {
            console.log('   ℹ️ Ignorando mensagem de grupo');
            return;
        }

        // Auto-response logic
        let response = '';
        const messageText = message.body.toLowerCase().trim();

        // Command-based responses
        if (messageText === 'oi' || messageText === 'olá' || messageText === 'ola' || messageText === 'hey') {
            response = `Olá, ${contact.pushname || contact.name || 'amigo'}! 👋\n\nComo posso ajudar você hoje?`;
        } 
        else if (messageText.includes('ajuda') || messageText === '?') {
            response = `🤖 *Comandos disponíveis:*\n\n` +
                      `• oi/olá - Saudação\n` +
                      `• ajuda - Exibe esta mensagem\n` +
                      `• status - Verifica o status do bot\n` +
                      `• hora - Mostra a hora atual\n` +
                      `• info - Informações sobre o bot`;
        }
        else if (messageText === 'status') {
            response = '✅ Bot está online e funcionando perfeitamente!';
        }
        else if (messageText === 'hora' || messageText === 'horas') {
            const now = new Date();
            response = `🕐 Hora atual: ${now.toLocaleTimeString('pt-BR')}\n` +
                      `📅 Data: ${now.toLocaleDateString('pt-BR')}`;
        }
        else if (messageText === 'info') {
            response = `ℹ️ *Informações do Bot*\n\n` +
                      `Nome: WhatsApp Auto-Responder\n` +
                      `Versão: 1.0.0\n` +
                      `Status: Ativo\n` +
                      `Desenvolvido com: whatsapp-web.js`;
        }
        else {
            // Default response for unrecognized messages
            response = `Recebi sua mensagem: "${message.body}"\n\n` +
                      `Digite *ajuda* para ver os comandos disponíveis.`;
        }

        // Send the response
        if (response) {
            await chat.sendSeen(); // Mark as read
            await chat.sendStateTyping(); // Show typing indicator
            
            // Simulate typing delay (more natural)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            await message.reply(response);
            console.log('✉️ Resposta enviada:', response.substring(0, 50) + '...');
        }

    } catch (error) {
        console.error('❌ Erro ao processar mensagem:', error);
    }
});

// Handle message creation (sent messages)
client.on('message_create', async (message) => {
    // This is triggered for messages sent by the bot itself
    if (message.fromMe) {
        console.log('📤 Mensagem enviada por você:', message.body.substring(0, 50));
    }
});

// Initialize the client
console.log('🚀 Iniciando WhatsApp Bot...');
client.initialize();

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n\n⏹️ Encerrando bot...');
    await client.destroy();
    process.exit(0);
});
