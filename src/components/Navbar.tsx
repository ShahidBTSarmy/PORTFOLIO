import React from 'react';
import { DOORS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  onSelectDoor: (doorId: string) => void;
  activeDoorId: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectDoor, activeDoorId }) => {
  const scrollTo = (id: string) => {
    if (activeDoorId) {
      onSelectDoor('');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-amber-900/10 bg-[#fbf7f0]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-3 text-left transition hover:scale-[1.02] cursor-pointer"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-white bg-zinc-900 font-display text-lg font-black tracking-tighter sticker-shadow -rotate-3">
            <span className="text-white">S</span>
            <span className="text-amber-400">P</span>
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="block text-sm font-bold text-zinc-900">
              {PROFILE.name}
            </span>
            <span className="block font-hand text-sm font-bold text-orange-600 -mt-0.5">
              Marketing &amp; Business Strategist
            </span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold text-zinc-600">
          <button
            onClick={() => scrollTo('home')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            Home
          </button>

          <button
            onClick={() => scrollTo('about')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            About
          </button>

          {DOORS.map((door) => (
            <button
              key={door.id}
              onClick={() => {
                document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth' });
                onSelectDoor(door.id);
              }}
              className={`rounded-full px-3 py-1.5 transition cursor-pointer ${
                activeDoorId === door.id
                  ? 'bg-zinc-900 text-amber-300'
                  : 'hover:bg-amber-200/70 hover:text-zinc-900'
              }`}
            >
              {door.navLabel}
            </button>
          ))}

          <button
            onClick={() => scrollTo('case-studies')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            Case Studies
          </button>

          <button
            onClick={() => scrollTo('reports')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            Reports
          </button>

          <button
            onClick={() => scrollTo('certificates')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            Certificates
          </button>

          <button
            onClick={() => scrollTo('tools')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            Tools
          </button>

          <button
            onClick={() => scrollTo('story')}
            className="rounded-full px-3 py-1.5 transition hover:bg-amber-200/70 hover:text-zinc-900 cursor-pointer"
          >
            Story
          </button>
        </nav>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('contact');
          }}
          className="rounded-full border-2 border-white bg-orange-500 px-4 py-1.5 text-xs font-bold text-white sticker-shadow transition hover:scale-105 hover:bg-orange-600"
        >
          Let&apos;s Talk ✨
        </a>
      </div>
    </header>
  );
};
