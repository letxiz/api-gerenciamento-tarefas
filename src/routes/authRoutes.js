const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Cadastrar usuário
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Leticia
 *               username:
 *                 type: string
 *                 example: leticia123
 *               email:
 *                 type: string
 *                 example: leticia@email.com
 *               password:
 *                 type: string
 *                 example: 123456
 *             required:
 *               - name
 *               - username
 *               - email
 *               - password
 *     responses:
 *       201:
 *         description: Usuário criado
 */
router.post("/register", authController.register);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login do usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *     responses:
 *       200:
 *         description: Retorna o token JWT
 */
router.post("/login", authController.login);

module.exports = router;