const jwt = require("jsonwebtoken");
require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET;

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).send({ error: "Nenhum token fornecido." });
  }

  const parts = authHeader.split(" ");

  if (parts.length !== 2) {
    return res.status(401).send({ error: "Erro no formato do token." });
  }

  const [scheme, token] = parts;

  // A API aceita tokens apenas no formato Authorization: Bearer <token>.
  if (!/^Bearer$/i.test(scheme)) {
    return res.status(401).send({ error: "Token mal formatado." });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).send({ error: "Token inválido ou expirado." });
    }

    // O userId extraido do JWT fica disponivel para os controllers em req.user.
    req.user = { userId: decoded.userId };

    return next();
  });
};