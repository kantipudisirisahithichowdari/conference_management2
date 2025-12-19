import React, { useState } from 'react';

/**
 * Counter Component
 * A simple reusable counter example using React hooks.
 */
const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        background: '#ffffff',
        padding: '1.5rem',
        borderRadius: '12px',
        border: '1px solid #d1d5db',
        maxWidth: '280px',
        textAlign: 'center',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)',
      }}
    >
      <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>
        Counter
      </h3>

      <p
        style={{
          fontSize: '2rem',
          fontWeight: '700',
          marginBottom: '1rem',
          color: '#4f46e5',
        }}
      >
        {count}
      </p>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button
          onClick={() => setCount(count - 1)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            background: '#f9fafb',
            cursor: 'pointer',
          }}
        >
          −
        </button>

        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
            background: '#f9fafb',
            cursor: 'pointer',
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;
