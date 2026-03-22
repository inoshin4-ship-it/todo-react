// 📦 コンポーネント②: 統計カード（合計・完了・残り）
// Props:
//   - todos : 全タスクの配列

export default function TodoStats({ todos }) {
  const total     = todos.length
  const completed = todos.filter((t) => t.completed).length
  const remaining = total - completed

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="stat-num">{total}</div>
        <div className="stat-label">合計</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">{completed}</div>
        <div className="stat-label">完了</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">{remaining}</div>
        <div className="stat-label">残り</div>
      </div>
    </div>
  )
}
