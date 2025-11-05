import React, { useState } from "react";
import { useBoards } from "../context/BoardsContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { data, addBoard, deleteBoard } = useBoards();
  const [boardTitle, setBoardTitle] = useState("");
  const navigate = useNavigate();

  const handleCreateBoard = () => {
    if (!boardTitle.trim()) return;
    addBoard(boardTitle);
    setBoardTitle("");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 px-4 py-8 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl sm:text-3xl font-semibold mb-6 text-center sm:text-left">
          Your Boards
        </h1>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            className="border border-gray-300 dark:border-gray-700 px-4 py-2.5 rounded-lg w-full dark:bg-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter new board title..."
            value={boardTitle}
            onChange={(e) => setBoardTitle(e.target.value)}
          />
          <button
            onClick={handleCreateBoard}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 active:scale-95 transition-transform w-full sm:w-auto"
          >
            Create
          </button>
        </div>

        {/* Boards Grid */}
        {data.boards.length === 0 ? (
          <p className="text-center text-gray-500">No boards yet. Create one!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.boards.map((board) => (
              <div
                key={board.id}
                onClick={() => navigate(`/board/${board.id}`)}
                className="cursor-pointer border border-gray-300 dark:border-gray-700 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all bg-white dark:bg-gray-800 hover:-translate-y-1 active:scale-[0.98]"
              >
                <h2 className="text-lg sm:text-xl font-medium mb-2 truncate">
                  {board.title}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {board.lists.length} lists · {Object.keys(board.tasks).length} tasks
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteBoard(board.id);
                  }}
                  className="mt-3 text-sm text-red-500 hover:text-red-600 underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
