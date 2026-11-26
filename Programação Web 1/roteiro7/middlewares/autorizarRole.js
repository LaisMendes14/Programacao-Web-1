function autorizarRole(roleNecessaria) {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(500).json({ erro: 'Usuário não carregado' });
    }
    if (req.usuario.role !== roleNecessaria) {
      return res.status(403).json({ erro: 'Acesso negado' });
    }
    next();
  };
}

module.exports = autorizarRole;
