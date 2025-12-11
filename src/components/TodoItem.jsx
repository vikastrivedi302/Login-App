import React from "react";

export default function TodoItem({ todo, onDelete, onEdit }) {
  return (
    <li className="flex justify-between items-center bg-gray-100 p-2 rounded">
      <span>{todo.text}</span>

      <div className="flex gap-3">
        <button
          onClick={onEdit}
          className="text-blue-600 hover:text-blue-800"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
