// src/components/BoardCard.jsx
import React from "react";

export default function BoardCard({ board, onOpen, onDelete, onRename }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow hover:shadow-md transition cursor-pointer">
      <h3 className="font-semibold text-lg" onClick={() => onOpen(board.id)}>{board.title}</h3>
      <div className="mt-3 flex items-center gap-2">
        <button onClick={() => onOpen(board.id)} className="text-sm bg-blue-600 text-white px-3 py-1 rounded">Open</button>
        <button onClick={() => {
          const t = prompt("Rename board", board.title);
          if (t) onRename(board.id, t);
        }} className="text-sm px-3 py-1 border rounded">Rename</button>
        <button onClick={() => onDelete(board.id)} className="text-sm px-3 py-1 bg-red-500 text-white rounded">Delete</button>
      </div>
    </div>
  );
}
