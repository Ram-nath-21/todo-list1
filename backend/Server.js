const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const { text } = require('body-parser');
const Todo = require('./models/FormData');

dotenv.config();

const app = express();


app.use(express.json());
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
}));

mongoose
  .connect(
    process.env.MONGO_URI ||
      "mongodb+srv://ramnathkisku:ramnath@cluster0.5mdbsp9.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));


//
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err){
    res.status(500).json({ message: err.message });
  }
});

app.post('/todos', async (req, res) => {
  const {text} = req.body;
  if (!text || text.trim() === '') {
    return res.status(400).json({ message: 'Todo text is required' });
  }
  const todo = new Todo({ text });
  try {
    const newTodo = await todo.save();
    res.status(201).json(newTodo); 
  } catch (err) {
    res.status(500).json({ message: err.message });
  }   
});

app.patch('/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo item not found' });
    }

  if (req.body.text !== undefined) {
    todo.text = req.body.text;
  }
  if (req.body.completed !== undefined) {
    todo.completed = req.body.completed;
  }

  const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 
app.delete('/todos/:id', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid ID format' });
  }

  try {
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo item not found' });
    }
    res.json({ message: 'Todo item deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(3001, () => {
  console.log("Server listening on http://127.0.0.1:3001/");
});