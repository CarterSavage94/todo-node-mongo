import express from 'express';
import Todo from '../models/Todo.js';

const router = express.Router();

// GET /api/todos
router.get('/', async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
});

// POST /api/todos
router.post('/', async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });
  const todo = new Todo({ title });
  await todo.save();
  res.status(201).json(todo);
});

// PUT /api/todos/:id
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  const todo = await Todo.findByIdAndUpdate(id, updates, { new: true });
  if (!todo) return res.status(404).json({ error: 'not found' });
  res.json(todo);
});

// DELETE /api/todos/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findByIdAndDelete(id);
  if (!todo) return res.status(404).json({ error: 'not found' });
  res.json({ success: true });
});

export default router;
