# 🚀 Quick Start - WhatsApp Message Responder

Guia rápido para começar a usar o sistema de resposta automática do WhatsApp.

## 📱 Opção 1: Demo no Navegador (Imediato)

### Passo 1: Abrir a Aplicação
```bash
# Abra o arquivo whatsapp.html no seu navegador
# Ou use um servidor local simples:
python3 -m http.server 8000
```

### Passo 2: Acessar
- Abra: `http://localhost:8000/whatsapp.html`
- Ou clique no link "🟢 WhatsApp Message Responder" na página inicial

### Passo 3: Usar
1. Clique em "Conectar ao WhatsApp Web"
2. Configure sua mensagem automática
3. Veja mensagens simuladas chegando
4. Teste envio manual de mensagens

**⚠️ Nota:** Esta é uma versão de demonstração com mensagens simuladas.

---

## 🔌 Opção 2: Integração Real (Node.js)

### Pré-requisitos
- Node.js instalado (versão 14+)
- WhatsApp ativo no celular

### Instalação

```bash
# 1. Instalar dependências
npm install

# Ou manualmente:
npm install whatsapp-web.js qrcode-terminal express cors
```

### Configuração

Edite `whatsapp-backend.js` e descomente o exemplo que deseja usar:

#### Exemplo 1: Bot Simples
```javascript
// Descomente as linhas 15-65 em whatsapp-backend.js
// Este é o exemplo mais básico
```

#### Exemplo 2: API REST
```javascript
// Descomente as linhas 72-175 em whatsapp-backend.js
// Ideal para integração com frontend
```

#### Exemplo 3: Respostas Inteligentes
```javascript
// Descomente as linhas 182-220 em whatsapp-backend.js
// Bot com palavras-chave e respostas automáticas
```

### Execução

```bash
# Executar o backend
node whatsapp-backend.js

# Ou com auto-reload (desenvolvimento)
npm install -g nodemon
nodemon whatsapp-backend.js
```

### Autenticação

1. Execute o servidor
2. Um QR Code aparecerá no terminal
3. Abra WhatsApp no celular
4. Vá em **Configurações → Aparelhos conectados**
5. Clique em **Conectar um aparelho**
6. Escaneie o QR Code
7. ✅ Pronto! O bot está ativo

---

## 🎯 Casos de Uso

### 1. Resposta Automática Fora do Horário
```javascript
client.on('message', async (msg) => {
    const hour = new Date().getHours();
    if (hour < 9 || hour > 18) {
        await msg.reply('Obrigado! Estamos fora do horário. Respondemos amanhã às 9h.');
    }
});
```

### 2. FAQ Automático
```javascript
const faqs = {
    'horário': 'Segunda a sexta, 9h-18h',
    'endereço': 'Av. Paulista, 1000 - São Paulo',
    'telefone': '(11) 99999-9999'
};

client.on('message', async (msg) => {
    for (const [keyword, answer] of Object.entries(faqs)) {
        if (msg.body.toLowerCase().includes(keyword)) {
            await msg.reply(answer);
            return;
        }
    }
});
```

### 3. Notificação para Grupo
```javascript
async function notifyGroup(client, message) {
    const chats = await client.getChats();
    const group = chats.find(chat => 
        chat.isGroup && chat.name === 'Meu Grupo'
    );
    if (group) {
        await group.sendMessage(message);
    }
}
```

---

## 📊 Estrutura dos Arquivos

```
whatsapp-message-responder/
│
├── 🌐 Frontend (Demonstração)
│   ├── whatsapp.html          # Interface web
│   ├── whatsapp.js            # Lógica frontend
│   └── whatsapp-styles.css    # Estilos
│
├── ⚙️ Backend (Integração Real)
│   ├── whatsapp-backend.js    # Exemplos Node.js
│   └── package.json           # Dependências
│
└── 📚 Documentação
    ├── README-WHATSAPP.md     # Documentação completa
    └── QUICK-START.md         # Este guia
```

---

## ⚡ Dicas Rápidas

### Performance
- Use `headless: true` em produção
- Implemente rate limiting
- Aguarde 1-2s entre mensagens em massa

### Segurança
- Nunca exponha credenciais
- Use variáveis de ambiente
- Valide todos os inputs
- Use HTTPS em produção

### Debugging
```javascript
client.on('message', (msg) => {
    console.log('Nova mensagem:', {
        from: msg.from,
        body: msg.body,
        timestamp: msg.timestamp
    });
});
```

### Logs
```javascript
const winston = require('winston');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    transports: [
        new winston.transports.File({ filename: 'whatsapp.log' })
    ]
});
```

---

## 🆘 Problemas Comuns

### ❌ "Cannot find module 'whatsapp-web.js'"
```bash
npm install whatsapp-web.js
```

### ❌ "Error: Evaluation failed: Cannot read properties"
```bash
# Limpe os dados de autenticação
rm -rf .wwebjs_auth
```

### ❌ QR Code não aparece
```bash
# Instale qrcode-terminal
npm install qrcode-terminal
```

### ❌ "Protocol error: Page.captureScreenshot"
```bash
# Aumente o timeout do Puppeteer
const client = new Client({
    puppeteer: { 
        headless: true,
        args: ['--no-sandbox'],
        timeout: 60000
    }
});
```

---

## 📱 Próximos Passos

1. ✅ Teste a demo no navegador
2. ✅ Instale dependências Node.js
3. ✅ Execute exemplo básico
4. ✅ Personalize mensagens
5. ✅ Implemente lógica de negócio
6. ✅ Deploy em servidor (Heroku, Railway, etc.)

---

## 🔗 Links Úteis

- [WhatsApp Web.js Docs](https://wwebjs.dev/)
- [GitHub Repository](https://github.com/pedroslopez/whatsapp-web.js)
- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)

---

**💡 Dica:** Comece com a demo no navegador para entender a interface, depois migre para Node.js para integração real!
