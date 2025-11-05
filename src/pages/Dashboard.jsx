// src/pages/Dashboard.jsx
import React, { useState } from "react";
import { useBoards } from "../context/BoardsContext";
import BoardCard from "../components/BoardCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { data, createBoard, deleteBoard, renameBoard } = useBoards();
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleCreate = () => {
    if (!title.trim()) return;
    const id = createBoard(title.trim());
    setTitle("");
    navigate(`/board/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold text-center sm:text-left">
            Your Boards
          </h1>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="New board name"
              className="px-3 py-2 border rounded w-full sm:w-64 dark:bg-gray-800 dark:border-gray-700"
            />
            <button
              onClick={handleCreate}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Create
            </button>
          </div>
        </div>

        {/* Boards Grid */}
        {data.boards.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {data.boards.map((board) => (
              <BoardCard
                key={board.id}
                board={board}
                onOpen={(id) => navigate(`/board/${id}`)}
                onDelete={deleteBoard}
                onRename={renameBoard}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No boards yet. Create your first one!
          </p>
        )}
      </div>
    </div>
  );
}
