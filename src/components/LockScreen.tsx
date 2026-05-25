'use client';
import { useState, useRef, useEffect } from 'react';
import { Key, Heart, Lock, Unlock, HelpCircle, Eye, EyeOff } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LockScreenProps {
  onUnlock: () => void;
}

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [passcode, setPasscode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [keyPos, setKeyPos] = useState({ x: 0, y: 0 });
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const keyRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef({ x: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isSuccess) return;
    setIsDragging(true);
    setError(false);

    // Set pointer capture to lock the dragging to this element
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX - keyPos.x };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isSuccess) return;

    if (trackRef.current && keyRef.current) {
      const trackRect = trackRef.current.getBoundingClientRect();
      const keyRect = keyRef.current.getBoundingClientRect();

      let newX = e.clientX - dragStart.current.x;

      // Restrict movement strictly along the track width
      const minX = 4;
      const maxX = trackRect.width - keyRect.width - 4;

      if (newX < minX) newX = minX;
      if (newX > maxX) newX = maxX;

      setKeyPos({ x: newX, y: 0 });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);

    if (trackRef.current && keyRef.current && targetRef.current) {
      const trackRect = trackRef.current.getBoundingClientRect();
      const keyRect = keyRef.current.getBoundingClientRect();
      const targetRect = targetRef.current.getBoundingClientRect();

      const currentKeyLeft = trackRect.left + keyPos.x;
      const targetLeft = targetRect.left;

      // Calculate distance between key and heart target lock
      const distance = Math.abs(currentKeyLeft - targetLeft);
      const threshold = 55; // trigger distance in pixels

      if (distance < threshold) {
        // Validate password first
        const validPasscodes = ['2505'];
        const sanitizedInput = passcode.trim().toLowerCase();

        if (validPasscodes.includes(sanitizedInput)) {
          // Successful Unlock!
          setIsSuccess(true);
          // Snap key perfectly to lock target center
          const successX = targetRect.left - trackRect.left + (targetRect.width - keyRect.width) / 2;
          setKeyPos({ x: successX, y: 0 });

          // Trigger double-confetti burst!
          confetti({
            particleCount: 140,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#fadadd', '#fed65b', '#70585b', '#e9c349']
          });

          setTimeout(() => {
            onUnlock();
          }, 1400);
        } else {
          // Password incorrect, trigger shake, display error, and snap key back
          setShake(true);
          setError(true);
          setTimeout(() => setShake(false), 600);
          animateKeyBack();
        }
      } else {
        // Released too early, snap back to start
        animateKeyBack();
      }
    }
  };

  const animateKeyBack = () => {
    let currentX = keyPos.x;
    const snapSpeed = 0.25; // dampening factor

    const step = () => {
      if (currentX > 4) {
        currentX = currentX - (currentX * snapSpeed) - 1;
        if (currentX < 4) currentX = 4;
        setKeyPos({ x: currentX, y: 0 });
        requestAnimationFrame(step);
      } else {
        setKeyPos({ x: 4, y: 0 });
      }
    };
    requestAnimationFrame(step);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-radial from-primary-container/30 via-background to-background/95 px-6 py-12">
      {/* Absolute Decorative Circles */}
      <div className="absolute top-[20%] left-[15%] w-72 h-72 rounded-full bg-primary-container/20 blur-3xl" />
      <div className="absolute bottom-[20%] right-[15%] w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl" />

      {/* Lockscreen Glass Card */}
      <div
        className={`w-full max-w-md p-8 md:p-10 rounded-3xl glass-panel cloud-shadow text-center relative overflow-hidden transition-transform duration-500 ${shake ? 'animate-bounce' : ''
          }`}
        style={shake ? { animation: 'shake 0.5s ease-in-out' } : {}}
      >
        {/* Cute Keyhole/Lock Header Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-primary-container to-secondary-container/30 mb-6 relative">
          {isSuccess ? (
            <Unlock className="w-9 h-9 text-primary animate-pulse" />
          ) : (
            <Lock className="w-9 h-9 text-primary" />
          )}

          {/* Glowing heart-shaped aura */}
          <span className="absolute inset-0 rounded-full border border-primary/20 animate-ping opacity-30" />
        </div>

        <h1 className="font-display text-4xl text-primary font-bold tracking-tight mb-2">
          Happy Birthday !!
        </h1>
        <p className="font-body text-sm text-on-surface-variant max-w-xs mx-auto mb-8">
          Slide the key into the heart lock to reveal your birthday surprise.
        </p>

        {/* Password Input Form */}
        <div className="space-y-4 mb-10 text-left relative">
          <label className="font-body font-semibold text-xs text-primary/80 uppercase tracking-wider block pl-2">
            Enter Secret Passcode
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              disabled={isSuccess}
              placeholder="••••••••"
              className={`w-full px-5 py-4 rounded-2xl border bg-white/50 text-center font-body text-lg focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all ${error ? 'border-error ring-1 ring-error/30' : 'border-primary-container'
                }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isSuccess}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70 hover:text-primary transition-colors pl-2"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {error && (
            <p className="text-error text-xs text-center font-medium animate-pulse mt-1 pl-1">
              Hmm, that code doesn't feel right... Let's try again! 🌸
            </p>
          )}

          {/* Hint trigger */}
          <div className="text-center mt-2">
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-primary/70 hover:text-primary inline-flex items-center gap-1 font-medium transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Need a little hint?
            </button>

            {showHint && (
              <p className="text-xs text-on-surface-variant/90 italic bg-primary-container/20 p-2.5 rounded-xl mt-2 border border-primary-container/40 animate-fadeIn">
                Hint: Standard code is <strong className="text-primary font-bold">"birthday"</strong>
              </p>
            )}
          </div>
        </div>

        {/* Drag Unlock Slider Track */}
        <div className="space-y-3">
          <span className="font-body font-semibold text-xs text-primary/80 uppercase tracking-wider block text-left pl-2">
            Slide Key to Unlock
          </span>
          <div
            ref={trackRef}
            className="w-full h-16 rounded-full bg-surface-container-low border border-primary-container/40 p-1 relative flex items-center overflow-hidden"
          >
            {/* Background progress bar showing slide progression */}
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-primary-container/30 to-secondary-container/25 rounded-l-full pointer-events-none transition-all duration-75"
              style={{ width: `${keyPos.x + 50}px` }}
            />

            {/* Slider track guidelines instruction text */}
            <span className="absolute inset-0 flex items-center justify-center font-body text-xs font-medium text-primary/40 select-none animate-pulse pl-12 pr-12">
              {isSuccess ? 'Opening...' : 'Drag golden key to the lock'}
            </span>

            {/* Interactive Glowing Key Handle */}
            <div
              ref={keyRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className={`w-14 h-14 rounded-full flex items-center justify-center cursor-grab select-none absolute top-1 z-10 transition-shadow duration-300 ${isDragging ? 'cursor-grabbing scale-105 shadow-md border border-secondary-container bg-secondary-container' : 'bg-gradient-to-tr from-secondary-container to-amber-300 shadow-sm border border-secondary-container/50 hover:shadow'
                } ${isSuccess ? 'pointer-events-none bg-gradient-to-tr from-amber-400 to-amber-200' : ''}`}
              style={{
                transform: `translateX(${keyPos.x}px)`,
                touchAction: 'none' // critical for preventing browser scroll interference on mobile touch
              }}
            >
              <Key className={`w-6 h-6 text-secondary transform -rotate-45 transition-transform duration-300 ${isDragging ? 'rotate-12 animate-wiggle' : ''}`} />
            </div>

            {/* Target Heart Lock */}
            <div
              ref={targetRef}
              className={`w-14 h-14 rounded-full flex items-center justify-center absolute right-1 top-1 transition-all duration-300 border ${isSuccess
                ? 'bg-rose-100 border-rose-300 glow-heart scale-110'
                : 'bg-primary-container/20 border-primary-container/60 hover:bg-primary-container/40'
                }`}
            >
              <Heart className={`w-6 h-6 text-primary transition-all duration-500 ${isSuccess ? 'scale-125 fill-primary text-rose-500' : 'animate-pulse'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind inline styling for animation keyframes */}
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15%, 45%, 75% { transform: translateX(-8px); }
          30%, 60%, 90% { transform: translateX(8px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
