import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import todosRouter from './routes/todos.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/todos', todosRouter);

// serve index.html for any other route (simple SPA behavior)
app.get('*', (req, res) => {
  res.sendFile(path.resolve('public/index.html'));
});

async function start() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo_app';
    await mongoose.connect(uri, { });
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
  }
}

start();
