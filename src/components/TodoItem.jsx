// 📦 コンポーネント④: 1件のタスク表示
// Props:
//   - todo     : タスクオブジェクト { id, text, category, completed }
//   - onToggle : 完了/未完了を切り替える関数
//   - onDelete : タスクを削除する関数
//   - categories: カテゴリ定義の配列

export default function TodoItem({ todo, onToggle, onDelete, categories }) {
  const cat = categories.find((c) => c.id === todo.category) ?? categories[3]

  return (
    <div className={`task-item ${todo.completed ? 'completed' : ''}`}>
      {/* 完了チェックボタン */}
      <button
        className={`btn-check ${todo.completed ? 'done' : ''}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.completed ? '✓' : ''}
      </button>

      {/* タスクテキスト */}
      <span className="task-text">{todo.text}</span>

      {/* カテゴリバッジ */}
      <span className="task-cat" style={{ background: cat.color }}>
        {cat.label}
      </span>

      {/* 削除ボタン */}
      <button className="btn-del" onClick={() => onDelete(todo.id)}>✕</button>
    </div>
  )
}
