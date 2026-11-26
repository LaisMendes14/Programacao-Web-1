function perfil(req, res) {
  res.json({
    sucesso: true,
    dados: req.usuario
  });
}

function adminDashboard(req, res) {
  res.json({
    sucesso: true,
    mensagem: `Bem-vindo ao painel admin, ${req.usuario.nome}`
  });
}

module.exports = { perfil, adminDashboard };
