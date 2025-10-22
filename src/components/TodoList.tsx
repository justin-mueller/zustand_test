'use client'

import { useState } from 'react'
import { useTodoStore } from '@/store/todoStore'

export default function TodoList() {
  const { todos, addTodo, toggleTodo, removeTodo, clearCompleted } = useTodoStore()
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      addTodo(input.trim())
      setInput('')
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Todo List Demo</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Add
          </button>
        </div>
      </form>

      <div className="space-y-2 mb-4">
        {todos.map((todo) => (
          <div key={todo.id} className="flex items-center gap-2 p-2 border border-gray-200 rounded">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
            />
            <span
              className={`flex-1 ${
                todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
              }`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => removeTodo(todo.id)}
              className="px-2 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {todos.length > 0 && (
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>
            {todos.filter((t) => !t.completed).length} remaining,{' '}
            {todos.filter((t) => t.completed).length} completed
          </span>
          <button
            onClick={clearCompleted}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Clear Completed
          </button>
        </div>
      )}
    </div>
  )
}