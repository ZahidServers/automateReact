// src/routes/notes.js
const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const auth = require('../middleware/auth');

// Create note
router.post('/', auth, async (req, res) => {
  try {
    const note = await Note.create({ ...req.body, user: req.user._id });
    res.json(note);
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

// Get list (with search)
router.get('/', auth, async (req, res) => {
  try {
    const q = req.query.q || '';
    const filter = { user: req.user._id };
    if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { body: new RegExp(q, 'i') }];
    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
    res.json(note);
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ message: 'Error' }); }
});

module.exports = router;
