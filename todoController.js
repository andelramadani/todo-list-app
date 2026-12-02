const TodoManager = require("../models/TodoManager");

// Instance tunggal (in-memory storage)
const todoManager = new TodoManager();

// Seed data awal biar tidak kosong
todoManager.addTodo("Belajar OOP", "Memahami Encapsulation dan Inheritance", "high");
todoManager.addTodo("Buat REST API", "Menggunakan Express.js");
todoManager.addTodo("Setup Docker", "Bikin Dockerfile dan jalankan container", "medium");

/**
 * Controller untuk handle request/response
 * Semua dibungkus try-catch untuk Error Handling
 */
const todoController = {
  // GET /api/todos
  getAll: (req, res) => {
    try {
      const todos = todoManager.getAllTodos();
      const stats = todoManager.getStats();

      res.status(200).json({
        success: true,
        message: "Berhasil mengambil daftar todo",
        data: todos,
        stats: stats,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Terjadi kesalahan server",
        error: error.message,
      });
    }
  },

  // GET /api/todos/:id
  getById: (req, res) => {
    try {
      const todo = todoManager.getTodoById(req.params.id);
      res.status(200).json({
        success: true,
        data: todo.toJSON(),
      });
    } catch (error) {
      // 404 Not Found
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  },

  // POST /api/todos
  create: (req, res) => {
    try {
      const { title, description, priority } = req.body;

      // Validasi input
      if (!title || title.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Judul todo wajib diisi (tidak boleh kosong)",
        });
      }

      const newTodo = todoManager.addTodo(title, description, priority);

      res.status(201).json({
        success: true,
        message: "Todo berhasil ditambahkan",
        data: newTodo.toJSON(),
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  },

  // PUT /api/todos/:id
  update: (req, res) => {
    try {
      const { title, description, completed, priority } = req.body;

      // Minimal harus ada salah satu field
      if (
        title === undefined &&
        description === undefined &&
        completed === undefined &&
        priority === undefined
      ) {
        return res.status(400).json({
          success: false,
          message: "Minimal satu field harus diisi untuk update",
        });
      }

      const updated = todoManager.updateTodo(req.params.id, {
        title,
        description,
        completed,
        priority,
      });

      res.status(200).json({
        success: true,
        message: "Todo berhasil diupdate",
        data: updated.toJSON(),
      });
    } catch (error) {
      const statusCode = error.message.includes("tidak ditemukan") ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        message: error.message,
      });
    }
  },

  // PATCH /api/todos/:id/toggle
  toggle: (req, res) => {
    try {
      const todo = todoManager.toggleTodo(req.params.id);
      res.status(200).json({
        success: true,
        message: `Todo berhasil diubah menjadi ${todo.completed ? "selesai" : "belum selesai"}`,
        data: todo.toJSON(),
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  },

  // DELETE /api/todos/:id
  delete: (req, res) => {
    try {
      const deleted = todoManager.deleteTodo(req.params.id);
      res.status(200).json({
        success: true,
        message: "Todo berhasil dihapus",
        data: deleted.toJSON(),
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  },

  // GET /api/stats
  getStats: (req, res) => {
    try {
      const stats = todoManager.getStats();
      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },
};

module.exports = todoController;
