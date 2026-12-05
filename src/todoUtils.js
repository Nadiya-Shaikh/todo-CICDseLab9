export function addTodo(todos, title) {
  if (!title.trim()) return todos;

  return [
    ...todos,
    {
      id: Date.now(),
      title: title.trim(),
      completed: false,
    },
  ];
}

export function toggleTodo(todos, id) {
  return todos.map((todo) =>
    todo.id === id
      ? { ...todo, completed: !todo.completed }
      : todo
  );
}

export function deleteTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}