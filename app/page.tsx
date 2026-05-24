"use client";
import { useState, useEffect } from 'react';
import ProductCard from './Components/ProductCard'; 
import CategoryBar from './CategoryBar';

// القاموس الذكي للفلترة
const categoryMap: any = {
  "مواد غذائية": ["رز", "زيت", "سكر", "دقيق", "مكرونة", "حبوب", "صلصة"],
  "الألبان والأجبان": ["حليب", "جبن", "لبنة", "زبادي", "قشطة", "ألبان", "كريمة"],
  "العناية الشخصية": ["بيبي جوي", "شامبو", "صابون", "عناية", "حفاظات", "معجون"],
  "القهوة": ["قهوة", "بن", "نسكافيه", "كابتشينو"],
  "الشاهي": ["شاهي", "شاي", "ليبتون", "ربيع"],
  "المشروبات": ["مشروب", "عصير", "بيبسي", "كولا", "ماء"],
  "الشبسات": ["شبس", "ليز", "تسلية", "فشار"],
  "المنظفات": ["منظف", "صابون غسيل", "كلور", "فيري"],
  "المجمدات": ["مثلجات", "آيس كريم", "مجمدات", "دجاج"],
};

export default function Home() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch('/cleaned_products.json')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("خطأ:", err));
  }, []);

  const filteredProducts = products.filter((p: any) => {
    const matchesCategory = activeCategory === "الكل" || 
      p.category === activeCategory || 
      (categoryMap[activeCategory]?.some((word: string) => 
        p.name.includes(word) || (p.category && p.category.includes(word))
      ));
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main style={{ backgroundColor: '#f4f4f4', minHeight: '100vh', paddingBottom: '50px' }}>
      
      {/* 1. الترويسة الاحترافية */}
      <header style={{ backgroundColor: '#002244', padding: '20px 40px', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '20px' }}>
        <div style={{ textAlign: 'right' }}>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>متجر كاندي ستريت</h1>
          <p style={{ margin: '0', opacity: '0.8', fontSize: '13px' }}>CANDY STREET</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '15px', color: '#dddddd' }}>وجهتك المتكاملة، كل ما تحتاجه في مكان واحد.</p>
        </div>
        <img src="/logo-new.png" alt="Logo" style={{ width: '80px', height: 'auto' }} />
      </header>

      {/* 2. شريط البحث (النص أسود بوضوح) */}
      <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fff', borderBottom: '1px solid #ddd' }}>
        <input 
          type="text" 
          placeholder="🔍 ابحث عن منتجك المفضل هنا..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ 
            width: '90%', 
            maxWidth: '600px', 
            padding: '12px', 
            borderRadius: '25px', 
            textAlign: 'right', 
            border: '1px solid #999', 
            fontSize: '16px',
            color: '#000000',      // نص أسود عند الكتابة
            backgroundColor: '#ffffff'
          }}
        />
      </div>

      {/* 3. شريط التصنيفات */}
      <CategoryBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      {/* 4. عرض المنتجات */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', padding: '20px' }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p: any, index: number) => (
            <ProductCard key={index} {...p} />
          ))
        ) : (
          <p style={{ textAlign: 'center', width: '100%', marginTop: '50px', color: '#666' }}>لا توجد منتجات بهذا الاسم.</p>
        )}
      </div>
    </main>
  );
}