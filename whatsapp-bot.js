const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const axios = require('axios');
require('dotenv').config();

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

// QR Code generation
client.on('qr', (qr) => {
    console.log('Escaneie o QR Code abaixo com o WhatsApp:');
    qrcode.generate(qr, { small: true });
});

// Ready event
client.on('ready', () => {
    console.log('✅ Bot do WhatsApp está pronto!');
    console.log('Aguardando mensagens...');
});

// Authentication success
client.on('authenticated', () => {
    console.log('✅ Autenticado com sucesso!');
});

// Authentication failure
client.on('auth_failure', (msg) => {
    console.error('❌ Falha na autenticação:', msg);
});

// Disconnected event
client.on('disconnected', (reason) => {
    console.log('⚠️  Desconectado:', reason);
});

// Exchange rate cache
let exchangeRates = {
    USD: 4.86,
    EUR: 5.32,
    GBP: 6.15
};

// Update exchange rates
async function updateExchangeRates() {
    try {
        const response = await axios.get('https://api.exchangerate-api.com/v4/latest/BRL');
        const rates = response.data.rates;
        
        exchangeRates = {
            USD: (1 / rates.USD).toFixed(2),
            EUR: (1 / rates.EUR).toFixed(2),
            GBP: (1 / rates.GBP).toFixed(2)
        };
        
        console.log('📊 Taxas de câmbio atualizadas:', exchangeRates);
    } catch (error) {
        console.error('⚠️  Erro ao atualizar taxas de câmbio, usando valores padrão:', error.message);
    }
}

// Convert currency
function convertCurrency(amount, currency) {
    const rate = exchangeRates[currency.toUpperCase()];
    if (!rate) {
        return null;
    }
    
    const result = amount * rate;
    return {
        amount: amount,
        currency: currency.toUpperCase(),
        rate: rate,
        result: result.toFixed(2),
        currencyName: getCurrencyName(currency.toUpperCase())
    };
}

function getCurrencyName(currency) {
    const names = {
        USD: 'Dólar Americano',
        EUR: 'Euro',
        GBP: 'Libra Esterlina'
    };
    return names[currency] || currency;
}

// Message handler
client.on('message', async (message) => {
    const chat = await message.getChat();
    const contact = await message.getContact();
    const userName = contact.pushname || contact.number;
    
    console.log(`📩 Mensagem de ${userName}: ${message.body}`);
    
    const lowerMsg = message.body.toLowerCase().trim();
    
    // Help command
    if (lowerMsg === 'ajuda' || lowerMsg === 'help' || lowerMsg === 'menu') {
        const helpMessage = `🤖 *Bot de Conversão de Moedas*

Comandos disponíveis:

📌 *Conversão de Moeda:*
• converter [valor] [moeda]
  Exemplo: converter 100 USD
  Exemplo: converter 50 EUR

📌 *Informações:*
• cotação - Ver taxas atuais
• moedas - Ver moedas disponíveis
• ajuda - Ver este menu

💱 *Moedas suportadas:*
• USD - Dólar Americano
• EUR - Euro
• GBP - Libra Esterlina

Envie sua solicitação! 😊`;
        
        await message.reply(helpMessage);
        return;
    }
    
    // Currency rates command
    if (lowerMsg === 'cotação' || lowerMsg === 'cotacao' || lowerMsg === 'taxas') {
        const ratesMessage = `💰 *Taxas de Câmbio Atuais*

💵 1 USD = R$ ${exchangeRates.USD}
💶 1 EUR = R$ ${exchangeRates.EUR}
💷 1 GBP = R$ ${exchangeRates.GBP}

_Atualizado automaticamente_`;
        
        await message.reply(ratesMessage);
        return;
    }
    
    // Available currencies
    if (lowerMsg === 'moedas' || lowerMsg === 'currencies') {
        const currenciesMessage = `💱 *Moedas Disponíveis*

🇺🇸 USD - Dólar Americano
🇪🇺 EUR - Euro
🇬🇧 GBP - Libra Esterlina

Para converter, use:
*converter [valor] [moeda]*

Exemplo: converter 100 USD`;
        
        await message.reply(currenciesMessage);
        return;
    }
    
    // Currency conversion
    const convertMatch = lowerMsg.match(/^(?:converter|convert)\s+(\d+(?:[.,]\d+)?)\s+(usd|eur|gbp)$/i);
    if (convertMatch) {
        const amount = parseFloat(convertMatch[1].replace(',', '.'));
        const currency = convertMatch[2].toUpperCase();
        
        const conversion = convertCurrency(amount, currency);
        
        if (conversion) {
            const responseMessage = `💰 *Conversão de Moeda*

${conversion.amount} ${conversion.currency} = R$ ${conversion.result}

📊 Taxa: ${conversion.currency} 1 = R$ ${conversion.rate}
💱 Moeda: ${conversion.currencyName}

_Use 'cotação' para ver todas as taxas_`;
            
            await message.reply(responseMessage);
        } else {
            await message.reply('❌ Moeda não suportada. Use: USD, EUR ou GBP\nDigite *moedas* para ver a lista completa.');
        }
        return;
    }
    
    // Greetings
    if (lowerMsg.match(/^(oi|olá|ola|hello|hi|hey)$/)) {
        await message.reply(`Olá, ${userName}! 👋\n\nSou um bot de conversão de moedas.\nDigite *ajuda* para ver os comandos disponíveis! 💱`);
        return;
    }
    
    // Thanks
    if (lowerMsg.match(/^(obrigad|obg|thanks|thank you|valeu)$/)) {
        await message.reply('Por nada! 😊\n\nPrecisa de mais alguma coisa? Digite *ajuda* para ver os comandos.');
        return;
    }
    
    // Default response
    if (message.body && !message.isStatus) {
        const defaultMessage = `🤔 Não entendi seu pedido.

Digite *ajuda* para ver os comandos disponíveis!

💡 Dica rápida:
Para converter moedas, use:
*converter [valor] [moeda]*

Exemplo: converter 100 USD`;
        
        await message.reply(defaultMessage);
    }
});

// Update rates every hour
setInterval(updateExchangeRates, 3600000);

// Initial rate update
updateExchangeRates();

// Initialize client
console.log('🚀 Iniciando bot do WhatsApp...');
client.initialize();

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n⏳ Encerrando bot...');
    await client.destroy();
    console.log('✅ Bot encerrado com sucesso!');
    process.exit(0);
});
