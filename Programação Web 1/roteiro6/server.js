const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

let usuarios = [];
let produtos = [];

app.post('/usuarios', (req, res) => {
  const { nome, idade } = req.body;

  if (!nome || idade === undefined) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Nome e idade são obrigatórios'
    });
  }

  const usuario = {
    id: usuarios.length + 1,
    nome,
    idade
  };

  usuarios.push(usuario);

  res.status(201).json({
    sucesso: true,
    dados: usuario
  });
});

app.get('/usuarios', (req, res) => {
  res.json({
    sucesso: true,
    dados: usuarios
  });
});

app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Usuário não encontrado'
    });
  }

  res.json({
    sucesso: true,
    dados: usuario
  });
});

app.put('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { nome, idade } = req.body;

  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Usuário não encontrado'
    });
  }

  if (!nome || idade === undefined) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Dados inválidos'
    });
  }

  usuario.nome = nome;
  usuario.idade = idade;

  res.json({
    sucesso: true,
    dados: usuario
  });
});

app.delete('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = usuarios.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Usuário não encontrado'
    });
  }

  usuarios.splice(index, 1);

  res.json({
    sucesso: true,
    mensagem: 'Usuário removido'
  });
});

app.post('/produtos', (req, res) => {
  const { nome, preco } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      sucesso: false,
      erro: 'Nome é obrigatório e não pode ser vazio'
    });
  }

  if (preco === undefined || typeof preco !== 'number' || preco <= 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Preço deve ser um número positivo'
    });
  }

  const produto = {
    id: produtos.length + 1,
    nome: nome.trim(),
    preco
  };

  produtos.push(produto);

  res.status(201).json({
    sucesso: true,
    dados: produto
  });
});

app.get('/produtos', (req, res) => {
  res.json({
    sucesso: true,
    dados: produtos
  });
});

app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id) || id <= 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'ID deve ser um número inteiro positivo'
    });
  }

  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Produto não encontrado'
    });
  }

  res.json({
    sucesso: true,
    dados: produto
  });
});

app.put('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { nome, preco } = req.body;

  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Produto não encontrado'
    });
  }

  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return res.status(400).json({
      sucesso: false,
      erro: 'Nome é obrigatório e não pode ser vazio'
    });
  }

  if (preco === undefined || typeof preco !== 'number' || preco <= 0) {
    return res.status(400).json({
      sucesso: false,
      erro: 'Preço deve ser um número positivo'
    });
  }

  produto.nome = nome.trim();
  produto.preco = preco;

  res.json({
    sucesso: true,
    dados: produto
  });
});

app.delete('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      sucesso: false,
      erro: 'Produto não encontrado'
    });
  }

  produtos.splice(index, 1);

  res.json({
    sucesso: true,
    mensagem: 'Produto removido'
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
