'use client';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  text: string;
  floatX: number;
}

export default function AmbientParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const symbols = ['❤️', '✨', '🌸', '⭐', '🎈'];
    const newParticles = Array.from({ length: 25 }).map((_, i) => {
      const size = Math.random() * 1.5 + 0.6; // 0.6rem to 2.1rem
      const left = Math.random() * 100; // 0% to 100%
      const duration = Math.random() * 15 + 15; // 15s to 30s
      const delay = Math.random() * -30; // negative delay ensures particles are active immediately on load
      const text = symbols[Math.floor(Math.random() * symbols.length)];
      const floatX = Math.random() * 60 - 30; // -30px to 30px lateral drift
      return {
        id: i,
        left,
        delay,
        duration,
        size,
        text,
        floatX,
      };
    });
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle block filter drop-shadow-sm opacity-40 select-none"
          style={{
            fontSize: `${p.size}rem`,
            left: `${p.left}vw`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            color: p.text === '❤️' || p.text === '🌸' || p.text === '🎈' ? '#f8bbd0' : '#ffe082',
            ['--float-x' as any]: `${p.floatX}px`,
          }}
        >
          {p.text}
        </span>
      ))}
    </div>
  );
}
