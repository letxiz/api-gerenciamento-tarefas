const db = require("../db");

exports.getAllTasks = async (req, res) => {
  // O userId vem do authMiddleware apos a validacao do JWT.
  const userId = req.user.userId;

  try {
    const { rows } = await db.query(
      "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
      [userId],
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Erro ao buscar tarefas." });
  }
};

exports.getTaskById = async (req, res) => {
  const userId = req.user.userId;
  const taskId = parseInt(req.params.id);

  try {
    // Toda consulta filtra por user_id para impedir acesso a tarefas de outros usuarios.
    const { rows } = await db.query(
      "SELECT * FROM tasks WHERE id = $1 AND user_id = $2",
      [taskId, userId],
    );
    const task = rows[0];

    if (!task) {
      return res
        .status(404)
        .send({
          error: "Tarefa não encontrada ou não pertence a este usuário.",
        });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Erro ao buscar a tarefa." });
  }
};

exports.createTask = async (req, res) => {
  const userId = req.user.userId;
  const { title, description } = req.body;

  // O titulo e obrigatorio para manter a consistencia minima da tarefa.
  if (!title) {
    return res.status(400).send({ error: "O título da tarefa é obrigatório." });
  }

  try {
    const { rows } = await db.query(
      "INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *",
      [userId, title, description],
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Erro ao criar a tarefa." });
  }
};

exports.updateTask = async (req, res) => {
  const userId = req.user.userId;
  const taskId = parseInt(req.params.id);
  const { title, description, completed } = req.body;

  // A atualizacao exige titulo e continua restrita ao dono da tarefa no WHERE.
  if (!title) {
    return res.status(400).send({ error: "O título não pode ser vazio." });
  }

  try {
    const { rows } = await db.query(
      "UPDATE tasks SET title = $1, description = $2, completed = $3 WHERE id = $4 AND user_id = $5 RETURNING *",
      [title, description, completed, taskId, userId],
    );
    const updatedTask = rows[0];

    if (!updatedTask) {
      return res
        .status(404)
        .send({
          error: "Tarefa não encontrada ou não pertence a este usuário.",
        });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Erro ao atualizar a tarefa." });
  }
};

exports.deleteTask = async (req, res) => {
  const userId = req.user.userId;
  const taskId = parseInt(req.params.id);

  try {
    // A exclusao so acontece se a tarefa pertencer ao usuario autenticado.
    const result = await db.query(
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2",
      [taskId, userId],
    );

    if (result.rowCount === 0) {
      return res
        .status(404)
        .send({
          error: "Tarefa não encontrada ou não pertence a este usuário.",
        });
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Erro ao deletar a tarefa." });
  }
};