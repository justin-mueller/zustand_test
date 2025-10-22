import Counter from '@/components/Counter'
import TodoList from '@/components/TodoList'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Zustand Demo
          </h1>
          <p className="text-gray-600">
            Exploring Zustand state management in Next.js
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <Counter />
          <TodoList />
        </div>

        <footer className="text-center mt-8 text-gray-500">
          <p>
            Built with Next.js and Zustand for state management
          </p>
        </footer>
      </div>
    </div>
  )
}
