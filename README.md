# WhatsApp Bot - Resposta Automática de Mensagens

Bot automatizado para WhatsApp que responde mensagens usando whatsapp-web.js.

## Funcionalidades

- Resposta automática a mensagens
- Sistema de comandos personalizados
- Autenticação via QR Code
- Suporte a múltiplos comandos:
  - `!oi` - Saudação
  - `!ajuda` - Lista de comandos
  - `!info` - Informações sobre o bot
  - `!ping` - Verifica status do bot
  - `!hora` - Mostra hora atual
  - `!data` - Mostra data atual

## Pré-requisitos

- Node.js 14 ou superior
- NPM ou Yarn
- WhatsApp instalado no celular

## Instalação

1. Clone ou baixe este repositório

2. Instale as dependências:
```bash
npm install
```

## Como Usar

1. Inicie o bot:
```bash
npm start
```

2. Um QR Code será exibido no terminal

3. Abra o WhatsApp no seu celular:
   - Vá em **Configurações** > **Dispositivos conectados**
   - Toque em **Conectar um dispositivo**
   - Escaneie o QR Code exibido no terminal

4. Aguarde a mensagem "Bot do WhatsApp está pronto e funcionando!"

5. Envie uma mensagem para o número conectado de outro contato

## Desenvolvimento

Para rodar em modo de desenvolvimento com auto-reload:
```bash
npm run dev
```

## Personalização

### Adicionar Novos Comandos

Edite o arquivo `bot.js` e adicione novos casos no switch statement:

```javascript
case '!meucomando':
    await message.reply('Minha resposta personalizada');
    break;
```

### Modificar Comportamento

- **Ativar respostas em grupos**: Remova ou comente o bloco que ignora mensagens de grupo
- **Alterar respostas padrão**: Modifique as strings nas respostas de cada comando
- **Adicionar lógica complexa**: Implemente funções adicionais antes do switch statement

## Estrutura do Projeto

```
.
├── bot.js              # Arquivo principal do bot
├── package.json        # Dependências e scripts
├── README.md          # Este arquivo
└── .wwebjs_auth/      # Pasta de autenticação (gerada automaticamente)
```

## Notas Importantes

- A pasta `.wwebjs_auth/` é criada automaticamente e armazena a sessão do WhatsApp
- Não compartilhe esta pasta, pois ela contém suas credenciais
- O bot responde apenas a mensagens diretas (não de grupos) por padrão
- Para parar o bot, pressione `Ctrl+C` no terminal

## Troubleshooting

### QR Code não aparece
- Verifique se todas as dependências foram instaladas
- Certifique-se de ter Node.js instalado corretamente

### Bot não responde
- Verifique se o bot está conectado (mensagem "Bot do WhatsApp está pronto")
- Verifique os logs no terminal
- Tente enviar um comando válido como `!ping`

### Erro de autenticação
- Delete a pasta `.wwebjs_auth/` e tente novamente
- Certifique-se de que o WhatsApp no celular está conectado à internet

## Licença

ISC
