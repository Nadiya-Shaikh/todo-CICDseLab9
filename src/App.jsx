import { useState } from "react";
import {
  addTodo,
  toggleTodo,
  deleteTodo,
} from "./todoUtils";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  function handleAdd() {
    setTodos((prev) => addTodo(prev, task));
    setTask("");
  }

  return (
    <div className="container">
      <h1>My Todo App</h1>
      <p>Manage your daily tasks</p>

      <div className="input-box">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
          placeholder="Enter your task..."
        />

        <button onClick={handleAdd}>Add Task</button>
      </div>

      <h2>My Tasks ({todos.length})</h2>

      {todos.length === 0 && (
        <p>No tasks yet. Add your first task!</p>
      )}

      {todos.map((todo) => (
        <div className="todo-item" key={todo.id}>
          <span
            className={todo.completed ? "completed" : ""}
            onClick={() =>
              setTodos((prev) =>
                toggleTodo(prev, todo.id)
              )
            }
          >
            {todo.completed ? "✓ " : "○ "}
            {todo.title}
          </span>

          <button
            className="delete"
            onClick={() =>
              setTodos((prev) =>
                deleteTodo(prev, todo.id)
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;