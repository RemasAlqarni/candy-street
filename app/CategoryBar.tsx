"use client";
import React from 'react';

const categories = [
  "الكل", "مواد غذائية", "الألبان والأجبان", "العناية الشخصية", "القسم الأسيوي", 
  "القهوة", "الشاهي", "المشروبات", "الشبسات", "المنتجات العضوية", 
  "المنظفات", "المجمدات", "قسم خالي من الجلوتين", "قسم الكيتو"
];

export default function CategoryBar({ activeCategory, setActiveCategory }: any) {
  return (
    <div style={{ 
      display: 'flex', overflowX: 'auto', gap: '10px', padding: '20px', 
      backgroundColor: '#002244', marginBottom: '20px' 
    }}>
      {categories.map((cat) => (
        <button 
          key={cat}
          onClick={() => setActiveCategory(cat)}
          style={{
            padding: '10px 20px',
            borderRadius: '20px',
            border: 'none',
            backgroundColor: activeCategory === cat ? '#32cd32' : '#ffffff',
            color: activeCategory === cat ? '#000' : '#002244',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            fontWeight: 'bold'
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}