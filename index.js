import pkg from 'whatsapp-web.js';
const { Client, LocalAuth } = pkg;
import qrcode from 'qrcode-terminal';

// Inicializar o cliente do WhatsApp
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

// Cliente pronto
client.on('ready', () => {
    console.log('✅ Cliente WhatsApp conectado e pronto!');
    console.log('Bot está ativo e respondendo mensagens...');
});

// Processar mensagens recebidas
client.on('message', async (message) => {
    console.log(`📩 Mensagem recebida de ${message.from}: ${message.body}`);
    
    // Ignorar mensagens de grupos e status
    if (message.from.includes('@g.us') || message.from.includes('status@broadcast')) {
        return;
    }

    const messageBody = message.body.toLowerCase().trim();
    
    try {
        // Respostas automáticas baseadas no conteúdo da mensagem
        if (messageBody === 'oi' || messageBody === 'olá' || messageBody === 'ola') {
            await message.reply('Olá! 👋 Como posso ajudar você hoje?');
        } 
        else if (messageBody.includes('ajuda') || messageBody === 'help') {
            await message.reply(
                '📋 *Menu de Ajuda*\n\n' +
                '• Digite "oi" para saudação\n' +
                '• Digite "ajuda" para ver este menu\n' +
                '• Digite "horário" para ver o horário atual\n' +
                '• Digite "info" para informações sobre o bot\n' +
                '• Digite "converter" para usar a calculadora de moedas'
            );
        }
        else if (messageBody.includes('horário') || messageBody.includes('horario') || messageBody.includes('hora')) {
            const now = new Date();
            const timeString = now.toLocaleString('pt-BR', { 
                timeZone: 'America/Sao_Paulo',
                dateStyle: 'full',
                timeStyle: 'medium'
            });
            await message.reply(`🕐 Horário atual: ${timeString}`);
        }
        else if (messageBody.includes('info') || messageBody.includes('sobre')) {
            await message.reply(
                '🤖 *Sobre este Bot*\n\n' +
                'Sou um bot automatizado de WhatsApp criado para responder mensagens.\n' +
                'Posso ajudar com informações básicas e responder suas perguntas!'
            );
        }
        else if (messageBody.includes('converter') || messageBody.includes('moeda')) {
            await message.reply(
                '💱 *Conversor de Moedas*\n\n' +
                'Taxas atuais (exemplo):\n' +
                '• 1 USD = R$ 4,86\n' +
                '• 1 EUR = R$ 5,25\n' +
                '• 1 GBP = R$ 6,15\n\n' +
                'Digite o valor e a moeda (ex: "100 USD") para converter.'
            );
        }
        else if (messageBody.match(/^\d+\s*(usd|eur|gbp)$/)) {
            const match = messageBody.match(/^(\d+)\s*(usd|eur|gbp)$/);
            const amount = parseFloat(match[1]);
            const currency = match[2].toUpperCase();
            
            const rates = {
                'USD': 4.86,
                'EUR': 5.25,
                'GBP': 6.15
            };
            
            const result = (amount * rates[currency]).toFixed(2);
            await message.reply(
                `💰 Conversão:\n${amount} ${currency} = R$ ${result.replace('.', ',')}`
            );
        }
        else if (messageBody.includes('obrigado') || messageBody.includes('obrigada') || messageBody.includes('valeu')) {
            await message.reply('De nada! 😊 Estou aqui para ajudar!');
        }
        else if (messageBody.includes('tchau') || messageBody.includes('até') || messageBody.includes('bye')) {
            await message.reply('Até logo! 👋 Volte sempre!');
        }
        else {
            // Resposta padrão para mensagens não reconhecidas
            await message.reply(
                'Recebi sua mensagem! 📨\n\n' +
                'Digite "ajuda" para ver o que posso fazer por você.'
            );
        }
        
        console.log(`✅ Resposta enviada para ${message.from}`);
    } catch (error) {
        console.error('❌ Erro ao processar mensagem:', error);
    }
});

// Tratamento de erros
client.on('auth_failure', (msg) => {
    console.error('❌ Falha na autenticação:', msg);
});

client.on('disconnected', (reason) => {
    console.log('⚠️ Cliente desconectado:', reason);
});

// Inicializar o cliente
console.log('🚀 Iniciando bot do WhatsApp...');
client.initialize();
