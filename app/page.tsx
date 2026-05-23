'use client';
import { useState } from 'react';
import ProductCard from './Components/ProductCard';

interface Item { name: string; price: string; image: string; }
interface Category { title: string; items: Item[]; }

const storeData: Category[] = [
  {
    title: "المواد الغذائية",
    items: [
      { name: "أرز بسمتي فاخر", price: "40 ريال", image: "/food/rice.png" },
    ]
  },
  {
    title: "المنتجات الآسيوية",
    items: [
      { name: "سوشي", price: "30 ريال", image: "/asian/sushi.png" },
      { name: "أندومي", price: "5 ريال", image: "/asian/indomie.png" },
    ]
  },
  {
    title: "الحلويات والشوكولاتة",
    items: [
      { name: "تشكيلة شوكولاتة", price: "25 ريال", image: "/sweet/choco.png" },
      { name: "حلاو متنوع", price: "10 ريال", image: "/sweet/candy.png" },
    ]
  },
  {
    title: "القهوة والشاهي",
    items: [
      { name: "قهوة مختصة", price: "50 ريال", image: "/coffee/coffee.png" },
      { name: "شاهي فاخر", price: "20 ريال", image: "/coffee/tea.png" },
    ]
  },
  {
    title: "العناية والشامبوهات",
    items: [
      { name: "مجموعة عناية", price: "35 ريال", image: "/care/care.png" },
    ]
  },
  {
    title: "المنظفات",
    items: [
      { name: "منظفات منزلية", price: "15 ريال", image: "/cleaning/clean.png" },
      { name: "صابون", price: "10 ريال", image: "/cleaning/soap.png" },
    ]
  },
  {
    title: "البهارات والتوابل",
    items: [
      { name: "بهارات مشكلة", price: "12 ريال", image: "/spices/spices.png" },
    ]
  }
];

export default function CandyStreet() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  return (
    <div style={{ padding: '0', fontFamily: '"Segoe UI", Tahoma, sans-serif', direction: 'rtl', minHeight: '100vh', backgroundColor: '#fdfdfd' }}>
      
      <header style={{ 
        display: 'flex', alignItems: 'center', justifyContent: 'flex-start', 
        gap: '30px', padding: '40px', backgroundColor: '#2c3e50', 
        marginBottom: '60px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
      }}>
        <img src="/logo-new.png" alt="Logo" style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
        <div style={{ textAlign: 'right' }}>
          <h1 style={{ color: '#ffffff', fontSize: '42px', fontWeight: '900', margin: '0' }}>متجر كاندي ستريت</h1>
          <p style={{ color: '#bdc3c7', fontSize: '13px', margin: '5px 0 0 0', letterSpacing: '3px', textTransform: 'uppercase' }}>CANDY STREET</p>
        </div>
      </header>

      {!selectedCategory ? (
        <div style={{ textAlign: 'center', padding: '0 40px' }}>
          <p style={{ fontSize: '22px', marginBottom: '50px', color: '#34495e', fontWeight: '600' }}>
            وجهتك المتكاملة، كل ما تحتاجه في مكان واحد.
          </p>
          <div style={{ 
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
            gap: '25px', maxWidth: '1100px', margin: '0 auto 60px auto' 
          }}>
            {storeData.map((cat, index) => (
              <button 
                key={index} 
                onClick={() => setSelectedCategory(cat)} 
                style={{ 
                  padding: '45px 20px', background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)', 
                  color: '#ffffff', border: 'none', borderRadius: '16px', cursor: 'pointer', 
                  fontWeight: 'bold', fontSize: '19px', boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                  transition: 'transform 0.3s'
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ padding: '0 40px 60px 40px' }}>
          <button 
            onClick={() => setSelectedCategory(null)} 
            style={{ 
              marginBottom: '30px', padding: '12px 25px', cursor: 'pointer', 
              borderRadius: '8px', border: '2px solid #2c3e50',
              background: '#fff', fontWeight: 'bold', color: '#2c3e50'
            }}
          >
            ← العودة لجميع الأقسام
          </button>
          
          <h2 style={{ marginBottom: '40px', fontSize: '32px', color: '#2c3e50', borderRight: '8px solid #2c3e50', paddingRight: '15px' }}>
            {selectedCategory.title}
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', 
            gap: '30px',
            justifyItems: 'center'
          }}>
            {selectedCategory.items.map((item, i) => (
              <ProductCard key={i} name={item.name} price={item.price} image={item.image} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}