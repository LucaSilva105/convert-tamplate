# WhatsApp Auto-Responder Bot

Bot automático para responder mensagens no WhatsApp usando Node.js e whatsapp-web.js.

## 📋 Características

- ✅ Respostas automáticas personalizáveis
- 🤖 Detecção de palavras-chave
- ⏰ Horário comercial configurável
- 👥 Opção para ignorar grupos
- 💬 Simulação de digitação
- 📊 Sistema de logs
- 🔐 Autenticação persistente
- 🌐 Suporte a português

## 🚀 Instalação

### Pré-requisitos

- Node.js 14 ou superior
- NPM ou Yarn
- Conta WhatsApp ativa

### Passos

1. **Clone ou baixe este repositório**

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure o bot (opcional):**
   Edite o arquivo `config.js` para personalizar:
   - Mensagens de resposta automática
   - Palavras-chave
   - Horário comercial
   - Configurações de logging

## 📖 Como Usar

### Versão Básica

Execute o bot básico com funcionalidades essenciais:

```bash
node whatsapp-bot.js
```

### Versão Avançada (Recomendada)

Execute o bot avançado com configurações personalizáveis:

```bash
node whatsapp-bot-advanced.js
```

### Primeira Execução

1. Execute o bot usando um dos comandos acima
2. Um QR Code será exibido no terminal
3. Abra o WhatsApp no seu celular
4. Vá em **Configurações** → **Aparelhos conectados** → **Conectar um aparelho**
5. Escaneie o QR Code
6. Aguarde a mensagem "Cliente WhatsApp está pronto!"
7. O bot agora responderá automaticamente às mensagens

### Parando o Bot

Pressione `Ctrl + C` no terminal para encerrar o bot.

## ⚙️ Configuração

### Arquivo `config.js`

#### Respostas Automáticas

```javascript
responses: {
    greeting: {
        keywords: ['oi', 'olá', 'hey'],
        reply: 'Olá! Como posso ajudar?'
    }
}
```

#### Horário Comercial

```javascript
businessHours: {
    enabled: true,
    schedule: {
        monday: { start: '09:00', end: '18:00' },
        // ... outros dias
    }
}
```

#### Simulação de Digitação

```javascript
typingSimulation: {
    enabled: true,
    minDelay: 1000,
    maxDelay: 3000
}
```

## 📝 Comandos do Bot Básico

O bot básico (`whatsapp-bot.js`) possui os seguintes comandos:

- `oi` / `olá` - Saudação
- `ajuda` / `?` - Mostra comandos disponíveis
- `status` - Verifica status do bot
- `hora` - Mostra hora e data atual
- `info` - Informações sobre o bot

## 🎯 Casos de Uso

### 1. Mensagem de Ausência
Configure o bot para responder quando você estiver indisponível:

```javascript
defaultMessage: {
    enabled: true,
    text: 'Estou indisponível no momento. Retornarei em breve!'
}
```

### 2. Atendimento Comercial
Configure horários de atendimento:

```javascript
businessHours: {
    enabled: true,
    outsideHoursMessage: 'Nosso horário de atendimento é de segunda a sexta, das 9h às 18h.'
}
```

### 3. FAQ Automático
Adicione respostas para perguntas frequentes:

```javascript
responses: {
    pricing: {
        keywords: ['preço', 'quanto custa', 'valor'],
        reply: 'Nossos preços começam em R$ 99,00. Para mais informações, visite nosso site.'
    }
}
```

## 🔧 Solução de Problemas

### QR Code não aparece
- Certifique-se de que o terminal suporta caracteres Unicode
- Tente redimensionar a janela do terminal

### Erro de autenticação
- Delete a pasta `.wwebjs_auth`
- Execute o bot novamente para gerar novo QR Code

### Bot não responde
- Verifique se `autoResponse.enabled` está como `true` no `config.js`
- Verifique os logs no terminal
- Certifique-se de que as palavras-chave estão corretas

### Erro de memória
- O bot usa Puppeteer, que pode consumir bastante memória
- Considere aumentar a memória disponível para Node.js:
```bash
node --max-old-space-size=4096 whatsapp-bot-advanced.js
```

## 📁 Estrutura de Arquivos

```
.
├── whatsapp-bot.js           # Bot básico com comandos fixos
├── whatsapp-bot-advanced.js  # Bot avançado com configurações
├── config.js                 # Arquivo de configuração
├── package.json              # Dependências do projeto
├── .wwebjs_auth/            # Dados de autenticação (gerado automaticamente)
└── README.md                # Este arquivo
```

## ⚠️ Avisos Importantes

1. **Termos de Serviço do WhatsApp**: Este bot usa o WhatsApp Web, que não é oficialmente suportado para automação. Use por sua própria conta e risco.

2. **Rate Limiting**: Evite enviar muitas mensagens em curto período para não ser bloqueado.

3. **Privacidade**: Mantenha seguras as credenciais de autenticação (pasta `.wwebjs_auth`).

4. **Uso Pessoal**: Este bot é recomendado para uso pessoal ou em pequena escala.

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **whatsapp-web.js** - Biblioteca para WhatsApp Web
- **qrcode-terminal** - Geração de QR Code no terminal
- **Puppeteer** - Automação de navegador (dependência do whatsapp-web.js)

## 📚 Recursos Adicionais

- [Documentação whatsapp-web.js](https://docs.wwebjs.dev/)
- [API Reference](https://docs.wwebjs.dev/Client.html)
- [GitHub whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js)

## 🤝 Contribuindo

Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Enviar pull requests

## 📄 Licença

Este projeto é fornecido como está, sem garantias. Use por sua conta e risco.

## 💡 Dicas

1. **Backup**: Faça backup da pasta `.wwebjs_auth` para não precisar escanear o QR Code novamente

2. **Execução em Servidor**: Para rodar 24/7, considere usar:
   - PM2: `npm install -g pm2 && pm2 start whatsapp-bot-advanced.js`
   - Screen/Tmux em servidores Linux
   - Serviços de cloud (mas atenção aos custos)

3. **Múltiplas Instâncias**: Você pode rodar múltiplos bots com diferentes números de WhatsApp usando diferentes `dataPath` no `LocalAuth`

4. **Personalização**: O bot é totalmente personalizável. Explore o código e adapte às suas necessidades!

## 🎉 Pronto para Usar!

Execute o bot e comece a responder mensagens automaticamente no WhatsApp!

```bash
node whatsapp-bot-advanced.js
```

---

**Desenvolvido com ❤️ usando Node.js e WhatsApp Web**
