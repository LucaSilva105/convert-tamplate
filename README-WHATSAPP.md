# 🟢 WhatsApp Message Responder

Sistema automático para responder mensagens no WhatsApp Web.

## 📋 Funcionalidades

✅ **Conexão com WhatsApp Web** - Interface para gerenciar conexão  
✅ **Respostas Automáticas** - Configure mensagens de resposta automática  
✅ **Envio Manual** - Envie mensagens manualmente para qualquer número  
✅ **Histórico de Mensagens** - Visualize todas as mensagens recebidas  
✅ **Log de Atividades** - Acompanhe todas as ações do sistema  
✅ **Interface Moderna** - Design responsivo e intuitivo  

## 🚀 Como Usar

### 1. Abrir a Aplicação

Abra o arquivo `whatsapp.html` no seu navegador:

```bash
# No seu navegador, abra:
file:///caminho/para/whatsapp.html

# Ou use um servidor local:
python3 -m http.server 8000
# Depois acesse: http://localhost:8000/whatsapp.html
```

### 2. Conectar ao WhatsApp

1. Clique no botão **"Conectar ao WhatsApp Web"**
2. Aguarde a conexão ser estabelecida
3. O status mudará para "Conectado" 🟢

### 3. Configurar Resposta Automática

1. Vá até a seção **"Configurar Resposta Automática"**
2. Digite a mensagem que deseja enviar automaticamente
3. Marque/desmarque o checkbox para ativar/desativar
4. Clique em **"Salvar Configurações"**

### 4. Enviar Mensagem Manual

1. Vá até a seção **"Enviar Mensagem Manual"**
2. Digite o número de telefone com código do país (ex: +5511999999999)
3. Digite sua mensagem
4. Clique em **"Enviar Mensagem"**

## ⚙️ Funcionalidades da Demonstração

**IMPORTANTE:** Esta versão é uma **demonstração** que simula o funcionamento.

- ✅ Mensagens simuladas aparecem automaticamente após conectar
- ✅ Respostas automáticas são registradas no log
- ✅ Interface totalmente funcional
- ❌ Não envia mensagens reais para WhatsApp (versão demo)

## 🔧 Integração com WhatsApp Real

Para usar com WhatsApp Web **real**, você precisa integrar com:

### Opção 1: WhatsApp Web.js (Recomendado)

```bash
# Instalar dependências
npm init -y
npm install whatsapp-web.js qrcode-terminal
```

```javascript
// server.js
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, {small: true});
});

client.on('ready', () => {
    console.log('WhatsApp conectado!');
});

client.on('message', async (msg) => {
    console.log('Mensagem recebida:', msg.body);
    
    // Resposta automática
    await msg.reply('Obrigado pela sua mensagem! 😊');
});

client.initialize();
```

### Opção 2: API Oficial do WhatsApp Business

- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)
- Requer aprovação do Meta/Facebook
- Ideal para empresas

### Opção 3: Serviços de Terceiros

- **Twilio**: https://www.twilio.com/whatsapp
- **MessageBird**: https://www.messagebird.com/
- **360dialog**: https://www.360dialog.com/

## 📱 Estrutura do Projeto

```
.
├── whatsapp.html          # Interface principal
├── whatsapp-styles.css    # Estilos da aplicação
├── whatsapp.js            # Lógica do sistema
└── README-WHATSAPP.md     # Esta documentação
```

## 🎨 Personalização

### Alterar Cores

Edite as variáveis CSS em `whatsapp-styles.css`:

```css
:root {
  --primary-color: #25D366;    /* Verde do WhatsApp */
  --primary-dark: #128C7E;     /* Verde escuro */
  --bg-dark: #0a0f1e;          /* Fundo escuro */
  /* ... */
}
```

### Alterar Mensagem Padrão

No arquivo `whatsapp.js`, linha 9:

```javascript
this.autoReplyMessage = "Sua mensagem personalizada aqui! 😊";
```

## 🔒 Segurança

⚠️ **Avisos Importantes:**

- Nunca compartilhe códigos QR do WhatsApp
- Não exponha credenciais em código frontend
- Use HTTPS em produção
- Implemente rate limiting para evitar spam
- Valide todos os inputs do usuário

## 📝 Logs e Monitoramento

O sistema registra todas as atividades:

- 🔵 **Info**: Eventos normais do sistema
- 🟢 **Success**: Ações bem-sucedidas
- 🟡 **Warning**: Avisos e alertas
- 🔴 **Error**: Erros e falhas

## 🐛 Resolução de Problemas

### Não consigo conectar

- Verifique se está usando um navegador moderno (Chrome, Firefox, Edge)
- Limpe o cache do navegador
- Verifique as permissões do navegador

### Mensagens não aparecem

- Certifique-se de estar conectado
- Recarregue a página
- Verifique o console do navegador (F12)

### Respostas não são enviadas

- Verifique se as respostas automáticas estão ativadas
- Confirme se a conexão está estabelecida
- Veja os logs de atividade para mais detalhes

## 📞 Suporte

Para integração real com WhatsApp, consulte:

- [Documentação WhatsApp Web.js](https://wwebjs.dev/)
- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)
- [Comunidade no GitHub](https://github.com/pedroslopez/whatsapp-web.js)

## 📄 Licença

Este projeto é livre para uso pessoal e comercial.

---

**Desenvolvido com ❤️ para automatizar suas mensagens do WhatsApp**
