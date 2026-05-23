export default function ProductCard({ name, price, image }: { name: string, price: string, image: string }) {
  // إذا لم تكن هناك صورة، استخدم شعار البقالة logo.png كبديل
  const displayImage = image || '/logo.png';

  return (
    <div style={{ 
      background: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center',
      width: '240px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      border: '1px solid #e0e0e0'
    }}>
      <div style={{ 
        width: '180px', 
        height: '180px', 
        margin: '0 auto', 
        backgroundColor: '#ffffff', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <img 
          src={displayImage} 
          alt={name} 
          // سطر الأمان: إذا لم يجد الصورة، يعرض الشعار logo.png
          onError={(e) => { (e.target as HTMLImageElement).src = '/logo.png' }}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
        />
      </div>
      
      <h3 style={{ margin: '15px 0 5px 0', fontSize: '17px', color: '#1a1a1a', fontWeight: '600' }}>{name}</h3>
      <p style={{ color: '#2c3e50', fontSize: '16px', margin: '10px 0', fontWeight: '700' }}>{price}</p>
      <button style={{ 
        background: '#2c3e50', 
        color: '#ffffff', 
        border: 'none', 
        padding: '10px 24px', 
        borderRadius: '2px', 
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 'bold',
        textTransform: 'uppercase'
      }}>
        إضافة للسلة
      </button>
    </div>
  );
}