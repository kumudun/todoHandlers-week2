 // todoHandlers.js

// Snippet 1: Import todosLib.js
const ToDo = require("./todosLib");

// Snippet 2: Get All Todos
const getAllTodos = (req, res) => {
  const todos = ToDo.getAll();
  res.json(todos);
};

// Snippet 3: Create a New Todo
const createTodo = (req, res) => {
  const { task, completed, dueDate } = req.body;

  const newTodo = ToDo.addOne(task, completed, dueDate);

  if (newTodo) {
    res.status(201).json(newTodo);
  } else {
    res.status(400).json({ message: "Failed to create to-do. Check input fields." });
  }
};

// Snippet 4: Get a Todo by ID
const getTodoById = (req, res) => {
  const todoId = req.params.todoId;
  const todo = ToDo.findById(todoId);

  if (todo) {
    res.json(todo);
  } else {
    res.status(404).json({ message: "To-do not found" });
  }
};

// Snippet 5: Update a Todo by ID
const updateTodo = (req, res) => {
  const todoId = req.params.todoId;
  const { task, completed, dueDate } = req.body;

  const updatedTodo = ToDo.updateOneById(todoId, { task, completed, dueDate });

  if (updatedTodo) {
    res.json(updatedTodo);
  } else {
    res.status(404).json({ message: "To-do not found" });
  }
};

// Snippet 6: Delete a Todo by ID
const deleteTodo = (req, res) => {
  const todoId = req.params.todoId;
  const isDeleted = ToDo.deleteOneById(todoId);

  if (isDeleted) {
    res.json({ message: "To-do deleted successfully" });
  } else {
    res.status(404).json({ message: "To-do not found" });
  }
};

// Snippet 7: Export the Handlers
module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
