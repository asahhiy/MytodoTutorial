'use client'

import { useState } from 'react'
import { useEffect } from 'react'


interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {

  const [isLoaded, setIsLoaded] = useState(false)
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    // 2. ブラウザでのみ実行されるこの中でLocalStorageを読み込む
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    } else {
      setTodos([
        { id: 1, text: '最初のTodo', completed: false },
        { id: 2, text: 'Nextjsを学ぶ', completed: false },
        { id: 3, text: 'Todoアプリ完成', completed: false },
      ]);
    }
    setIsLoaded(true);
  }, []);
  //todoが変更されたらLocalStrageに保存
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todos', JSON.stringify(todos))
    }
  }, [todos, isLoaded])

  //統計情報を計算
  const totalTodos = todos.length
  const completedTodos = todos.filter((todo) => todo.completed).length
  const activeTodos = totalTodos - completedTodos


  const [inputValue, setInputValue] = useState('')

  const addTodo = () => {
    if (inputValue.trim() === '') return

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    }

    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  if (!isLoaded) {
    return (
      <main className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center'>
        <p className='text-xl text-gray-600'>読み込み中...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          My Todo App
        </h1>

        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-center">
            Next.js 16で作るシンプルなTodoアプリ
          </p>
          {/*統計情報の表示部分*/}

          <div className='grid grid-cols-3 gap-4 mb-6'>
            <div className='bg-white rounded-lg shadow-md p-4 text-center'>
              <p className='text-2xl font-bold text-gray-800'>{totalTodos}</p>
              <p className='text-sm text-gray-600'>全て</p>
            </div>
            <div className='bg-white rounded-lg shadow-md p-4 text-center'>
              <p className='text-2xl font-bold text-gray-800'>{activeTodos}</p>
              <p className='text-sm text-gray-600'>未完了</p>
            </div>
            <div className='bg-white rounded-lg shadow-md p-4 text-center'>
              <p className='text-2xl font-bold text-gray-800'>{completedTodos}</p>
              <p className='text-sm text-gray-600'>完了</p>
            </div>


          </div>



          <div className='flex gap-2'>

            <input
              type='text'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder='新しいTodoを入力...'
              className='flex-1 px-4 bg-blue-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' />

            <button onClick={addTodo}
              className='px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors'>
              追加
            </button>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6'>
            {todos.length === 0 ? (
              <p className='text-gray-400 text-center py-8'>
                Todoがありません。追加してみましょう!
              </p>
            ) : (

              <ul className='space-y-2'>
                {todos.map((todo) => (
                  <li key={todo.id}
                    className='p-3 gap-3 bg-gray-50 rounded hover:bg-gray-100 text-black flex items-center'
                  >


                    <input type='checkbox' checked={todo.completed} onChange={() => toggleTodo(todo.id)} className='w-5 h-5 cursor-pointer' />
                    <span
                      className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}
                    >{todo.text}</span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className='px-4 py-1 bg-red-500 text-white transition-colors rounded text-sm hover:bg-red-600'>
                      削除
                    </button>

                  </li>
                ))}
              </ul>

            )}

          </div>

        </div>
      </div>
    </main>
  )
}
