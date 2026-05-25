'use client';
import { useState, useEffect } from 'react';
import { Heart, Sparkles, ChevronDown, Calendar, Phone, Flame } from 'lucide-react';
import LockScreen from '@/components/LockScreen';
import AmbientParticles from '@/components/AmbientParticles';

import TimelineCarousel from '@/components/TimelineCarousel';
import NotesSection from '@/components/NotesSection';
import VideoPlaceholder from '@/components/VideoPlaceholder';

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);

  // Short initial loading delay on mounting to create a cinematic entry
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface">
        <Heart className="w-12 h-12 text-primary animate-pulse mb-4 fill-primary" />
        <p className="font-display text-xl text-primary tracking-wider animate-pulse">
          Gathering memories...
        </p>
      </div>
    );
  }

  // Show password & key lockscreen until successfully unlocked
  if (!isUnlocked) {
    return <LockScreen onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <div className="min-h-screen flex flex-col relative select-none animate-fadeInFast">
      {/* Background Particles Layer */}
      <AmbientParticles />



      {/* Floating Header Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-40 flex justify-between items-center px-6 md:px-12 py-5 bg-surface/60 backdrop-blur-xl border-b border-primary-container/20 transition-transform duration-300">
      </header>

      {/* Main Layout Area */}
      <main className="flex-1 w-full relative z-10">

        {/* Cinematic Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">

          {/* Inner Content Grid */}
          <div className="max-w-3xl mx-auto space-y-8 select-none animate-slideUp">

            {/* Glowing sparkle badge */}
            {/*<div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-container/50 text-primary font-body text-xs font-semibold uppercase tracking-widest animate-pulse border border-primary-container">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Special Edition
            </div>*/}

            {/* Giant elegant title */}
            <h1 className="font-display text-5xl md:text-7xl text-primary font-extrabold tracking-tight leading-tight md:leading-none">
              Happy Birthday, <br className="md:hidden" />
              <span className="bg-gradient-to-r from-primary to-amber-700 bg-clip-text text-transparent text-9xl">
                Aarvi
              </span>
              <span className="text-amber-500 animate-pulse inline-block ml-3">✨</span>
            </h1>

            {/* Aesthetic greeting */}
            <p className="font-body text-base md:text-lg text-on-surface-variant max-w-xl mx-auto leading-relaxed">
              Happiest Birthday to my best friend, twin and coolest person to ever exist. I hope you like the surprise (Ig you did have a clue about it, lol).
            </p>

            {/* Call to action button */}
            <div className="pt-6">
              <a
                href="#timeline"
                className="inline-flex items-center gap-3 px-8 py-4.5 rounded-full bg-gradient-to-r from-secondary-container to-primary-container text-on-secondary-container font-body font-bold text-xs uppercase tracking-widest shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                Open Your Surprise
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>

          {/* Hero Subtle Backdrop Grid lights */}
          <div className="absolute inset-0 z-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, var(--color-primary-container) 0%, transparent 65%)' }} />
        </section>

        {/* 1. Horizontal Parallax Memory Timeline */}
        <TimelineCarousel />

        {/* 2. Personalized Corkboard Notes Grid & Messaging Form */}
        <NotesSection />

        {/* 3. Embedded Cinema Reel Movie Player */}
        <VideoPlaceholder />

        {/* 4. Final Beating Heart Celebration Screen */}
        <section className="py-32 px-6 md:px-12 text-center bg-white border-t border-primary-container/20 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-5 bg-radial from-primary-container to-transparent pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-8 relative z-10 select-none">
            {/* Beating Heart Icon */}
            <div className="inline-block relative">
              <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-pulse drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]" style={{ animationDuration: '1.2s' }} />
            </div>

            <h2 className="font-display text-4xl md:text-5xl text-primary font-bold tracking-tight">
              Thank you for existing.
            </h2>
            <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed italic" style={{ fontFamily: "'Playfair Display', serif" }}>
              "Here's to a million more inside jokes, late-night laughs and beautiful memories. May this year be as spectacular and lovely as you are."
            </p>
          </div>
        </section>

      </main>

      {/* Custom Global Animation Styles */}
      <style jsx global>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInFast {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fadeInFast {
          animation: fadeInFast 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
