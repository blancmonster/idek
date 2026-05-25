'use client';
import { useState } from 'react';
import { Play, Sparkles, Film, Video } from 'lucide-react';

export default function VideoPlaceholder() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Soft, beautiful cinematic nature/scenery video as default placeholder
  const youtubeUrl = 'https://www.youtube.com/embed/9lZAT06uOQQ?autoplay=1&mute=1';

  return (
    <section className="py-24 px-6 md:px-12 bg-surface-container-low relative" id="video">
      <div className="absolute inset-0 z-0 opacity-10 bg-radial from-secondary-container to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-12 text-center">

        {/* Section Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/40 text-primary font-body text-xs font-semibold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5" />
            A short message
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-primary font-bold tracking-tight">
            Turn up the volume!
          </h2>
        </div>

        {/* Vintage Film-Strip Frame Container */}
        <div className="relative mx-auto rounded-2xl overflow-hidden bg-[#18181b] p-4 md:p-6 shadow-2xl cloud-shadow border-4 border-zinc-800">

          {/* Film Strip Sprocket Holes (Top) */}
          <div className="flex justify-between items-center gap-2 mb-4 md:mb-6 pointer-events-none select-none opacity-80">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={`sprocket-top-${i}`} className="w-4 h-4 md:w-5 md:h-5 bg-background rounded-xs shadow-inner border border-zinc-700/30" />
            ))}
          </div>

          {/* Core Player Frame */}
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-black relative group shadow-inner">
            {!isPlaying ? (
              // Cinematic Video Cover / Poster
              <div
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer group bg-gradient-to-t from-black/80 via-black/40 to-black/20 transition-all duration-500 hover:from-black/70 hover:via-black/30"
              >
                {/* Visual Cover Picture (A dreamy nature/forest road) */}
                <img
                  src="/IMG_6542.JPG"
                  alt="Cinematic Video Cover"
                  className="object-cover w-full h-full absolute inset-0 opacity-60 group-hover:scale-103 transition-transform duration-700 pointer-events-none"
                />

                {/* Ambient Back Glow and Pulsing Play Button */}
                <div className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-tr from-secondary-container to-amber-300 text-on-secondary-container shadow-lg transition-transform duration-300 group-hover:scale-110 active:scale-95 border border-amber-200">
                  <Play className="w-8 h-8 fill-current ml-1" />
                  <span className="absolute inset-0 rounded-full border-2 border-amber-300/40 animate-ping" />
                </div>

              </div>
            ) : (
              // Active Embedded YouTube IFrame
              <iframe
                src={youtubeUrl}
                title="Personalized Birthday Video Message"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0 absolute inset-0"
              />
            )}
          </div>

          {/* Film Strip Sprocket Holes (Bottom) */}
          <div className="flex justify-between items-center gap-2 mt-4 md:mt-6 pointer-events-none select-none opacity-80">
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={`sprocket-bottom-${i}`} className="w-4 h-4 md:w-5 md:h-5 bg-background rounded-xs shadow-inner border border-zinc-700/30" />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
