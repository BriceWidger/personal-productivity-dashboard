"use client";

import { useState } from "react";

interface Todo {
  id: string;
  text: string;
  done: boolean;
}

const DEMO_TODOS: Todo[] = [
  { id: "1", text: "Deploy portfolio to Vercel", done: true },
  { id: "2", text: "Update resume with new projects", done: false },
  { id: "3", text: "Practice LeetCode problems", done: false },
  { id: "4", text: "Prepare for system design interview", done: false },
  { id: "5", text: "Connect with recruiters on LinkedIn", done: true },
];

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const stored = localStorage.getItem("todos");
    if (stored) return JSON.parse(stored);
    localStorage.setItem("todos", JSON.stringify(DEMO_TODOS));
    return DEMO_TODOS;
  });
  const [input, setInput] = useState("");

  function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const normalizedInput = input.trim();
    if (!normalizedInput) return;
    
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: normalizedInput,
      done: false,
    };
    
    const updated = [newTodo, ...todos];
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
    setInput("");
  }

  function toggleDone(id: string) {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  }

  function handleDelete(id: string) {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 text-white h-full flex flex-col">
      <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
        <span className="text-2xl sm:text-3xl">✅</span>
        <h2 className="text-xl sm:text-2xl font-bold">To-Do List</h2>
      </div>
      
      <form onSubmit={handleAdd} className="mb-6 sm:mb-8 flex gap-2 flex-col sm:flex-row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 sm:px-4 py-2 sm:py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors text-sm"
          placeholder="Add a new task..."
        />
        <button type="submit" className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap text-sm sm:text-base">
          ➕ Add
        </button>
      </form>
      
      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">Tasks</h3>
        {todos.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <p className="text-slate-400 text-xs sm:text-sm">All set! No tasks yet.</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li key={todo.id} className="group bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4 hover:bg-white/10 transition-colors flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => toggleDone(todo.id)}
                  className={`flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-md border-2 transition-all duration-200 flex items-center justify-center text-xs sm:text-sm ${
                    todo.done 
                      ? 'bg-green-500/30 border-green-500 text-green-400' 
                      : 'border-white/30 hover:border-green-500 bg-white/5'
                  }`}
                  aria-label="Toggle task"
                >
                  {todo.done && '✓'}
                </button>
                <span
                  onClick={() => toggleDone(todo.id)}
                  className={`flex-1 cursor-pointer transition-all text-sm break-words ${
                    todo.done 
                      ? 'line-through text-slate-500' 
                      : 'text-white'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all duration-200 font-bold"
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
