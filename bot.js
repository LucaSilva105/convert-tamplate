const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Criar cliente WhatsApp com autenticação local
const client = new Client({
    authStrategy: new LocalAuth(),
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

// Gerar QR Code para autenticação
client.on('qr', (qr) => {
    console.log('QR Code recebido. Escaneie com seu WhatsApp:');
    qrcode.generate(qr, { small: true });
});

// Confirmação de autenticação
client.on('authenticated', () => {
    console.log('Autenticado com sucesso!');
});

// Cliente pronto
client.on('ready', () => {
    console.log('Bot do WhatsApp está pronto e funcionando!');
    console.log('Aguardando mensagens...');
});

// Tratamento de erros de autenticação
client.on('auth_failure', (msg) => {
    console.error('Falha na autenticação:', msg);
});

// Evento de desconexão
client.on('disconnected', (reason) => {
    console.log('Cliente desconectado:', reason);
});

// Processar mensagens recebidas
client.on('message', async (message) => {
    try {
        const chat = await message.getChat();
        const contact = await message.getContact();

        console.log(`Mensagem de ${contact.pushname || contact.number}: ${message.body}`);

        // Ignorar mensagens de grupos (opcional)
        if (chat.isGroup) {
            console.log('Mensagem de grupo ignorada');
            return;
        }

        // Ignorar mensagens próprias
        if (message.fromMe) {
            return;
        }

        const messageBody = message.body.toLowerCase().trim();

        // Sistema de comandos
        switch (messageBody) {
            case '!oi':
            case 'oi':
            case 'olá':
            case 'ola':
                await message.reply('Olá! Como posso ajudar você?');
                break;

            case '!ajuda':
            case 'ajuda':
            case '!help':
            case 'help':
                const helpMessage = `
*Comandos disponíveis:*

• *!oi* - Saudação
• *!ajuda* - Mostra esta mensagem
• *!info* - Informações sobre o bot
• *!ping* - Verifica se o bot está ativo
• *!hora* - Mostra a hora atual
• *!data* - Mostra a data atual

Digite qualquer comando para testar!
                `.trim();
                await message.reply(helpMessage);
                break;

            case '!info':
                await message.reply('Este é um bot de WhatsApp automatizado criado com whatsapp-web.js. Estou aqui para responder suas mensagens!');
                break;

            case '!ping':
                await message.reply('🏓 Pong! Bot está ativo e funcionando!');
                break;

            case '!hora':
                const hora = new Date().toLocaleTimeString('pt-BR');
                await message.reply(`🕐 Hora atual: ${hora}`);
                break;

            case '!data':
                const data = new Date().toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                await message.reply(`📅 Data: ${data}`);
                break;

            default:
                // Resposta automática para mensagens não reconhecidas
                if (messageBody.startsWith('!')) {
                    await message.reply('Comando não reconhecido. Digite *!ajuda* para ver os comandos disponíveis.');
                } else {
                    // Resposta simples para mensagens comuns
                    await message.reply('Recebi sua mensagem! Digite *!ajuda* para ver os comandos disponíveis.');
                }
                break;
        }

    } catch (error) {
        console.error('Erro ao processar mensagem:', error);
        await message.reply('Desculpe, ocorreu um erro ao processar sua mensagem.');
    }
});

// Inicializar cliente
console.log('Iniciando bot do WhatsApp...');
client.initialize();

// Tratamento de encerramento gracioso
process.on('SIGINT', async () => {
    console.log('\nEncerrando bot...');
    await client.destroy();
    process.exit(0);
});
