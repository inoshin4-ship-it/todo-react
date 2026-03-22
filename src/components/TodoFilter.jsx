// 📦 コンポーネント③: フィルターボタン（すべて・未完了・完了済み）
// Props:
//   - filter      : 現在のフィルター値 ('all' | 'active' | 'completed')
//   - onSetFilter : フィルター変更時に呼ぶ関数

const FILTERS = [
  { id: 'all',       label: 'すべて' },
  { id: 'active',    label: '未完了' },
  { id: 'completed', label: '完了済み' },
]

export default function TodoFilter({ filter, onSetFilter }) {
  return (
    <div className="filter-row">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          className={`filter-btn ${filter === f.id ? 'active' : ''}`}
          onClick={() => onSetFilter(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
