/**
 * Class Todo - Menerapkan Encapsulation
 * Data disembunyikan dan diakses melalui method
 */
class Todo {
  constructor(id, title, description = "", completed = false) {
    // Encapsulation: properti "private" (konvensi dengan _)
    this._id = id;
    this._title = title;
    this._description = description;
    this._completed = completed;
    this._createdAt = new Date().toISOString();
  }

  // Getter
  get id() {
    return this._id;
  }

  get title() {
    return this._title;
  }

  get description() {
    return this._description;
  }

  get completed() {
    return this._completed;
  }

  get createdAt() {
    return this._createdAt;
  }

  // Setter dengan validasi sederhana
  set title(newTitle) {
    if (typeof newTitle !== "string" || newTitle.trim() === "") {
      throw new Error("Judul todo tidak boleh kosong");
    }
    this._title = newTitle.trim();
  }

  set description(newDesc) {
    this._description = newDesc ? String(newDesc).trim() : "";
  }

  set completed(status) {
    this._completed = Boolean(status);
  }

  // Method untuk toggle status
  toggleComplete() {
    this._completed = !this._completed;
    return this._completed;
  }

  // Method untuk mengubah data
  update(data) {
    if (data.title !== undefined) this.title = data.title;
    if (data.description !== undefined) this.description = data.description;
    if (data.completed !== undefined) this.completed = data.completed;
  }

  // Convert ke object biasa (untuk JSON response)
  toJSON() {
    return {
      id: this._id,
      title: this._title,
      description: this._description,
      completed: this._completed,
      createdAt: this._createdAt,
    };
  }
}

module.exports = Todo;
