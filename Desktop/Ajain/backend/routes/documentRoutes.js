const express = require("express");
const router = express.Router();
const {
  getDocuments,
  createDocument,
  getDocumentById,
  updateDocument,
} = require("../controllers/documentController");

// Routes
router.get("/", getDocuments);
router.post("/", createDocument);
router.get("/:id", getDocumentById);
router.put("/:id", updateDocument);

module.exports = router;