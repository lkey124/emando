import { useState } from 'react';
import {
  DestinationItem,
  FORM_DESTINATION_OPTIONS,
  ThemeId,
} from './data/emandoData';
import { DesktopLanding } from './components/DesktopLanding';
import { MobileLanding } from './components/MobileLanding';
import { DestinationModal } from './components/DestinationModal';
import { GalleryLightbox } from './components/GalleryLightbox';

export function App() {
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>('elephant');
  const [activeDestination, setActiveDestination] =
    useState<DestinationItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [prefilledDestination, setPrefilledDestination] = useState('');

  const handleJoinFromModal = (destTitle: string) => {
    const matched = FORM_DESTINATION_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(destTitle.toLowerCase())
    );
    if (matched) {
      setPrefilledDestination(matched);
    }
    setActiveDestination(null);
    const target =
      document.getElementById('dong-hanh') ||
      document.getElementById('m-dong-hanh');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen w-full bg-[#fffaf3]">
      <DesktopLanding
        activeThemeId={activeThemeId}
        onSelectTheme={setActiveThemeId}
        onOpenDestination={setActiveDestination}
        onOpenLightbox={setLightboxIndex}
        selectedDestinationFromModal={prefilledDestination}
      />

      <MobileLanding
        activeThemeId={activeThemeId}
        onSelectTheme={setActiveThemeId}
        onOpenDestination={setActiveDestination}
        onOpenLightbox={setLightboxIndex}
      />

      <DestinationModal
        destination={activeDestination}
        onClose={() => setActiveDestination(null)}
        onJoinClick={handleJoinFromModal}
      />

      <GalleryLightbox
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}

export default App;
