import { useEffect } from 'react';
import { GALLERY_PHOTOS } from '../data/emandoData';
import iconPrev from '../assets/icon-prev.svg';
import iconNext from '../assets/icon-next.svg';

interface GalleryLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function GalleryLightbox({
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % GALLERY_PHOTOS.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const photo = GALLERY_PHOTOS[activeIndex];
  const handlePrev = () =>
    onChangeIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  const handleNext = () =>
    onChangeIndex((activeIndex + 1) % GALLERY_PHOTOS.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1411]/88 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      {/* Desktop Lightbox (49:1001) */}
      <div
        className="relative hidden h-[600px] w-[1160px] overflow-hidden rounded-[16px] border border-[rgba(255,250,243,0.18)] bg-[#111815] md:block"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute left-[189px] top-[37px] h-[462px] w-[780px] overflow-hidden rounded-[8px] bg-[#14382c]">
          <img
            src={photo.full}
            alt={photo.title}
            className="h-full w-full object-cover"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="font-lexend absolute left-[1093px] top-[19px] flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[rgba(20,56,44,0.62)] text-[26px] font-bold leading-none text-[#fffaf3] transition-colors hover:bg-[#1d4d3e]"
        >
          ×
        </button>

        <p className="font-lexend absolute left-[189px] top-[515px] w-[690px] text-[15px] font-semibold leading-normal text-[#fffaf3]">
          {photo.title}
        </p>

        <p className="font-lexend absolute left-[889px] top-[517px] w-[80px] text-right text-[13px] font-medium leading-normal text-[#85b573]">
          {photo.counter}
        </p>

        <p className="font-lexend absolute left-[189px] top-[543px] w-[780px] text-[13.5px] font-normal leading-normal text-[rgba(255,250,243,0.9)]">
          {photo.caption}
        </p>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Ảnh trước"
          className="absolute left-[67px] top-[243px] flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-[26px] border border-[rgba(255,250,243,0.28)] bg-[#1d4d3e] transition-colors hover:bg-[#24624b]"
        >
          <img src={iconPrev} alt="" className="h-[22px] w-[22px]" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Ảnh sau"
          className="absolute left-[1039px] top-[243px] flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-[26px] border border-[rgba(255,250,243,0.28)] bg-[#1d4d3e] transition-colors hover:bg-[#24624b]"
        >
          <img src={iconNext} alt="" className="h-[22px] w-[22px]" />
        </button>
      </div>

      {/* Mobile Lightbox (170:443) */}
      <div
        className="relative flex w-full max-w-[390px] flex-col overflow-hidden rounded-[16px] border border-[rgba(255,250,243,0.18)] bg-[#111815] p-[16px] pb-[24px] md:hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-[24px] flex items-center justify-between">
          <span className="font-lexend text-[13px] font-medium text-[#85b573]">
            {photo.counter}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="font-lexend flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full bg-[rgba(20,56,44,0.62)] text-[24px] font-bold leading-none text-[#fffaf3]"
          >
            ×
          </button>
        </div>

        <div className="h-[276px] w-full overflow-hidden rounded-[8px] bg-[#14382c]">
          <img
            src={photo.full}
            alt={photo.title}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="font-lexend mt-[24px] text-[15px] font-semibold text-[#fffaf3]">
          {photo.title}
        </p>
        <p className="font-lexend mt-[10px] text-[13px] leading-[19px] text-[rgba(255,250,243,0.9)]">
          {photo.caption}
        </p>

        <div className="mt-[28px] grid grid-cols-2 gap-[14px]">
          <button
            type="button"
            onClick={handlePrev}
            className="font-lexend h-[44px] cursor-pointer rounded-full border border-[rgba(255,250,243,0.28)] bg-[#1d4d3e] text-[13.5px] font-medium text-[#fffaf3]"
          >
            ← Ảnh trước
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="font-lexend h-[44px] cursor-pointer rounded-full border border-[rgba(255,250,243,0.28)] bg-[#1d4d3e] text-[13.5px] font-medium text-[#fffaf3]"
          >
            Ảnh sau →
          </button>
        </div>
      </div>
    </div>
  );
}
