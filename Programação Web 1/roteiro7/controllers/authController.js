const jwt = require('jsonwebtoken');

const SECRET = process.env.SECRET;

const usuarios = [
  { id: 1, nome: 'Ana', email: 'ana@email.com', senha: '123456', role: 'admin' },
  { id: 2, nome: 'Carlos', email: 'carlos@email.com', senha: '654321', role: 'user' }
];

let proximoId = 3;

function registrar(req, res) {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Nome, email e senha são obrigatórios' });
  }

  const existe = usuarios.find(u => u.email === email);
  if (existe) {
    return res.status(400).json({ erro: 'Email já cadastrado' });
  }

  const novoUsuario = {
    id: proximoId++,
    nome,
    email,
    senha,
    role: 'user'
  };

  usuarios.push(novoUsuario);

  res.status(201).json({
    sucesso: true,
    dados: { id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email, role: novoUsuario.role }
  });
}

function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Email e senha são obrigatórios' });
  }

  const usuario = usuarios.find(u => u.email === email && u.senha === senha);

  if (!usuario) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome, role: usuario.role },
    SECRET,
    { expiresIn: '1m' }
  );

  res.json({ sucesso: true, token });
}

module.exports = { registrar, login };
