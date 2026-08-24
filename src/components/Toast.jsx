import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      zIndex: 2000,
      backgroundColor: type === 'success' ? '#ecfdf5' : '#fef2f2',
      border: `1px solid ${type === 'success' ? '#a7f3d0' : '#fecaca'}`,
      color: type === 'success' ? '#047857' : '#b91c1c',
      padding: '0.85rem 1.25rem',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      maxWidth: '400px',
      animation: 'slideUp 0.3s ease-out'
    }}>
      {type === 'success' ? <CheckCircle2 size={20} color="#059669" /> : <AlertCircle size={20} color="#dc2626" />}
      <span style={{ fontSize: '0.9rem', fontWeight: '500', flex: 1 }}>{message}</span>
      <button 
        onClick={onClose} 
        style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
