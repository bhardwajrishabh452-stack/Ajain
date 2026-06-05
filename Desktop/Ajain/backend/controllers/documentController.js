const Document = require("../models/Document");

// Get all documents
exports.getDocuments = async (req, res, next) => {
  try {
    const docs = await Document.find().sort({ updatedAt: -1 });
    res.json(docs);
  } catch (err) {
    next(err);
  }
};

// Create new document
exports.createDocument = async (req, res, next) => {
  try {
    const doc = new Document(req.body);
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
};

// Get single document
exports.getDocumentById = async (req, res, next) => {
  try {
    const doc = await Document.findById(req.params.id);
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

// Update document
exports.updateDocument = async (req, res, next) => {
  try {
    const doc = await Document.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(doc);
  } catch (err) {
    next(err);
  }
};