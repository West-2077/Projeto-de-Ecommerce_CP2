# Projeto de E-commerce - CP2

Este é um projeto completo de E-commerce contendo Front-end (Next.js) e Back-end (Express + SQLite) unificados no mesmo repositório para facilitar o desenvolvimento.

## 🛠️ Tecnologias e Versões Utilizadas

- **Node.js:** `v20.10.0`
- **Front-end:**
  - Next.js (App Router)
  - React 
  - TypeScript
  - Tailwind CSS 
- **Back-end:**
  - Express `^4.19.2`
  - SQLite3 (`better-sqlite3` `^11.1.2` - *Atenção: A versão 11 foi escolhida por ser 100% compatível com Node 20*)
  - bcrypt `^5.1.1` (Hash de senhas)
  - jsonwebtoken `^9.0.2` (Autenticação JWT)
- **Ferramentas Extras:**
  - concurrently (Para rodar front e back juntos)

---

## 🚀 Como Rodar o Projeto

Você não precisa mais abrir dois terminais separados! 

### 1. Instalando as dependências
No terminal, na raiz do projeto, instale todas as dependências do Front-end e Back-end de uma só vez:
```bash
npm install
```

### 2. Rodando Tudo Junto
Abra um terminal na raiz do projeto e execute:
```bash
npm run dev:all
```
Esse comando irá ligar simultaneamente:
- O **Front-end** (Next.js) na porta **3000** (`http://localhost:3000`)
- O **Back-end** (Express) na porta **3001** (`http://localhost:3001`)

*(O banco de dados `ecommerce.db` é criado automaticamente na pasta `server/` ao ligar o back-end pela primeira vez).*

---

## 📁 Estrutura de Pastas

- `/app` e `/public`: Arquivos do Next.js (Páginas, componentes, imagens, estilos globais).
- `/server`: Arquivos do Back-end (Banco de dados, rotas do Express).
  - `/server/server.js`: Ponto de entrada da API.
  - `/server/database.js`: Configuração do SQLite e tabelas.

---

## 📚 Documentação da API (Back-end)

A API roda por padrão em `http://localhost:3001`.

### Rotas Públicas

#### `POST /users`
Cria um novo usuário. A senha é criptografada.
- **Body (JSON)**:
  ```json
  { "nome": "João", "email": "joao@email.com", "senha": "123" }
  ```

#### `POST /login`
Faz o login e retorna um token de autenticação JWT (1h).
- **Body (JSON)**:
  ```json
  { "email": "joao@email.com", "senha": "123" }
  ```

### Rotas Privadas (Carrinho)
> **Atenção:** Requer Header `Authorization: Bearer <token>`

- **`GET /cart`**: Retorna todos os itens do carrinho do usuário.
- **`POST /cart`**: Adiciona jogo ou atualiza a quantidade (`{ "game_id": 10, "quantidade": 2 }`).
- **`DELETE /cart/:id`**: Remove item específico do carrinho (pelo ID do carrinho).
