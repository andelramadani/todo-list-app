const express = require("express");
const todoController = require("../controllers/todoController");

const router = express.Router();

// Routes untuk Todo
router.get("/", todoController.getAll);           // GET semua todo
router.get("/stats", todoController.getStats);    // GET statistik
router.get("/:id", todoController.getById);       // GET satu todo
router.post("/", todoController.create);          // POST buat baru
router.put("/:id", todoController.update);        // PUT update
router.patch("/:id/toggle", todoController.toggle); // PATCH toggle status
router.delete("/:id", todoController.delete);     // DELETE hapus

module.exports = router;
