// src/components/TaskCard.jsx
import React from "react";

export default function TaskCard({ task, onEdit, onDelete }) {
  const color = task.priority === "High" ? "bg-red-500" : task.priority === "Low" ? "bg-green-500" : "bg-yellow-500";
  return (
    <div className="bg-white dark:bg-gray-700 p-3 rounded shadow mb-2">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-medium">{task.title}</div>
          <div className="text-xs text-gray-500">Status: {task.status || "open"}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`text-xs text-white px-2 py-0.5 rounded ${color}`}>{task.priority}</span>
          <div className="flex gap-1">
            <button onClick={onEdit} className="text-sm px-2 py-1 border rounded">Edit</button>
            <button onClick={onDelete} className="text-sm px-2 py-1 bg-red-500 text-white rounded">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
