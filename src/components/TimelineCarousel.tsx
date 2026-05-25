'use client';
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface MemoryItem {
  id: number;
  date: string;
  title: string;
  imageUrl: string;
  tilt: string;
}

const MEMORY_DATA: MemoryItem[] = [
  {
    id: 1,
    date: 'Dec 2024',
    title: 'We met for the first time',
    imageUrl: '/WXBE6972.JPG',
    tilt: 'rotate-slight-right'
  },
  {
    id: 2,
    date: 'Dec 2024',
    title: 'The bandstand',
    imageUrl: '/IMG_5775.JPG',
    tilt: 'rotate-slight-left'
  },
  {
    id: 3,
    date: '',
    title: 'You look so cute here',
    imageUrl: 'LCET0518.JPG',
    tilt: 'rotate-more-right'
  },
  {
    id: 4,
    date: 'Feb 2025',
    title: 'Seedhe Maut toh nai mile :(',
    imageUrl: '/IMG_6518.JPG',
    tilt: 'rotate-slight-right'
  },
  {
    id: 5,
    date: 'Dec 2025',
    title: 'Quack',
    imageUrl: '/IMG_0373.JPG',
    tilt: 'rotate-slight-left'
  },
  {
    id: 6,
    date: 'Dec 2025',
    title: 'Aarvi and her bestie',
    imageUrl: '/IMG_E0598.JPG',
    tilt: 'rotate-more-right'
  },
  {
    id: 7,
    date: 'Dec 2025',
    title: 'Aarvi and her bestie with their third wheel',
    imageUrl: '/IMG_0889.JPG',
    tilt: 'rotate-slight-right'
  },
  {
    id: 8,
    date: 'Dec 2025',
    title: 'Aarvi',
    imageUrl: '/IMG_0523.JPG',
    tilt: 'rotate-more-right'
  },
  {
    id: 9,
    date: '',
    title: 'More of Aarvi',
    imageUrl: '/e55111de-23c1-4613-ae57-71f36170ee30.jpeg',
    tilt: 'rotate-slight-left'
  },
  {
    id: 10,
    date: '',
    title: 'More of Aarvi',
    imageUrl: '/167D3D67-BAC1-4258-BA35-DA1C07677EEF.jpeg',
    tilt: 'rotate-slight-right'
  }

];

export default function TimelineCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const maxScroll = scrollWidth - clientWidth;

      setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < maxScroll - 5);
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      // Trigger initially to set arrows state
      handleScroll();
    }
    return () => {
      if (el) el.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const { clientWidth } = containerRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      containerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-28 px-6 md:px-12 bg-surface-container-low relative overflow-hidden" id="timeline">
      {/* Decorative dynamic lights */}
      <div className="absolute top-[10%] right-[5%] w-96 h-96 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/40 text-primary font-body text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Our Journey Line
          </div> */}
          <h2 className="font-display text-4xl md:text-5xl text-primary font-bold tracking-tight">
            A few glimpses
          </h2>
        </div>

        {/* Carousel Container Wrapper */}
        <div className="relative group">

          {/* Navigation Arrows */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary shadow-lg border border-primary-container/50 hover:bg-white hover:scale-115 active:scale-95 transition-all duration-300"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary shadow-lg border border-primary-container/50 hover:bg-white hover:scale-115 active:scale-95 transition-all duration-300"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Horizontal Scrolling Card Track */}
          <div
            ref={containerRef}
            className="flex gap-8 overflow-x-auto py-10 px-4 scroll-smooth no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none' }}
          >
            {MEMORY_DATA.map((item, index) => {
              // Calculate custom parallax shifts
              // Cards further from active focus are translated horizontally
              const normalizedPos = index / (MEMORY_DATA.length - 1);
              const imgShift = (scrollProgress - normalizedPos) * 45; // shifts between -45px and 45px

              return (
                <div
                  key={item.id}
                  className="flex-shrink-0 w-[300px] md:w-[350px] snap-center"
                >
                  <div className="space-y-6">

                    {/* Polaroid Photo Frame */}
                    <div
                      className={`bg-white p-4 pb-14 rounded-sm cloud-shadow transform ${item.tilt} hover:rotate-0 hover:scale-[1.03] transition-all duration-500 glass-panel border border-primary-container/30 relative select-none`}
                    >
                      {/* Photo crop slot with parallax overflow control */}
                      <div className="aspect-square bg-surface-container-high rounded-xs overflow-hidden relative shadow-inner">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="object-cover w-full h-full absolute inset-0 transition-transform duration-100 ease-out scale-110 pointer-events-none"
                          style={{
                            transform: `scale(1.15) translateX(${imgShift}px)`,
                          }}
                        />
                      </div>

                    </div>

                    {/* Text Story Details */}
                    <div className="text-center px-4 space-y-2">
                      <span className="font-body text-xs font-semibold text-secondary uppercase tracking-widest block">
                        {item.date}
                      </span>
                      <h3 className="font-display text-xl font-bold text-primary">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll Progress Indicator Bar */}
        <div className="w-48 h-1 bg-primary-container/20 rounded-full mx-auto mt-12 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 bg-primary rounded-full transition-all duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

      </div>
    </section>
  );
}
