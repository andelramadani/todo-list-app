const Todo = require("./Todo");

/**
 * Class PriorityTodo - Menerapkan Inheritance (mewarisi dari Todo)
 * + Polymorphism (method toJSON di-override)
 */
class PriorityTodo extends Todo {
  constructor(id, title, description = "", completed = false, priority = "medium") {
    // Memanggil constructor parent (Todo)
    super(id, title, description, completed);

    // Properti tambahan khusus PriorityTodo
    this._priority = this._validatePriority(priority);
  }

  get priority() {
    return this._priority;
  }

  set priority(value) {
    this._priority = this._validatePriority(value);
  }

  // Validasi prioritas
  _validatePriority(value) {
    const allowed = ["low", "medium", "high"];
    const normalized = String(value).toLowerCase();
    if (!allowed.includes(normalized)) {
      return "medium"; // default
    }
    return normalized;
  }

  // Override method toJSON (Polymorphism)
  toJSON() {
    const base = super.toJSON();
    return {
      ...base,
      priority: this._priority,
      type: "priority", // penanda bahwa ini PriorityTodo
    };
  }

  // Method khusus
  isHighPriority() {
    return this._priority === "high";
  }
}

module.exports = PriorityTodo;
