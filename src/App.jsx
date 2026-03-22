// ========================================================
// 🏠 App.jsx: アプリ全体の「司令塔」
//
// Reactの重要概念:
//   useState  → コンポーネント内の状態（データ）を管理
//   useEffect → 副作用（localStorage保存など）を処理
//   Props     → 親から子コンポーネントへデータを渡す
// ========================================================

import { useState, useEffect } from 'react'
import './App.css'

import TodoInput, { CATEGORIES } from './components/TodoInput'
import TodoStats                  from './components/TodoStats'
import TodoFilter                 from './components/TodoFilter'
import TodoItem                   from './components/TodoItem'

export default function App() {
  // ── State（状態）定義 ─────────────────────────────────
  // useState(初期値) → [現在の値, 値を変える関数]
  const [todos,       setTodos]       = useState([])          // タスク一覧
  const [selectedCat, setSelectedCat] = useState('other')     // 選択中カテゴリ
  const [filter,      setFilter]      = useState('all')       // フィルター状態

  // ── useEffect: localStorageから初回読み込み ───────────
  // []（空配列）= マウント時（初回表示時）だけ実行
  useEffect(() => {
    const saved = localStorage.getItem('react-todos')
    if (saved) setTodos(JSON.parse(saved))
  }, [])

  // ── useEffect: todos変化のたびにlocalStorageへ保存 ───
  // [todos] = todosが変わるたびに実行
  useEffect(() => {
    localStorage.setItem('react-todos', JSON.stringify(todos))
  }, [todos])

  // ── タスク追加 ────────────────────────────────────────
  function addTodo(text, category) {
    const newTodo = {
      id:        Date.now(),    // 一意なIDとしてタイムスタンプを使用
      text,
      category,
      completed: false,
    }
    // スプレッド構文: 既存の配列をコピーして先頭に追加
    setTodos([newTodo, ...todos])
  }

  // ── 完了/未完了トグル ─────────────────────────────────
  function toggleTodo(id) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  // ── タスク削除 ────────────────────────────────────────
  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  // ── 完了済み一括削除 ──────────────────────────────────
  function clearCompleted() {
    setTodos(todos.filter((t) => !t.completed))
  }

  // ── フィルター適用 ────────────────────────────────────
  const filteredTodos = todos.filter((t) => {
    if (filter === 'active')    return !t.completed
    if (filter === 'completed') return  t.completed
    return true
  })

  // ── JSX（画面の構造）─────────────────────────────────
  // Reactでは「コンポーネント＝関数」で、returnでHTMLのような記述を返す
  return (
    <div className="container">
      <h1>📝 ToDo</h1>

      {/* ① 入力フォームコンポーネント */}
      <TodoInput
        onAdd={addTodo}
        selectedCat={selectedCat}
        onSelectCat={setSelectedCat}
      />

      {/* ② 統計コンポーネント */}
      <TodoStats todos={todos} />

      {/* ③ フィルターコンポーネント */}
      <TodoFilter filter={filter} onSetFilter={setFilter} />

      {/* ④ タスクリスト */}
      <div className="task-list">
        {filteredTodos.length === 0 ? (
          <div className="empty">タスクがありません</div>
        ) : (
          filteredTodos.map((todo) => (
            // key: Reactがリストを効率的に更新するために必須
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              categories={CATEGORIES}
            />
          ))
        )}
      </div>

      <button className="btn-clear" onClick={clearCompleted}>
        完了済みをすべて削除
      </button>
    </div>
  )
}
