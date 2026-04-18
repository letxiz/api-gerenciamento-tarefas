const express = require("express");
require("dotenv").config(); // Carrega as variáveis de ambiente do arquivo .env

const authRoutes = require("./src/routes/authRoutes");
const tasksRoutes = require("./src/routes/tasksRoutes");

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = process.env.PORT || 3000;

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Tarefas",
      version: "1.0.0",
      description: "Documentação da API de gerenciamento de tarefas",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./src/routes/*.js"], // onde estão suas rotas
};
const specs = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));




// Middleware para parsear o corpo das requisições em JSON
app.use(express.json());

// Rota de "saúde" da API
app.get("/", (req, res) => {
  res.send("API de Tarefas com Autenticação JWT está no ar!");
});

// Carrega as rotas de autenticação sob o prefixo /auth
app.use("/auth", authRoutes);

// Carrega as rotas de tarefas sob o prefixo /tasks
app.use("/tasks", tasksRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app; // Exporta o app para ser usado nos testes