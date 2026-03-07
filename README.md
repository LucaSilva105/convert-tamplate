# WhatsApp Bot - Responder Mensagens Automaticamente

Bot automatizado para responder mensagens no WhatsApp usando Node.js e whatsapp-web.js.

## 📋 Funcionalidades

O bot responde automaticamente às seguintes mensagens:

- **Saudações**: "oi", "olá" → Responde com saudação
- **Ajuda**: "ajuda", "help" → Mostra menu de comandos
- **Horário**: "horário", "hora" → Mostra data e hora atual
- **Informações**: "info", "sobre" → Informações sobre o bot
- **Conversor de Moedas**: "converter", "moeda" → Mostra taxas de câmbio
- **Conversão**: "100 USD", "50 EUR" → Converte valores para reais
- **Agradecimento**: "obrigado", "valeu" → Responde educadamente
- **Despedida**: "tchau", "até" → Despede-se
- **Outras mensagens**: Responde com mensagem padrão

## 🚀 Como Usar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar o Bot

```bash
npm start
```

### 3. Autenticar com WhatsApp

1. Quando o bot iniciar, um QR Code será exibido no terminal
2. Abra o WhatsApp no seu celular
3. Vá em **Configurações** → **Aparelhos Conectados** → **Conectar Aparelho**
4. Escaneie o QR Code exibido no terminal
5. Aguarde a mensagem "✅ Cliente WhatsApp conectado e pronto!"

### 4. Testar o Bot

Envie uma mensagem para o número conectado:
- "oi" → Receberá uma saudação
- "ajuda" → Verá o menu completo
- "100 USD" → Converterá 100 dólares para reais

## 📦 Dependências

- **whatsapp-web.js**: Biblioteca para integração com WhatsApp Web
- **qrcode-terminal**: Exibe QR Code no terminal para autenticação

## ⚙️ Configuração

O bot está configurado para:
- Ignorar mensagens de grupos
- Ignorar status do WhatsApp
- Responder apenas mensagens diretas (privadas)
- Usar autenticação local (LocalAuth) para manter a sessão

## 🔧 Personalização

Para adicionar novos comandos, edite o arquivo `index.js` e adicione novas condições no evento `message`:

```javascript
else if (messageBody.includes('seu_comando')) {
    await message.reply('Sua resposta aqui');
}
```

## 📝 Notas Importantes

- O bot precisa estar rodando continuamente para responder mensagens
- A primeira execução requer autenticação via QR Code
- As sessões são salvas localmente na pasta `.wwebjs_auth`
- Não compartilhe a pasta de autenticação com terceiros

## 🛠️ Requisitos do Sistema

- Node.js 22 ou superior
- Conexão com internet estável
- WhatsApp instalado no celular

## 🐛 Solução de Problemas

Se o bot não conectar:
1. Verifique sua conexão com internet
2. Tente deletar a pasta `.wwebjs_auth` e autenticar novamente
3. Certifique-se de que o WhatsApp Web está funcionando no navegador

## 📄 Licença

ISC
