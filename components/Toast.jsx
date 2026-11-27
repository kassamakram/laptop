'use client';

export default function Toast({ message, visible }) {
  return (
    <div 
      className={`demo-toast ${visible ? 'show' : ''}`} 
      id="toast" 
      role="status" 
      aria-live="polite"
    >
      {message}
    </div>
  );
}
