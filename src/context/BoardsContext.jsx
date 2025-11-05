// src/context/BoardsContext.jsx
import React, { createContext, useContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { v4 as uuid } from "uuid";
import { useAuth } from "./AuthContext";

const BoardsContext = createContext();
export const useBoards = () => useContext(BoardsContext);

export function BoardsProvider({ children }) {
  const { currentUser } = useAuth();
  const storageKey = currentUser ? `taskAppData_${currentUser.uid}` : "taskAppData_public";

  const [data, setData] = useLocalStorage(storageKey, {
    boards: [
      {
        id: "board-1",
        title: "Product Roadmap",
        lists: [
          { id: "list-1", title: "To Do", taskIds: [] },
          { id: "list-2", title: "In Progress", taskIds: [] },
          { id: "list-3", title: "Done", taskIds: [] },
        ],
        tasks: {},
        listOrder: ["list-1", "list-2", "list-3"],
      },
    ],
    darkMode: false,
    filters: { query: "", priority: "All" },
  });

  // toggle dark mode
  const toggleDarkMode = () => setData(prev => ({ ...prev, darkMode: !prev.darkMode }));

  // update filters (search / priority)
  const updateFilters = (filters) => setData(prev => ({ ...prev, filters: { ...prev.filters, ...filters } }));

  // BOARD CRUD
  const createBoard = (title) => {
    const newBoard = {
      id: `board-${uuid()}`,
      title,
      lists: [],
      tasks: {},
      listOrder: [],
    };
    setData(prev => ({ ...prev, boards: [...prev.boards, newBoard] }));
    return newBoard.id;
  };

  const renameBoard = (boardId, title) => {
    setData(prev => ({ ...prev, boards: prev.boards.map(b => b.id === boardId ? { ...b, title } : b) }));
  };

  const deleteBoard = (boardId) => {
    setData(prev => ({ ...prev, boards: prev.boards.filter(b => b.id !== boardId) }));
  };

  // LIST CRUD
  const addList = (boardId, title = "New List") => {
    const listId = `list-${uuid()}`;
    setData(prev => {
      const boards = prev.boards.map(b => {
        if (b.id !== boardId) return b;
        const newList = { id: listId, title, taskIds: [] };
        return { ...b, lists: [...b.lists, newList], listOrder: [...b.listOrder, listId] };
      });
      return { ...prev, boards };
    });
    return listId;
  };

  const renameList = (boardId, listId, title) => {
    setData(prev => ({ ...prev, boards: prev.boards.map(b => b.id === boardId ? { ...b, lists: b.lists.map(l => l.id === listId ? { ...l, title } : l) } : b) }));
  };

  const deleteList = (boardId, listId) => {
    setData(prev => {
      const boards = prev.boards.map(b => {
        if (b.id !== boardId) return b;
        const updatedLists = b.lists.filter(l => l.id !== listId);
        const updatedListOrder = b.listOrder.filter(id => id !== listId);
        // remove tasks that belonged only to that list
        const remainingTaskIds = new Set(updatedLists.flatMap(l => l.taskIds));
        const updatedTasks = Object.fromEntries(Object.entries(b.tasks).filter(([id]) => remainingTaskIds.has(id)));
        return { ...b, lists: updatedLists, listOrder: updatedListOrder, tasks: updatedTasks };
      });
      return { ...prev, boards };
    });
  };

  // TASK CRUD
  const addTask = (boardId, listId, { title, priority = "Medium" }) => {
    const id = `task-${uuid()}`;
    setData(prev => {
      const boards = prev.boards.map(b => {
        if (b.id !== boardId) return b;
        const newTasks = { ...b.tasks, [id]: { id, title, priority, status: "open", createdAt: Date.now() } };
        const newLists = b.lists.map(l => l.id === listId ? { ...l, taskIds: [...l.taskIds, id] } : l);
        return { ...b, tasks: newTasks, lists: newLists };
      });
      return { ...prev, boards };
    });
    return id;
  };

  const updateTask = (boardId, taskId, updates) => {
    setData(prev => {
      const boards = prev.boards.map(b => {
        if (b.id !== boardId) return b;
        const updatedTasks = { ...b.tasks, [taskId]: { ...b.tasks[taskId], ...updates } };
        return { ...b, tasks: updatedTasks };
      });
      return { ...prev, boards };
    });
  };

  const deleteTask = (boardId, listId, taskId) => {
    setData(prev => {
      const boards = prev.boards.map(b => {
        if (b.id !== boardId) return b;
        const updatedTasks = Object.fromEntries(Object.entries(b.tasks).filter(([id]) => id !== taskId));
        const updatedLists = b.lists.map(l => l.id === listId ? { ...l, taskIds: l.taskIds.filter(id => id !== taskId) } : l);
        return { ...b, tasks: updatedTasks, lists: updatedLists };
      });
      return { ...prev, boards };
    });
  };

  // DRAG & DROP - move task between lists or reorder within same list
  const moveTask = (boardId, sourceListId, destListId, sourceIndex, destIndex, taskId) => {
    setData(prev => {
      const boards = prev.boards.map(b => {
        if (b.id !== boardId) return b;
        const sourceList = b.lists.find(l => l.id === sourceListId);
        const destList = b.lists.find(l => l.id === destListId);
        const newSourceTaskIds = Array.from(sourceList.taskIds);
        newSourceTaskIds.splice(sourceIndex, 1);
        const newDestTaskIds = Array.from(destList.taskIds);
        newDestTaskIds.splice(destIndex, 0, taskId);
        const newLists = b.lists.map(l => {
          if (l.id === sourceListId) return { ...l, taskIds: newSourceTaskIds };
          if (l.id === destListId) return { ...l, taskIds: newDestTaskIds };
          return l;
        });
        return { ...b, lists: newLists };
      });
      return { ...prev, boards };
    });
  };

  // REORDER LISTS
  const reorderLists = (boardId, newListOrder) => {
    setData(prev => ({ ...prev, boards: prev.boards.map(b => b.id === boardId ? { ...b, listOrder: newListOrder } : b) }));
  };

  return (
    <BoardsContext.Provider value={{
      data,
      setData,
      createBoard,
      renameBoard,
      deleteBoard,
      addList,
      renameList,
      deleteList,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
      reorderLists,
      toggleDarkMode,
      updateFilters
    }}>
      {children}
    </BoardsContext.Provider>
  );
}
