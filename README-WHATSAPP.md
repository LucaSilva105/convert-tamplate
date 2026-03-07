# 🤖 Bot de WhatsApp - Conversor de Moedas

Bot automático para WhatsApp que responde mensagens e realiza conversão de moedas em tempo real.

## 📋 Funcionalidades

- ✅ Respostas automáticas a mensagens
- 💱 Conversão de moedas (USD, EUR, GBP → BRL)
- 📊 Consulta de cotações em tempo real
- 🔄 Atualização automática de taxas de câmbio
- 🎯 Sistema de comandos intuitivo
- 👋 Saudações personalizadas

## 🚀 Como Usar

### 1. Instalação

```bash
# Instalar dependências (já feito)
npm install
```

### 2. Iniciar o Bot

```bash
node whatsapp-bot.js
```

### 3. Autenticação

1. Ao iniciar, um **QR Code** será exibido no terminal
2. Abra o WhatsApp no seu celular
3. Vá em **Configurações** → **Aparelhos conectados** → **Conectar um aparelho**
4. Escaneie o QR Code exibido no terminal
5. Aguarde a mensagem "✅ Bot do WhatsApp está pronto!"

## 💬 Comandos Disponíveis

### Conversão de Moeda

```
converter [valor] [moeda]
```

**Exemplos:**
- `converter 100 USD` - Converte 100 dólares para reais
- `converter 50 EUR` - Converte 50 euros para reais
- `converter 75 GBP` - Converte 75 libras para reais

### Informações

- `ajuda` ou `help` ou `menu` - Mostra todos os comandos
- `cotação` ou `taxas` - Exibe as taxas de câmbio atuais
- `moedas` - Lista as moedas disponíveis

### Saudações

O bot responde automaticamente a:
- Oi, Olá, Hello, Hi, Hey
- Obrigado, Obg, Thanks

## 💱 Moedas Suportadas

| Código | Moeda | Símbolo |
|--------|-------|---------|
| USD | Dólar Americano | 🇺🇸 |
| EUR | Euro | 🇪🇺 |
| GBP | Libra Esterlina | 🇬🇧 |

## 📱 Exemplos de Uso

**Usuário:** `converter 100 USD`

**Bot:**
```
💰 Conversão de Moeda

100 USD = R$ 486.00

📊 Taxa: USD 1 = R$ 4.86
💱 Moeda: Dólar Americano

Use 'cotação' para ver todas as taxas
```

**Usuário:** `cotação`

**Bot:**
```
💰 Taxas de Câmbio Atuais

💵 1 USD = R$ 4.86
💶 1 EUR = R$ 5.32
💷 1 GBP = R$ 6.15

Atualizado automaticamente
```

## 🔧 Configuração Avançada

### Arquivo .env (Opcional)

Copie `.env.example` para `.env` e configure:

```bash
cp .env.example .env
```

### Variáveis Disponíveis

```env
# Prefixo para comandos (opcional)
BOT_PREFIX=!

# Número de administrador (opcional)
ADMIN_NUMBER=5511999999999@c.us

# Timeout de sessão (opcional)
SESSION_TIMEOUT=60000
```

## 🛠️ Tecnologias Utilizadas

- **whatsapp-web.js** - Interface com WhatsApp Web
- **qrcode-terminal** - Geração de QR Code no terminal
- **axios** - Requisições HTTP para API de câmbio
- **dotenv** - Gerenciamento de variáveis de ambiente

## 📊 Atualização de Taxas

- As taxas de câmbio são atualizadas **automaticamente a cada hora**
- Usa a API pública ExchangeRate-API
- Em caso de falha, mantém os valores padrão

## ⚙️ Requisitos do Sistema

- Node.js 14 ou superior
- Conexão com a internet
- WhatsApp instalado no celular

## 🐛 Resolução de Problemas

### QR Code não aparece
```bash
# Limpe a autenticação e tente novamente
rm -rf .wwebjs_auth/
node whatsapp-bot.js
```

### Bot não responde
- Verifique se o terminal mostra "✅ Bot do WhatsApp está pronto!"
- Certifique-se de que o celular está conectado à internet
- Reinicie o bot com Ctrl+C e execute novamente

### Erro de autenticação
- Delete a pasta `.wwebjs_auth/`
- Reinicie o bot e escaneie o QR Code novamente

## 🚦 Status do Bot

Quando ativo, o bot exibe:
```
✅ Bot do WhatsApp está pronto!
Aguardando mensagens...
```

Cada mensagem recebida é registrada:
```
📩 Mensagem de João: converter 100 USD
```

## 🛑 Parar o Bot

Para encerrar o bot de forma segura:

```bash
Ctrl + C
```

O bot será desconectado corretamente:
```
⏳ Encerrando bot...
✅ Bot encerrado com sucesso!
```

## 📝 Notas Importantes

1. **Sessão Persistente**: Após autenticar uma vez, o bot manterá a sessão mesmo após reiniciar
2. **Múltiplos Usuários**: O bot pode responder a múltiplos usuários simultaneamente
3. **Grupos**: O bot também funciona em grupos do WhatsApp
4. **Privacidade**: Todas as conversas são processadas localmente

## 🔐 Segurança

- Não compartilhe o QR Code com ninguém
- A pasta `.wwebjs_auth/` contém dados sensíveis - mantenha-a segura
- O arquivo `.gitignore` já está configurado para não versionar dados sensíveis

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a seção de Resolução de Problemas acima
2. Consulte a documentação do whatsapp-web.js
3. Verifique os logs no terminal

## 🎯 Próximos Passos

Possíveis melhorias:
- [ ] Adicionar mais moedas
- [ ] Histórico de conversões
- [ ] Gráficos de variação cambial
- [ ] Alertas de cotação
- [ ] Conversão entre moedas diferentes
- [ ] Suporte a criptomoedas

---

**Desenvolvido para automatizar respostas no WhatsApp** 🚀
