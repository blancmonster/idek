'use client';
import { useState } from 'react';
import { Pin, Plus, Calendar, Smile, Send, Sparkles } from 'lucide-react';
import { it } from 'node:test';

interface Note {
  id: number;
  text: string;
  author: string;
  color: string;
  rotation: string;
  pinColor: string;
}

const INITIAL_NOTES: Note[] = [
  {
    id: 1,
    text: "You’re one of those people who make life feel softer, lighter, and more beautiful just by being around. Never forget how special you are.",
    author: "Hehehe",
    color: "bg-rose-100/95 border-rose-200 text-rose-800",
    rotation: "rotate-slight-right",
    pinColor: "text-rose-500"
  },
  {
    id: 2,
    text: "Happy Birthday to the girl who turned random conversations into my favorite memories. You mean more to me than you probably know.",
    author: "💗",
    color: "bg-amber-100/95 border-amber-200 text-amber-900",
    rotation: "rotate-slight-left",
    pinColor: "text-amber-500"
  },
  {
    id: 3,
    text: "Happy Birthday to my favorite pain in the neck and my favorite person 💗Happy Birthday to my favorite pain in the neck and my absolute favorite person 💗🎂 Thank you for being my best friend, unpaid therapist, partner in chaos, and the one person who understands my weirdness without needing a full explanation 😭❤️ Life would honestly be so boring without our random conversations, dumb jokes, endless drama, and all the memories we’ve made together.No matter how much we annoy each other, fight over stupid things, or bully each other for fun, I’m genuinely so grateful to have you. Thank you for always being there, making me laugh when I need it most, and being my safe place in ways you probably don’t even realize.Love you endlessly, bestie. Happy Birthday 💕",
    author: "Anonymous 🌸",
    color: "bg-teal-100/95 border-teal-200 text-teal-900",
    rotation: "rotate-more-right",
    pinColor: "text-teal-500"
  }
];

export default function NotesSection() {
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [newText, setNewText] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  const colors = [
    { bg: 'bg-rose-100/95 border-rose-200 text-rose-800', pin: 'text-rose-500' },
    { bg: 'bg-amber-100/95 border-amber-200 text-amber-900', pin: 'text-amber-500' },
    { bg: 'bg-teal-100/95 border-teal-200 text-teal-900', pin: 'text-teal-500' },
    { bg: 'bg-purple-100/95 border-purple-200 text-purple-900', pin: 'text-purple-500' },
    { bg: 'bg-blue-100/95 border-blue-200 text-blue-900', pin: 'text-blue-500' }
  ];

  const rotations = [
    'rotate-slight-right',
    'rotate-slight-left',
    'rotate-more-right',
    'hover:rotate-0'
  ];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const randomStyle = colors[Math.floor(Math.random() * colors.length)];
    const randomRotation = rotations[Math.floor(Math.random() * rotations.length)];

    const newNote: Note = {
      id: Date.now(),
      text: newText.trim(),
      author: newAuthor.trim() || 'A Secret Friend 💖',
      color: randomStyle.bg,
      rotation: randomRotation,
      pinColor: randomStyle.pin
    };

    setNotes([newNote, ...notes]);
    setNewText('');
    setNewAuthor('');
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-white relative" id="notes">
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/40 text-secondary font-body text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Pinboard
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-primary font-bold tracking-tight">
            Notes & Daily Whispers
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto">
            A sweet, interactive corner to read happy daily alerts, birthday wishes, or add your own custom memory notes to the board.
          </p>
        </div>

        {/* Pinboard Grid */}
        <div className="w-full">

          {/* Sticky Notes Pinned Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]">
            {notes.map((note) => (
              <div
                key={note.id}
                className={`p-6 rounded-md shadow-md border relative transition-all duration-500 hover:rotate-0 hover:scale-105 hover:shadow-lg ${note.rotation} ${note.color} flex flex-col justify-between min-h-[220px]`}
              >
                {/* Visual Pin Overlay */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 pointer-events-none drop-shadow-sm">
                  <Pin className={`w-6 h-6 rotate-45 fill-current ${note.pinColor}`} />
                </div>

                {/* Sticky Note Content */}
                <div className="pt-4 space-y-4">
                  <p className="font-display text-base leading-relaxed italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                    "{note.text}"
                  </p>
                </div>

                {/* Sticky Note Metadata */}
                <div className="border-t border-black/5 pt-3 mt-4 flex items-center justify-between text-xs opacity-75">
                  <span className="font-semibold">{note.author}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
