'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type SupportItem = {
  id: number
  prefecture: string
  city: string
  category: string
  title: string
  summary: string
  target: string
  provider: string
  phone: string
  hours: string
  urgency: number
  updated_at: string
}

const categories = ['', 'お金', '食料', '家賃', '光熱費']

export default function Home() {
  const [data, setData] = useState<SupportItem[]>([])
  const [category, setCategory] = useState('')

  useEffect(() => {
    fetchData()
  }, [category])

  const fetchData = async () => {
    let query = supabase.from('supports').select('*').order('id', { ascending: true })

    if (category) {
      query = query.eq('category', category)
    }

    const { data, error } = await query

    console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
    console.log('DATA:', data)
    console.log('ERROR:', error)

    if (error) {
      console.error('Supabase error:', error)
      return
    }

    setData((data as SupportItem[]) ?? [])
  }

  return (
    <main
      style={{
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        backgroundColor: '#f5f7fa',
        minHeight: '100vh',
      }}
    >
      <h1
        style={{
          fontSize: '28px',
          fontWeight: 'bold',
          marginBottom: '16px',
        }}
      >
        生活支援ナビ
      </h1>

      <p
        style={{
          marginBottom: '16px',
          fontWeight: 'bold',
          fontSize: '16px',
        }}
      >
        現在のカテゴリ：{category || '全部'}
      </p>

      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '24px',
        }}
      >
        {categories.map((cat) => {
          const isActive = category === cat

          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                border: isActive ? 'none' : '1px solid #ccc',
                cursor: 'pointer',
                backgroundColor: isActive ? '#0070f3' : '#ffffff',
                color: isActive ? '#ffffff' : '#000000',
                fontWeight: isActive ? 'bold' : 'normal',
                fontSize: '16px',
                minHeight: '44px',
              }}
            >
              {cat === '' ? '全部' : cat}
            </button>
          )
        })}
      </div>

      <div style={{ display: 'grid', gap: '16px' }}>
        {data.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: '#ffffff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
              borderRadius: '10px',
              padding: '16px',
              fontSize: '15px',
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '10px',
              }}
            >
              {item.title}
            </h2>

            <p style={{ marginBottom: '8px', lineHeight: 1.6 }}>{item.summary}</p>
            <p style={{ marginBottom: '6px' }}>対象：{item.target}</p>
            <p style={{ marginBottom: '6px' }}>
              地域：{item.prefecture} / {item.city}
            </p>
            <p style={{ marginBottom: '6px' }}>提供元：{item.provider}</p>
            <p style={{ marginBottom: '6px' }}>⏰ {item.hours}</p>
            <p style={{ marginBottom: '10px' }}>緊急度：{item.urgency}</p>

            <a
              href={`tel:${item.phone}`}
              style={{
                display: 'block',
                marginTop: '8px',
                padding: '12px',
                backgroundColor: '#0070f3',
                color: '#ffffff',
                borderRadius: '8px',
                textAlign: 'center',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '16px',
                minHeight: '44px',
              }}
            >
              📞 {item.phone} に電話する
            </a>
          </div>
        ))}
      </div>
    </main>
  )
}