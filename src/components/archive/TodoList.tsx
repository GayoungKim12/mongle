'use client'

import { useState } from 'react'

interface TodoItem {
  id:        number
  text:      string
  done:      boolean
}

interface TodoListProps {
  initialItems?: TodoItem[]
}

const DEFAULT_ITEMS: TodoItem[] = [
  { id: 1, text: '퇴근 길에 좋아하는 디저트 사가기',     done: false },
  { id: 2, text: '따뜻한 물로 15분 이상 샤워하기',       done: true },
]

export default function TodoList({ initialItems = DEFAULT_ITEMS }: TodoListProps) {
  const [items, setItems] = useState(initialItems)

  const toggle = (id: number) =>
    setItems(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item))

  return (
    <div>
      <h3 className="font-cute text-[15px] flex items-center gap-1 text-text-main mb-3 mt-5">
        🌱 내일을 위한 작은 행동 (AI 제안)
      </h3>
      <ul className="list-none p-0 m-0 space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2.5 text-[14px] bg-white px-4 py-2.5 rounded-[15px] shadow-[0_2px_5px_rgba(0,0,0,0.02)] cursor-pointer"
            onClick={() => toggle(item.id)}
          >
            <span
              className="w-[18px] h-[18px] rounded-[5px] border-2 flex-shrink-0 transition-all"
              style={{
                borderColor:      'var(--accent-purple)',
                backgroundColor:  item.done ? 'var(--accent-purple)' : 'transparent',
              }}
            />
            <span className={item.done ? 'line-through text-text-sub' : ''}>
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
