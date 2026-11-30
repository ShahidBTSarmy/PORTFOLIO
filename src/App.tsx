import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { DoorsSection } from './components/DoorsSection';
import { DoorShowcase } from './components/DoorShowcase';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ReportsSection } from './components/ReportsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ToolsSection } from './components/ToolsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactFooter } from './components/ContactFooter';
import { CustomCursor } from './components/CustomCursor';
import { playPop, setSoundEnabled } from './utils/sound';

export function App() {
  const [activeDoorId, setActiveDoorId] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDoorId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeDoorId ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDoorId]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playPop();
  };

  return (
    <div className="min-h-screen bg-[#FAF5EB] text-zinc-900">
      <CustomCursor />

      <Navbar
        activeDoorId={activeDoorId}
        onSelectDoor={(id) => setActiveDoorId(id || null)}
      />

      <main>
        <Hero />
        <AboutSection />
        <DoorsSection onOpenDoor={(id) => setActiveDoorId(id)} />
        <CaseStudiesSection />
        <ReportsSection />
        <CertificatesSection />
        <ToolsSection />
        <TimelineSection />
      </main>

      <ContactFooter onSelectDoor={(id) => setActiveDoorId(id)} />

      {/* Minimal Floating Sound Toggle Pill (Muted by Default) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border-2 border-white px-3.5 py-2 text-xs font-bold sticker-shadow transition hover:scale-105 cursor-pointer ${
          soundOn
            ? 'bg-orange-500 text-white'
            : 'bg-white/95 text-zinc-700 hover:bg-amber-100'
        }`}
      >
        {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        <span>Sound: {soundOn ? 'On' : 'Off'}</span>
      </button>

      <AnimatePresence>
        {activeDoorId && (
          <DoorShowcase
            doorId={activeDoorId}
            onBack={() => setActiveDoorId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
