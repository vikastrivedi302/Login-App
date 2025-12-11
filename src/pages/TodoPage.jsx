import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getTodos, addTodo, deleteTodo, updateTodo } from "../api/api";

export default function TodoPage() {
  const { user } = useSelector((state) => state.auth);

  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const loadTodos = async () => {
    if (!user || !user.id) return; 
    const data = await getTodos(user.id);
    setList(data);
  };

  useEffect(() => {
    if (!user || !user.id) return;

    const fetchTodos = async () => {
      await loadTodos();
    };

    fetchTodos(); 
  }, [user?.id]); 

  const handleAdd = async () => {
    if (!task.trim()) return;
    await addTodo(task, user.id);
    setTask("");
    loadTodos();
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    loadTodos();
  };

  const handleEdit = async (id, oldTask) => {
    const newTask = prompt("Edit your task", oldTask);
    if (!newTask) return;

    await updateTodo(id, newTask, user.id);
    loadTodos();
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Your Todos</h2>

      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 border p-2"
          placeholder="New task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white px-4 rounded"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {list.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <span>{t.task}</span>

            <div className="flex gap-2">
              <button
                className="bg-yellow-500 text-white px-2 rounded"
                onClick={() => handleEdit(t.id, t.task)}
              >
                Edit
              </button>

              <button
                className="bg-red-500 text-white px-2 rounded"
                onClick={() => handleDelete(t.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
