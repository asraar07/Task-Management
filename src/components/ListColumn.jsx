import React from "react";
import TaskCard from "./TaskCard";

export default function ListColumn({ list, tasks, onAddTask, onDeleteTask }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 w-72 flex-shrink-0 shadow">
      <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">
        {list.title}
      </h2>

      <div className="space-y-3">
        {list.taskIds.map((taskId) => {
          const task = tasks[taskId];
          return (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => onDeleteTask(list.id, task.id)}
            />
          );
        })}
      </div>

      <button
        onClick={() => onAddTask(list.id)}
        className="mt-4 w-full text-sm bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg"
      >
        + Add Task
      </button>
    </div>
  );
}
