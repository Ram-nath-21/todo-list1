import React, {useState, useEffect } from "react";

import axios from "axios";

const Todo = () => {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

// fetching todos from the backend 
useEffect(() => {
    axios.get("http://localhost:3001/todos").then((res)=> setTodos(res.data)).catch((err)=> console.error("Error fetching todos:", err));
}, []);

//handle form submission
const handleSubmit = async (e) => {
    e.preventDefault();
    if (task.trim()==="") return;

    try {
        const response = await axios.post("http://localhost:3001/todos", { text: task});
        setTodos([...todos, response.data]);
        setTask("");
    } catch (error) {
        console.error("Error adding todo:", error);
    }
};

const toggleComplete = async (id) => {
    const todo = todos.find((t) => t._id === id);
    if (!todo) return;

    try {
        const response = await axios.patch(`http://localhost:3001/todos/${id}`, {
            completed: !todo.completed,
        });

        setTodos(todos.map((t) => (t._id === id ? response.data : t)));
    } catch (error) {
        console.error("Error updating todo:", error);
    }

};


const deleteTodo = async (id) => {
    try {
        await axios.delete(`http://localhost:3001/todos/${id}`);
        setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
};

return (
    <div className="max-w-md w-full mx-auto mt-10 bg-[#E8E9F3] rounded-2xl shadow-lg p-6">
      <h2 className="text-3xl font-bold text-center text-[#272635] mb-4">To-Do List App</h2>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter a task..."
          className="flex-1 w-full rounded-lg px-4 py-2 bg-[#FDCA40] text-[#272635] placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-[#272635]"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          type="submit"
          className="bg-[#68A357] text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all duration-300"
        >
          Add
        </button>
      </form>

      <ul className="max-h-64 overflow-y-auto space-y-2">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="bg-[#272635] text-white px-4 py-2 rounded-md flex justify-between items-center hover:bg-[#3a3b4f] transition-all"
          >
            <span
              onClick={() => toggleComplete(todo._id)}
              className={`cursor-pointer flex-1 ${todo.completed ? "line-through opacity-60" : ""}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo._id)}
              className="bg-[#E05263] hover:bg-red-700 text-white w-20 h-8 rounded-full flex items-center justify-center text-lg font-bold ml-4 transition-all"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;


