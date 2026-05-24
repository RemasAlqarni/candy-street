"use client";
import React from 'react';

export default function ProductCard({ name, price, image, weight }: any) {
  return (
    <div style={{ 
      border: '1px solid #e0e0e0', 
      borderRadius: '12px', 
      padding: '15px', 
      backgroundColor: '#ffffff', // خلفية بيضاء
      textAlign: 'right', // النص لليمين
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)', // ظل خفيف
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <img src={image} alt={name} style={{ width: '120px', height: '120px', objectFit: 'contain', marginBottom: '10px' }} />
      <h3 style={{ margin: '5px 0', fontSize: '16px', color: '#333' }}>{name}</h3>
      <p style={{ margin: '5px 0', fontSize: '13px', color: '#777' }}>الوزن: {weight}</p>
      <p style={{ margin: '5px 0', fontSize: '16px', color: 'green', fontWeight: 'bold' }}>{price} ريال</p>
    </div>
  );
}