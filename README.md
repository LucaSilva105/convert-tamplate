# 💬 App de Mensagens

Uma aplicação web moderna para visualizar e responder mensagens em tempo real.

## ✨ Funcionalidades

- 📬 **Lista de Mensagens**: Visualize todas as suas mensagens organizadas
- 💭 **Conversas em Thread**: Veja o histórico completo de cada conversa
- ✍️ **Responder Mensagens**: Envie respostas rápidas diretamente na interface
- 🗑️ **Gerenciar Conversas**: Exclua conversas que não são mais necessárias
- 📱 **Design Responsivo**: Funciona perfeitamente em desktop e mobile
- ⚡ **Tempo Real**: Interface atualizada dinamicamente
- 🎨 **Interface Moderna**: Design clean e intuitivo com tema escuro

## 🚀 Como Executar

### Pré-requisitos
- Node.js 22 (já instalado no ambiente)

### Instalação e Execução

1. As dependências já estão instaladas. Para executar o servidor:

```bash
npm start
```

2. Abra seu navegador e acesse:
```
http://localhost:3000
```

## 📖 Como Usar

1. **Visualizar Mensagens**: No painel esquerdo, você verá todas as mensagens recebidas
2. **Abrir Conversa**: Clique em qualquer mensagem para abrir a conversa completa
3. **Responder**: Digite sua resposta no campo de texto e clique em "Enviar" (ou pressione Enter)
4. **Excluir**: Use o botão "Excluir Conversa" para remover uma mensagem

## 🛠️ Tecnologias Utilizadas

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **API**: RESTful API
- **Armazenamento**: Em memória (para demonstração)

## 📁 Estrutura do Projeto

```
/vercel/sandbox/
├── server.js          # Servidor Express com API REST
├── app.html           # Interface do usuário
├── package.json       # Dependências e scripts
└── README.md          # Este arquivo
```

## 🔌 API Endpoints

### GET /api/messages
Retorna todas as mensagens

### GET /api/messages/:id
Retorna uma mensagem específica

### POST /api/messages
Cria uma nova mensagem
```json
{
  "sender": "Nome do Remetente",
  "content": "Conteúdo da mensagem",
  "avatar": "👤"
}
```

### POST /api/messages/:id/reply
Adiciona uma resposta a uma mensagem
```json
{
  "content": "Conteúdo da resposta",
  "sender": "Você"
}
```

### DELETE /api/messages/:id
Exclui uma mensagem

## 🎯 Mensagens de Exemplo

O aplicativo vem pré-carregado com 4 mensagens de exemplo para demonstração:
- João Silva - Pergunta sobre projeto
- Maria Santos - Revisão de documento
- Pedro Costa - Confirmação de reunião
- Ana Oliveira - Solicitação de ligação

## 💡 Dicas de Uso

- Use **Enter** para enviar rapidamente (Shift+Enter para nova linha)
- As mensagens mais recentes aparecem no topo
- O contador ao lado da mensagem indica quantas respostas ela tem
- Mensagens próprias aparecem em azul à direita
- Mensagens recebidas aparecem em cinza à esquerda

## 🔄 Próximos Passos (Melhorias Futuras)

- [ ] Persistência em banco de dados
- [ ] Autenticação de usuários
- [ ] Notificações em tempo real com WebSockets
- [ ] Upload de arquivos e imagens
- [ ] Busca e filtros de mensagens
- [ ] Marcar como lida/não lida
- [ ] Temas claro/escuro

## 📝 Notas

- Os dados são armazenados em memória e serão perdidos ao reiniciar o servidor
- O servidor roda na porta 3000 por padrão
- A aplicação foi desenvolvida para fins de demonstração

---

Desenvolvido com ❤️ usando Node.js e Express
