# Agente de Resposta a Mensagens

Sistema de agente inteligente para responder mensagens automaticamente, integrado com aplicação de conversão de moedas.

## Funcionalidades

### Agente de Mensagens (agent.js)

O agente é capaz de:

- **Análise de Intenção**: Identifica automaticamente a intenção do usuário baseado em palavras-chave
- **Respostas Contextuais**: Fornece respostas apropriadas para diferentes tipos de mensagens
- **Histórico de Conversação**: Mantém registro das últimas 50 mensagens (configurável)
- **Respostas Variadas**: Múltiplas variações de resposta para cada categoria
- **Customização**: Permite adicionar respostas personalizadas

### Categorias de Resposta

1. **Saudações** (greeting): Responde a "oi", "olá", "bom dia", etc.
2. **Ajuda** (help): Explica como usar o sistema
3. **Conversão** (conversion): Guia sobre conversão de moedas
4. **Moedas** (currencies): Informações sobre moedas disponíveis
5. **Agradecimentos** (thanks): Responde a "obrigado", "valeu", etc.
6. **Erro** (error): Mensagem padrão quando não entende

## Estrutura de Arquivos

```
/
├── agent.js          # Classe principal do agente
├── app.js            # Integração com a interface
├── index.html        # Interface com chat integrado
├── styles.css        # Estilos incluindo o chat
└── README.md         # Esta documentação
```

## Uso

### Inicialização Básica

```javascript
// O agente é inicializado automaticamente em app.js
const agent = new MessageAgent({
  name: 'Assistente de Conversão',
  maxHistoryLength: 100
});
```

### Enviar Mensagem

```javascript
const response = agent.respond('Olá, como funciona?');
console.log(response.message);    // Resposta do agente
console.log(response.intent);     // Intenção detectada
console.log(response.timestamp);  // Timestamp da resposta
```

### Adicionar Respostas Customizadas

```javascript
agent.addCustomResponse('greeting', 'Olá! Seja muito bem-vindo!');
```

### Acessar Histórico

```javascript
const history = agent.getHistory();
console.log(history);
```

### Limpar Histórico

```javascript
agent.clearHistory();
```

## Interface do Chat

O chat está localizado no canto inferior direito da página e possui:

- **Minimizar/Maximizar**: Botão no cabeçalho
- **Área de Mensagens**: Scrollável com histórico visual
- **Input de Mensagem**: Campo de texto com envio por Enter ou botão
- **Design Responsivo**: Adapta-se a telas mobile

### Comandos de Debug

No console do navegador:

```javascript
// Ver histórico completo
window.agentDebug.getHistory();

// Limpar histórico
window.agentDebug.clearHistory();

// Adicionar nova resposta
window.agentDebug.addResponse('greeting', 'Nova saudação!');

// Acessar o agente diretamente
window.agentDebug.agent;
```

## Integração com Conversão de Moedas

O agente está integrado com o formulário de conversão:

- Notifica quando uma conversão é realizada
- Fornece ajuda sobre o processo de conversão
- Explica as moedas disponíveis (USD, EUR, GBP)

## Customização

### Modificar Respostas Padrão

Edite o método `getDefaultResponses()` em `agent.js`:

```javascript
getDefaultResponses() {
  return {
    greeting: [
      'Sua saudação customizada 1',
      'Sua saudação customizada 2'
    ],
    // ... outras categorias
  };
}
```

### Adicionar Nova Categoria

1. Adicione a categoria em `getDefaultResponses()`
2. Adicione lógica de detecção em `analyzeIntent()`

```javascript
// Em analyzeIntent()
if (/nova-palavra-chave/.test(messageLower)) {
  return 'nova_categoria';
}
```

### Estilos do Chat

Modifique as variáveis CSS em `styles.css`:

```css
.agent-chat {
  width: 350px;          /* Largura do chat */
  height: 500px;         /* Altura do chat */
  bottom: 20px;          /* Distância do fundo */
  right: 20px;           /* Distância da direita */
}
```

## Exemplos de Conversação

```
Usuário: Olá!
Agente: Olá! Como posso ajudar você hoje?

Usuário: Como funciona a conversão?
Agente: Posso ajudar você a converter valores entre Real (BRL)
        e outras moedas como Dólar (USD), Euro (EUR) e Libra Esterlina (GBP).

Usuário: Quais moedas estão disponíveis?
Agente: Trabalhamos com Dólar Americano (USD), Euro (EUR)
        e Libra Esterlina (GBP).

Usuário: Obrigado!
Agente: De nada! Estou sempre aqui para ajudar.
```

## Tecnologias Utilizadas

- **JavaScript (ES6+)**: Classes, arrow functions, async/await
- **HTML5**: Estrutura semântica
- **CSS3**: Flexbox, animações, responsividade
- **Vanilla JS**: Sem dependências externas

## Melhorias Futuras

- [ ] Integração com API de IA (OpenAI, Google Gemini)
- [ ] Suporte a múltiplos idiomas
- [ ] Reconhecimento de voz
- [ ] Análise de sentimento
- [ ] Persistência de histórico (localStorage)
- [ ] Notificações push
- [ ] Temas customizáveis
- [ ] Export de conversas

## Licença

Projeto de código aberto para fins educacionais.
