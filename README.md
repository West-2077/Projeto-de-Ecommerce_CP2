# Projeto de E-commerce - CP2

Este é um projeto de E-commerce que contém tanto o **Front-end** (React) quanto o **Back-end** (Node.js + Express + SQLite).

## 🚀 Como Rodar o Projeto

Para que o projeto funcione por completo localmente, você precisará rodar o Front-end e o Back-end simultaneamente em terminais separados.

### 1. Instalando as dependências

No terminal, na raiz do projeto, instale todas as dependências:
```bash
npm install
```

### 2. Rodando o Back-end (Servidor e Banco de Dados)

Abra um terminal e execute o seguinte comando:
```bash
npm run start-server
```
O servidor back-end irá iniciar na porta **3001** (`http://localhost:3001`).
O banco de dados SQLite (`ecommerce.db`) será criado automaticamente na pasta `server/` ao rodar a aplicação pela primeira vez, junto com as tabelas de `users` e `cart_items`.

### 3. Rodando o Front-end (React)

Abra um **novo terminal** na raiz do projeto e execute:
```bash
npm start
```
A aplicação React irá rodar na porta **3000**. Você pode acessá-la abrindo [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 📚 Documentação da API (Back-end)

O back-end roda por padrão em `http://localhost:3001`.

### Rotas Públicas

#### `POST /users`
Cria um novo usuário. A senha é criptografada com `bcrypt`.
- **Body (JSON)**:
  ```json
  {
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "senha_segura_123"
  }
  ```

#### `POST /login`
Faz o login e retorna um token de autenticação JWT válido por 1 hora.
- **Body (JSON)**:
  ```json
  {
    "email": "joao@email.com",
    "senha": "senha_segura_123"
  }
  ```
- **Retorno (JSON)**:
  ```json
  {
    "message": "Login bem-sucedido!",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI..."
  }
  ```

### Rotas Privadas (Carrinho)
> **Atenção:** Todas as rotas abaixo requerem o cabeçalho de autorização com o token JWT retornado no `/login`.
> Exemplo de Header: `Authorization: Bearer <seu_token>`

#### `GET /cart`
Retorna todos os itens do carrinho do usuário logado.

#### `POST /cart`
Adiciona um jogo ao carrinho ou atualiza a quantidade se ele já existir.
- **Body (JSON)**:
  ```json
  {
    "game_id": 10,
    "quantidade": 2
  }
  ```
*(Nota: `quantidade` é opcional, o padrão é 1)*

#### `DELETE /cart/:id`
Remove um item específico do carrinho (o `:id` na URL é o ID da linha do item no carrinho `cart_items.id`, e não o `game_id`). O usuário só consegue remover itens do seu próprio carrinho.

---

## 🛠 Tecnologias Utilizadas

- **Front-end**: React
- **Back-end**: Node.js, Express
- **Banco de Dados**: SQLite (`better-sqlite3`)
- **Segurança**: JWT (`jsonwebtoken`) para autenticação e `bcrypt` para hash de senhas.
- **Variáveis de Ambiente**: `dotenv`
