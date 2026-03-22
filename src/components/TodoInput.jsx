// 📦 コンポーネント①: タスク入力フォーム
// Props（親から受け取るデータ）:
//   - onAdd       : タスク追加時に呼ぶ関数
//   - selectedCat : 選択中のカテゴリID
//   - onSelectCat : カテゴリ選択時に呼ぶ関数

import { useState } from 'react'

const CATEGORIES = [
  { id: 'work',    label: '💼 仕事',       color: '#6c63ff' },
  { id: 'private', label: '🏠 プライベート', color: '#ff6b9d' },
  { id: 'study',   label: '📚 勉強',       color: '#ffa94d' },
  { id: 'other',   label: '📌 その他',     color: '#74c0fc' },
]

export { CATEGORIES }

export default function TodoInput({ onAdd, selectedCat, onSelectCat }) {
  // useState: コンポーネント内の状態（入力値）を管理する
  const [text, setText] = useState('')

  function handleAdd() {
    if (!text.trim()) return   // 空のタスクは追加しない
    onAdd(text.trim(), selectedCat)
    setText('')                // 追加後に入力欄をクリア
  }

  return (
    <div className="input-card">
      <div className="input-row">
        {/* onChange: 文字を入力するたびに text を更新 */}
        <input
          type="text"
          placeholder="新しいタスクを入力..."
          maxLength={80}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button className="btn-add" onClick={handleAdd}>＋</button>
      </div>

      {/* カテゴリ選択ボタン */}
      <div className="cat-row">
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === selectedCat
          return (
            <button
              key={cat.id}
              className={`cat-btn ${isActive ? 'active' : ''}`}
              style={isActive ? { background: cat.color, borderColor: cat.color } : {}}
              onClick={() => onSelectCat(cat.id)}
            >
              {cat.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
