import React, { useState } from "react";
import TodoItem from "./TodoItem";
import {
  useTodos,
  useAddTodo,
  useDeleteTodo,
  useUpdateTodo,
} from "../query/todoQuery";

export default function TodoList({ user }) {
  const { data: todos = [], isLoading } = useTodos(user.id);
  const addTodo = useAddTodo();
  const deleteTodo = useDeleteTodo();
  const updateTodo = useUpdateTodo();

  const [newText, setNewText] = useState("");
  const [editTodoId, setEditTodoId] = useState(null);
  const [editText, setEditText] = useState("");

  if (isLoading) return <p>Loading...</p>;

  const handleAdd = () => {
    if (!newText.trim()) return;
    addTodo.mutate({ text: newText, userId: user.id });
    setNewText("");
  };

  const handleDelete = (id, userId) => {
    deleteTodo.mutate({ id: Number(id), userId });
  };

  const handleEdit = (todo) => {
    setEditTodoId(todo.id);
    setEditText(todo.text);
  };

  const handleUpdate = () => {
    if (!editText.trim()) return;
    updateTodo.mutate({
      id: editTodoId,
      updatedTodo: { text: editText, userId: user.id },
    });
    setEditTodoId(null);
    setEditText("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-center">My Todos</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="New Todo"
        />
        <button onClick={handleAdd} className="bg-blue-600 text-white p-2 rounded">
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {todos.map((todo) =>
          editTodoId === todo.id ? (
            <li key={todo.id} className="flex gap-2">
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="border p-2 flex-1 rounded"
              />
              <button
                onClick={handleUpdate}
                className="bg-green-600 text-white p-2 rounded"
              >
                Save
              </button>
            </li>
          ) : (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={() => handleDelete(todo.id, todo.userId)}
              onEdit={() => handleEdit(todo)}
              onToggle={() => {}}
            />
          )
        )}
      </ul>
    </div>
  );
}
