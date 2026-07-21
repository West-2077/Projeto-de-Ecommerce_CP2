require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./database');

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_change_in_production';

// Rota de Cadastro
app.post('/users', async (req, res) => {
  const { nome, email, senha } = req.body;
  if (!nome || !email || !senha) {
    return res.status(400).json({ error: 'Nome, email e senha são obrigatórios.' });
  }

  try {
    const saltRounds = 10;
    const senhaHasheada = await bcrypt.hash(senha, saltRounds);

    const insertUser = db.prepare('INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)');
    const result = insertUser.run(nome, email, senhaHasheada);

    res.status(201).json({ message: 'Usuário criado com sucesso!', id: result.lastInsertRowid });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(400).json({ error: 'Email já cadastrado.' });
    }
    res.status(500).json({ error: 'Erro ao criar usuário.' });
  }
});

// Rota de Login
app.post('/login', async (req, res) => {
  const { email, senha } = req.body;
  if (!email || !senha) {
    return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
  }

  try {
    const getUser = db.prepare('SELECT * FROM users WHERE email = ?');
    const user = getUser.get(email);

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const senhaCorreta = await bcrypt.compare(senha, user.senha);
    if (!senhaCorreta) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const token = jwt.sign({ userId: user.id, nome: user.nome }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login bem-sucedido!', token });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao fazer login.' });
  }
});

// Middleware de Autenticação
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Adiciona os dados do usuário logado na requisição (ex: req.user.userId)
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido ou expirado.' });
  }
};

// =======================
// Rotas de Carrinho (Protegidas)
// =======================

// Buscar Carrinho do usuário logado (GET /cart)
app.get('/cart', authMiddleware, (req, res) => {
  try {
    const getCart = db.prepare('SELECT * FROM cart_items WHERE user_id = ?');
    const items = getCart.all(req.user.userId);
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar carrinho.' });
  }
});

// Adicionar item ao Carrinho (POST /cart)
app.post('/cart', authMiddleware, (req, res) => {
  const { game_id, quantidade } = req.body;
  
  if (!game_id) {
    return res.status(400).json({ error: 'game_id é obrigatório.' });
  }

  const qty = quantidade || 1;

  try {
    const checkItem = db.prepare('SELECT * FROM cart_items WHERE user_id = ? AND game_id = ?');
    const existingItem = checkItem.get(req.user.userId, game_id);

    if (existingItem) {
      // Atualiza quantidade se já existe
      const updateItem = db.prepare('UPDATE cart_items SET quantidade = quantidade + ? WHERE id = ?');
      updateItem.run(qty, existingItem.id);
      return res.json({ message: 'Quantidade atualizada no carrinho.' });
    } else {
      // Insere novo item
      const insertItem = db.prepare('INSERT INTO cart_items (user_id, game_id, quantidade) VALUES (?, ?, ?)');
      insertItem.run(req.user.userId, game_id, qty);
      return res.status(201).json({ message: 'Item adicionado ao carrinho.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao adicionar ao carrinho.' });
  }
});

// Remover item do Carrinho (DELETE /cart/:id)
app.delete('/cart/:id', authMiddleware, (req, res) => {
  const cartItemId = req.params.id;

  try {
    const deleteItem = db.prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?');
    const result = deleteItem.run(cartItemId, req.user.userId);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Item não encontrado no seu carrinho.' });
    }

    res.json({ message: 'Item removido do carrinho.' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover do carrinho.' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor backend rodando na porta ${PORT}`);
});
