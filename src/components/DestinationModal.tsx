import { useEffect } from 'react';
import { DestinationItem } from '../data/emandoData';

interface DestinationModalProps {
  destination: DestinationItem | null;
  onClose: () => void;
  onJoinClick: (destinationTitle: string) => void;
}

export function DestinationModal({
  destination,
  onClose,
  onJoinClick,
}: DestinationModalProps) {
  useEffect(() => {
    if (!destination) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101e18]/85 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={destination.title}
    >
      {/* Desktop Modal (49:988) */}
      <div
        className="relative hidden h-[480px] w-[860px] overflow-hidden rounded-[16px] bg-[#fffaf3] shadow-2xl md:block"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute left-0 top-0 h-[480px] w-[420px] bg-[#14382c]">
          <img
            src={destination.photo}
            alt={destination.title}
            className="h-full w-full object-cover"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute left-[808px] top-[16px] flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#e3d6c2] bg-white font-lexend text-[20px] font-bold leading-none text-[#162922] transition-colors hover:bg-[#fffaf3]"
        >
          ×
        </button>

        <p className="absolute left-[452px] top-[36px] whitespace-nowrap font-lexend text-[12px] font-semibold tracking-[1.2px] text-[#547064]">
          {destination.subtitle}
        </p>

        <h3 className="font-phudu absolute left-[452px] top-[62px] w-[350px] text-[30px] font-black leading-normal text-[#1d4d3e]">
          {destination.title}
        </h3>

        <div
          className="absolute left-[452px] top-[108px] inline-flex h-[26px] min-w-[96px] items-center rounded-full px-[14px]"
          style={{ backgroundColor: destination.tagBg }}
        >
          <span
            className="whitespace-nowrap font-lexend text-[11px] font-semibold leading-none"
            style={{ color: destination.tagText }}
          >
            {destination.tag}
          </span>
        </div>

        <p className="font-lexend absolute left-[452px] top-[150px] w-[376px] text-[14.5px] font-normal leading-[23px] text-[#2c463c]">
          {destination.modalDescription}
        </p>

        <p className="font-lexend absolute left-[452px] top-[246px] whitespace-nowrap text-[13px] font-bold text-[#1d4d3e]">
          GỢI Ý KHÁM PHÁ
        </p>

        <div className="font-lexend absolute left-[452px] top-[274px] w-[376px] text-[14px] font-normal leading-[24px] text-[#162922]">
          {destination.suggestions.map((item) => (
            <p key={item} className="m-0">
              ✓ {item}
            </p>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onJoinClick(destination.title)}
          className="font-lexend absolute left-[452px] top-[396px] flex h-[46px] w-[232px] cursor-pointer items-center justify-center rounded-full bg-[#1d4d3e] text-[14px] font-bold text-[#fffaf3] transition-colors hover:bg-[#14382c]"
        >
          Đồng hành cùng Eman
        </button>
      </div>

      {/* Mobile Modal (49:1068) */}
      <div
        className="relative flex max-h-[90vh] w-full max-w-[390px] flex-col overflow-hidden rounded-[16px] bg-[#fffaf3] shadow-2xl md:hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[240px] w-full shrink-0 bg-[#14382c]">
          <img
            src={destination.photo}
            alt={destination.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="font-lexend absolute right-[16px] top-[14px] flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border border-[#e3d6c2] bg-white text-[22px] font-bold leading-none text-[#162922]"
          >
            ×
          </button>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-[20px]">
          <p className="font-lexend text-[11px] font-semibold tracking-[1.1px] text-[#547064]">
            {destination.subtitle}
          </p>
          <h3 className="font-phudu mt-[6px] text-[26px] font-black leading-[32px] text-[#1d4d3e]">
            {destination.title}
          </h3>
          <p className="font-lexend mt-[12px] text-[14px] leading-[22px] text-[#2c463c]">
            {destination.modalDescription}
          </p>
          <div className="font-lexend mt-[12px] space-y-1 text-[13.5px] leading-[21px] text-[#162922]">
            {destination.suggestions.map((item) => (
              <p key={item}>✓ {item}</p>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onJoinClick(destination.title)}
            className="font-lexend mt-[24px] h-[48px] w-full cursor-pointer rounded-full bg-[#1d4d3e] text-[14.5px] font-bold text-[#fffaf3]"
          >
            Đồng hành cùng Eman
          </button>
        </div>
      </div>
    </div>
  );
}
