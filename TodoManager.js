const Todo = require("./Todo");
const PriorityTodo = require("./PriorityTodo");

/**
 * Class TodoManager
 * Mengelola kumpulan Todo menggunakan Array (struktur data)
 * + Encapsulation (data list disembunyikan)
 */
class TodoManager {
  constructor() {
    // Struktur data: Array untuk menyimpan daftar todo
    this._todos = [];
    this._nextId = 1;
  }

  // Generate ID unik
  _generateId() {
    return this._nextId++;
  }

  /**
   * Menambah todo baru
   * @param {string} title
   * @param {string} description
   * @param {string|null} priority - jika diisi, buat PriorityTodo
   */
  addTodo(title, description = "", priority = null) {
    if (!title || typeof title !== "string" || title.trim() === "") {
      throw new Error("Judul todo wajib diisi");
    }

    const id = this._generateId();
    let todo;

    // Polymorphism: pilih class berdasarkan ada/tidaknya priority
    if (priority) {
      todo = new PriorityTodo(id, title.trim(), description, false, priority);
    } else {
      todo = new Todo(id, title.trim(), description, false);
    }

    this._todos.push(todo);
    return todo;
  }

  // Ambil semua todo
  getAllTodos() {
    return this._todos.map((todo) => todo.toJSON());
  }

  // Ambil satu todo berdasarkan ID
  getTodoById(id) {
    const todo = this._todos.find((t) => t.id === Number(id));
    if (!todo) {
      throw new Error(`Todo dengan ID ${id} tidak ditemukan`);
    }
    return todo;
  }

  // Update todo
  updateTodo(id, data) {
    const todo = this.getTodoById(id);
    todo.update(data);

    // Jika ada priority di data dan todo adalah PriorityTodo
    if (data.priority !== undefined && todo instanceof PriorityTodo) {
      todo.priority = data.priority;
    }

    return todo;
  }

  // Toggle completed
  toggleTodo(id) {
    const todo = this.getTodoById(id);
    todo.toggleComplete();
    return todo;
  }

  // Hapus todo
  deleteTodo(id) {
    const index = this._todos.findIndex((t) => t.id === Number(id));
    if (index === -1) {
      throw new Error(`Todo dengan ID ${id} tidak ditemukan`);
    }
    const deleted = this._todos.splice(index, 1)[0];
    return deleted;
  }

  // Hitung statistik (contoh penggunaan loop & operator)
  getStats() {
    let total = 0;
    let completed = 0;
    let highPriority = 0;

    // Perulangan for...of
    for (const todo of this._todos) {
      total++;
      if (todo.completed) {
        completed++;
      }
      // Cek apakah instance PriorityTodo dan high priority
      if (todo instanceof PriorityTodo && todo.isHighPriority()) {
        highPriority++;
      }
    }

    return {
      total,
      completed,
      pending: total - completed,
      highPriority,
    };
  }
}

module.exports = TodoManager;
