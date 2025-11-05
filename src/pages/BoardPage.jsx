// src/pages/BoardPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useBoards } from "../context/BoardsContext";
import TaskCard from "../components/TaskCard";

export default function BoardPage() {
  const { boardId } = useParams();
  const navigate = useNavigate();
  const {
    data,
    addList,
    deleteList,
    renameList,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderLists,
    updateFilters
  } = useBoards();

  const board = data.boards.find(b => b.id === boardId);
  const [newListTitle, setNewListTitle] = useState("");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [selectedList, setSelectedList] = useState("");
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("All");

  useEffect(() => {
    setSelectedList(board?.lists?.[0]?.id || "");
  }, [board]);

  if (!board) {
    return (
      <div className="p-6">
        <div className="text-red-500">Board not found.</div>
        <button onClick={() => navigate("/")} className="mt-3 px-3 py-2 bg-blue-600 text-white rounded">Back</button>
      </div>
    );
  }

  const handleAddList = () => {
    if (!newListTitle.trim()) return;
    addList(board.id, newListTitle.trim());
    setNewListTitle("");
  };

  const handleAddTask = () => {
    if (!newTaskTitle.trim() || !selectedList) return;
    addTask(board.id, selectedList, { title: newTaskTitle.trim(), priority: "Medium" });
    setNewTaskTitle("");
  };

  const onDragEnd = (result) => {
    const { source, destination, draggableId, type } = result;
    if (!destination) return;

    // Reorder lists
    if (type === "list") {
      const newListOrder = Array.from(board.listOrder);
      newListOrder.splice(source.index, 1);
      newListOrder.splice(destination.index, 0, draggableId);
      reorderLists(board.id, newListOrder);
      return;
    }

    // Tasks
    if (source.droppableId === destination.droppableId) {
      // reorder in same list
      moveTask(board.id, source.droppableId, destination.droppableId, source.index, destination.index, draggableId);
    } else {
      // move between lists
      moveTask(board.id, source.droppableId, destination.droppableId, source.index, destination.index, draggableId);
    }
  };

  // filter function for tasks
  const matchTask = (task) => {
    const q = query.trim().toLowerCase();
    if (priority !== "All" && task.priority !== priority) return false;
    if (!q) return true;
    return task.title.toLowerCase().includes(q);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">{board.title}</h1>
        <div className="flex items-center gap-2">
          <input placeholder="Search tasks..." value={query} onChange={(e)=>setQuery(e.target.value)} className="px-3 py-2 border rounded" />
          <select value={priority} onChange={(e)=>setPriority(e.target.value)} className="px-2 py-2 border rounded">
            <option value="All">All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 items-center mb-4">
        <input placeholder="New list title" value={newListTitle} onChange={(e)=>setNewListTitle(e.target.value)} className="px-3 py-2 border rounded" />
        <button onClick={handleAddList} className="px-3 py-2 bg-green-600 text-white rounded">Add List</button>

        <select value={selectedList} onChange={(e)=>setSelectedList(e.target.value)} className="px-3 py-2 border rounded">
          <option value="">Select list</option>
          {board.lists.map(l => <option key={l.id} value={l.id}>{l.title}</option>)}
        </select>
        <input placeholder="New task title" value={newTaskTitle} onChange={(e)=>setNewTaskTitle(e.target.value)} className="px-3 py-2 border rounded" />
        <button onClick={handleAddTask} className="px-3 py-2 bg-blue-600 text-white rounded">Add Task</button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="board-lists" direction="horizontal" type="list">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps} className="flex gap-4 overflow-x-auto pb-4">
              {board.listOrder.map((listId, index) => {
                const list = board.lists.find(l => l.id === listId);
                return (
                  <Draggable key={list.id} draggableId={list.id} index={index}>
                    {(prov) => (
                      <div ref={prov.innerRef} {...prov.draggableProps} className="min-w-[280px] bg-gray-50 dark:bg-gray-800 rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold" {...prov.dragHandleProps}>{list.title}</h3>
                          <div className="flex gap-1">
                            <button onClick={() => {
                              const t = prompt("Rename list", list.title);
                              if (t) renameList(board.id, list.id, t);
                            }} className="text-sm px-2 py-1 border rounded">Rename</button>
                            <button onClick={() => { if (confirm("Delete list?")) deleteList(board.id, list.id); }} className="text-sm px-2 py-1 bg-red-500 text-white rounded">Del</button>
                          </div>
                        </div>

                        <Droppable droppableId={list.id} type="task">
                          {(provided) => (
                            <div ref={provided.innerRef} {...provided.droppableProps} className="min-h-[50px]">
                              {list.taskIds.map((taskId, idx) => {
                                const task = board.tasks[taskId];
                                if (!task) return null;
                                if (!matchTask(task)) return null;
                                return (
                                  <Draggable key={task.id} draggableId={task.id} index={idx}>
                                    {(p) => (
                                      <div ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps}>
                                        <TaskCard task={task}
                                          onEdit={()=>{
                                            const newTitle = prompt("Edit task title", task.title);
                                            if (newTitle) updateTask(board.id, task.id, { title: newTitle });
                                            const newPriority = prompt("Set priority (High/Medium/Low)", task.priority) || task.priority;
                                            updateTask(board.id, task.id, { priority: newPriority });
                                          }}
                                          onDelete={()=>{ if (confirm("Delete task?")) deleteTask(board.id, list.id, task.id); }}
                                        />
                                      </div>
                                    )}
                                  </Draggable>
                                );
                              })}
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      </div>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
