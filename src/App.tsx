import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { TodoProvider } from './context/TodoProvider'

function App() {

  return (
    <TodoProvider>
      <div className="App min-h-screen bg-gray-100 flex items-center justify-center">
        
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
          
          <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
            📝 To-do App
          </h1>

          <div className="space-y-4">
            <TodoForm />
            <TodoList />
          </div>

        </div>

      </div>
    </TodoProvider>
  )
}

export default App
