'use client';

import { useCustomCursor } from '@/hooks/useCustomCursor';

export function CustomCursor() {
  const { cursorRef, dotRef } = useCustomCursor();

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-10 h-10 border-2 border-primary rounded-full pointer-events-none z-50 hidden lg:block"
        style={{
          borderColor: 'var(--primary)',
          boxShadow: '0 0 20px var(--glow)',
        }}
      />
      <div
        ref={dotRef}
        className="fixed w-2 h-2 bg-primary rounded-full pointer-events-none z-50 hidden lg:block"
        style={{
          backgroundColor: 'var(--primary)',
          boxShadow: '0 0 10px var(--glow)',
        }}
      />
    </>
  );
}
