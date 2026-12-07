import { useState } from 'react';
import {
  DESTINATIONS,
  DestinationItem,
  FORM_DESTINATION_OPTIONS,
  FORM_TOPICS,
  GALLERY_PHOTOS,
  THEMES,
  ThemeId,
} from '../data/emandoData';

import logoEmando from '../assets/logo-emando.png';
import heroElephant from '../assets/hero-elephant.png';
import characterEmando from '../assets/character-emando.png';
import overviewDraynur from '../assets/overview-draynur.png';
import mascot02 from '../assets/mascot-02.png';
import mascot03 from '../assets/mascot-03.png';
import mascot04 from '../assets/mascot-04.png';
import mascot05 from '../assets/mascot-05.png';
import mascotEman from '../assets/mascot-eman.png';
import patternTile from '../assets/pattern-tile.svg';
import footerPatternTile from '../assets/footer-pattern-tile.svg';
import footerLogo from '../assets/footer-logo.png';
import keepHolakBg from '../assets/keep-holak-bg.png';
import keepFade from '../assets/keep-fade.svg';
import dot1 from '../assets/dot-1.svg';
import dot2 from '../assets/dot-2.svg';
import checkboxTick from '../assets/checkbox-tick.svg';

interface DesktopLandingProps {
  activeThemeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  onOpenDestination: (dest: DestinationItem) => void;
  onOpenLightbox: (index: number) => void;
  selectedDestinationFromModal: string;
}

export function DesktopLanding({
  activeThemeId,
  onSelectTheme,
  onOpenDestination,
  onOpenLightbox,
  selectedDestinationFromModal,
}: DesktopLandingProps) {
  const activeTheme = THEMES.find((t) => t.id === activeThemeId) ?? THEMES[1];

  // Form states matching Figma 49:683 + 49:1018
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedDest, setSelectedDest] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const effectiveDest = selectedDest || selectedDestinationFromModal;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) {
      setFormError(true);
      return;
    }
    setFormError(false);
    setFormSubmitted(true);
  };

  return (
    <div className="desktop-stage-zoom hidden w-full md:block">
      {/* 00 · Header (#FFFAF3) */}
      <header className="sticky top-0 z-40 w-full border-b border-[#e3d6c2] bg-[#fffaf3]">
        <div className="relative mx-auto h-[74px] w-[1440px]">
          <button
            type="button"
            onClick={() => scrollTo('tay-nguyen')}
            className="absolute left-[128px] top-[14px] block h-[45px] w-[50px] cursor-pointer"
            aria-label="Emando — Về đầu trang"
          >
            <img
              src={logoEmando}
              alt="Logo Emando"
              className="absolute inset-0 size-full max-w-none object-cover pointer-events-none"
            />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('tong-quan')}
            className="font-lexend absolute left-[539px] top-[28px] cursor-pointer whitespace-nowrap text-left text-[13.5px] font-semibold leading-normal text-[#162922]"
          >
            Tổng quan
          </button>
          <button
            type="button"
            onClick={() => scrollTo('chu-de')}
            className="font-lexend absolute left-[645px] top-[28px] cursor-pointer whitespace-nowrap text-left text-[13.5px] font-semibold leading-normal text-[#162922]"
          >
            Chủ đề
          </button>
          <button
            type="button"
            onClick={() => scrollTo('hanh-trinh')}
            className="font-lexend absolute left-[727px] top-[28px] cursor-pointer whitespace-nowrap text-left text-[13.5px] font-semibold leading-normal text-[#162922]"
          >
            Hành trình
          </button>
          <button
            type="button"
            onClick={() => scrollTo('so-anh')}
            className="font-lexend absolute left-[841px] top-[28px] cursor-pointer whitespace-nowrap text-left text-[13.5px] font-semibold leading-normal text-[#162922]"
          >
            Sổ ảnh
          </button>
          <button
            type="button"
            onClick={() => scrollTo('di-de-gin-giu')}
            className="font-lexend absolute left-[939px] top-[28px] cursor-pointer whitespace-nowrap text-left text-[13.5px] font-semibold leading-normal text-[#162922]"
          >
            Đi để gìn giữ
          </button>

          <button
            type="button"
            onClick={() => scrollTo('dong-hanh')}
            className="font-lexend absolute left-[1075px] top-[16px] flex h-[40px] w-[194px] cursor-pointer items-center justify-center overflow-hidden rounded-[999px] border-0 bg-[#1d4d3e] text-[13px] font-semibold leading-none text-[#fffaf3] outline-none transition-colors hover:bg-[#14382c]"
          >
            Đồng hành cùng Eman
          </button>
        </div>
      </header>

      {/* 01 · Hero Banner (Video Voi Đại Ngàn) */}
      <section
        id="tay-nguyen"
        className="relative h-[680px] w-full scroll-mt-[74px] overflow-hidden bg-[#14382c]"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[#14382c]" />
          <img
            src={heroElephant}
            alt="Voi trong rừng đại ngàn"
            className="absolute size-full max-w-none object-cover"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(18, 48, 38, 0.78) 0%, rgba(23, 59, 46, 0.42) 38%, rgba(28, 77, 61, 0.08) 65%, rgba(20, 56, 43, 0) 100%)',
          }}
        />

        <div className="relative mx-auto h-[680px] w-[1440px]">
          {/* character_EMANDO 1 (y=465 in 49:463 -> y=391 inside 49:474) */}
          <div className="pointer-events-none absolute left-[146px] top-[391px] h-[74px] w-[449px] overflow-hidden">
            <img
              src={characterEmando}
              alt="EMANDO"
              className="absolute left-[-43.88%] top-[-35.22%] h-[242.06%] w-[177.51%] max-w-none"
            />
          </div>

          <p className="font-phudu absolute left-[170px] top-[482px] whitespace-nowrap text-[32px] font-semibold leading-normal text-[#fffaf3]">
            Hướng về đại ngàn
          </p>

          <button
            type="button"
            onClick={() => scrollTo('hanh-trinh')}
            className="font-lexend absolute left-[170px] top-[544px] flex h-[48px] w-[212px] cursor-pointer items-center justify-center overflow-hidden rounded-[999px] border-0 bg-[#fffaf3] text-[14.5px] font-semibold leading-none text-[#1d4d3e] outline-none transition-colors hover:bg-[#eef3e1]"
          >
            Khám phá hành trình
          </button>
        </div>
      </section>

      {/* 02 · Tổng quan (Panoramic Mist Pha Line) */}
      <section id="tong-quan" className="relative w-full scroll-mt-[74px] overflow-hidden bg-[#fffaf3]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden bg-[#14382c]">
          <div aria-hidden className="absolute inset-0">
            <div className="absolute inset-0 bg-[#14382c]" />
            <img
              src={overviewDraynur}
              alt="Thác Dray Nur"
              className="absolute size-full max-w-none object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(255, 250, 243, 0) 0%, rgba(255, 250, 243, 0) 62%, rgba(255, 250, 243, 0.24) 76%, rgba(255, 250, 243, 0.74) 90%, rgb(255, 250, 243) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto h-[860px] w-[1440px]">

          <p className="font-lexend absolute left-[170px] top-[524px] whitespace-nowrap text-[13px] font-bold leading-normal tracking-[2.34px] text-[#c25b35]">
            KHÁM PHÁ ĐẮK LẮK
          </p>

          <div className="font-phudu absolute left-[170px] top-[550px] w-[470px] text-[44px] font-black leading-[48px] text-[#1d4d3e]">
            <p className="mb-0">Một vùng đất,</p>
            <p className="m-0">nhiều cách bước vào</p>
          </div>

          <p className="font-lexend absolute left-[696px] top-[550px] w-[574px] text-[15.5px] font-normal leading-[27px] text-[#2c463c]">
            Từ rừng khộp Yok Đôn mùa khô vàng lá, thác Dray Nur trên sông Krông Ana, mặt Hồ Lắk lặng gió đến những nếp nhà dài ở Buôn Ako Dhong, Tây Nguyên mở ra theo nhiều cách. Emando gom tám điểm đến thành bốn chủ đề để bạn chọn cách bắt đầu.
          </p>

          <div className="absolute left-[170px] top-[728px] h-[68px] w-[245px] overflow-hidden rounded-[14px]">
            <p className="font-lexend absolute left-0 top-[10px] h-[27px] w-[220px] text-[12px] font-normal leading-normal text-[#547064]">
              Khu vực
            </p>
            <p className="font-phudu absolute left-0 top-[32px] w-[220px] text-[22px] font-bold leading-normal text-[#1d4d3e]">
              Đắk Lắk
            </p>
          </div>

          <div className="absolute left-[462px] top-[728px] h-[68px] w-[245px] overflow-hidden rounded-[14px]">
            <p className="font-lexend absolute left-0 top-[10px] h-[27px] w-[220px] text-[12px] font-normal leading-normal text-[#547064]">
              Chủ đề
            </p>
            <p className="font-phudu absolute left-0 top-[32px] w-[220px] text-[22px] font-bold leading-normal text-[#1d4d3e]">
              4 chủ đề
            </p>
          </div>

          <div className="absolute left-[737px] top-[728px] h-[68px] w-[245px] overflow-hidden rounded-[14px]">
            <p className="font-lexend absolute left-0 top-[10px] h-[27px] w-[220px] text-[12px] font-normal leading-normal text-[#547064]">
              Hành trình
            </p>
            <p className="font-phudu absolute left-0 top-[32px] w-[220px] text-[22px] font-bold leading-normal text-[#1d4d3e]">
              8 điểm đến
            </p>
          </div>

          <div className="absolute left-[1012px] top-[728px] h-[68px] w-[245px] overflow-hidden rounded-[14px]">
            <p className="font-lexend absolute left-0 top-[10px] h-[27px] w-[220px] text-[12px] font-normal leading-normal text-[#547064]">
              Lịch trình
            </p>
            <p className="font-phudu absolute left-0 top-[32px] h-[27px] w-[220px] text-[20px] font-bold leading-normal text-[#1d4d3e]">
              Đang cập nhật
            </p>
          </div>

          <div className="absolute left-[170px] top-[714px] h-px w-[1100px] bg-[#dfd3bf]" />
          <div className="absolute left-[170px] top-[808px] h-px w-[1100px] bg-[#dfd3bf]" />
          <div className="absolute left-[445px] top-[733px] h-[56px] w-px bg-[#e5dac7]" />
          <div className="absolute left-[720px] top-[733px] h-[56px] w-px bg-[#e5dac7]" />
          <div className="absolute left-[995px] top-[733px] h-[56px] w-px bg-[#e5dac7]" />

          <div className="pointer-events-none absolute left-[1196px] top-[650px] h-[208px] w-[148px]">
            <img
              src={mascot02}
              alt="Mascot Emando"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>
        </div>
      </section>

      {/* 03 · Bốn chủ đề, bốn cách đi (#1D4D3E) */}
      <section id="chu-de" className="relative w-full scroll-mt-[74px] bg-[#1d4d3e]">
        <div className="relative mx-auto h-[780px] w-[1440px] bg-[#1d4d3e]">
          <p className="font-lexend absolute left-[720px] top-[68px] w-[1100px] -translate-x-1/2 text-center text-[13px] font-bold leading-normal tracking-[2.34px] text-[#b9dfa9]">
            VĂN HÓA &amp; THIÊN NHIÊN
          </p>
          <h2 className="font-phudu absolute left-[720px] top-[96px] w-[1100px] -translate-x-1/2 text-center text-[42px] font-black leading-normal text-[#fffaf3]">
            Đi Cùng EMAN
          </h2>

          <div className="absolute left-[170px] top-[174px] h-[540px] w-[1100px] overflow-hidden rounded-[20px] border border-[#e3d6c2] bg-[#fffaf3]">
            {THEMES.map((theme, idx) => {
              const isActive = theme.id === activeTheme.id;
              const leftOffsets = [-1, 274, 549, 824];
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  style={{
                    left: `${leftOffsets[idx]}px`,
                    backgroundColor: isActive ? theme.color : '#fffaf3',
                  }}
                  className="absolute top-[-1px] flex h-[60px] w-[275px] cursor-pointer items-center justify-center overflow-hidden border border-[#e3d6c2] pt-[3px] outline-none transition-colors"
                >
                  <div
                    className="absolute left-[-1px] top-[-1px] h-[4px] w-[275px]"
                    style={{ backgroundColor: theme.color }}
                  />
                  <span
                    className="font-lexend w-[251px] text-center text-[12px] font-bold leading-normal"
                    style={{ color: isActive ? '#fffaf3' : '#162922' }}
                  >
                    {theme.tabLabel}
                  </span>
                </button>
              );
            })}

            {/* Photo stack */}
            <div
              className="absolute left-[57px] top-[105px] h-[336px] w-[451px] rounded-[12px]"
              style={{ backgroundColor: activeTheme.color }}
            />
            <div className="absolute left-[43px] top-[91px] h-[336px] w-[451px] rounded-[12px]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[12px]"
              >
                <div className="absolute inset-0 rounded-[12px] bg-[#14382c]" />
                <img
                  src={activeTheme.mainPhoto}
                  alt={activeTheme.title}
                  className="absolute size-full max-w-none rounded-[12px] object-cover"
                />
              </div>
            </div>

            <div className="absolute left-[378px] top-[341px] h-[102px] w-[134px] overflow-hidden rounded-[10px] border-[5px] border-[#fffaf3] bg-[#fffaf3]">
              <div className="absolute left-[-5px] top-[-5px] h-[102px] w-[134px]">
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-0 bg-[#14382c]" />
                  <img
                    src={activeTheme.insetPhoto}
                    alt=""
                    className="absolute size-full max-w-none object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="font-lexend absolute left-[43px] top-[445px] w-[327px] text-[11.5px] font-normal leading-[16px] text-[#547064]">
              {activeTheme.caption}
            </p>

            {/* Right text column */}
            <h3
              className="font-phudu absolute left-[540px] top-[87px] w-[515px] text-[30px] font-black leading-normal"
              style={{ color: activeTheme.color }}
            >
              {activeTheme.title}
            </h3>

            <p className="font-lexend absolute left-[540px] top-[135px] w-[515px] text-[15px] font-normal leading-[25px] text-[#2c463c]">
              {activeTheme.description}
            </p>

            {activeTheme.bullets.map((bullet, bIdx) => (
              <p
                key={bullet}
                style={{ top: `${235 + bIdx * 32}px` }}
                className="font-lexend absolute left-[540px] w-[515px] whitespace-pre-wrap text-[14.5px] font-normal leading-[23px] text-[#162922]"
              >
                {`✓  ${bullet}`}
              </p>
            ))}

            {activeTheme.note && (
              <div className="absolute left-[540px] top-[337px] h-[54px] w-[515px] overflow-hidden rounded-[8px] bg-[#efe3d6]">
                <div
                  className="absolute left-0 top-0 h-[54px] w-[4px]"
                  style={{ backgroundColor: activeTheme.color }}
                />
                <p className="font-lexend absolute left-[16px] top-[10px] w-[487px] text-[13.5px] font-medium leading-[18px] text-[#162922]">
                  {activeTheme.note}
                </p>
              </div>
            )}

            {/* Chips */}
            <div
              style={{
                top: `${
                  activeTheme.note
                    ? 405
                    : activeTheme.id === 'culture'
                      ? 345
                      : 377
                }px`,
              }}
              className="absolute left-[540px] flex items-center gap-[10px]"
            >
              {activeTheme.chips.map((chip) => (
                <div
                  key={chip.label}
                  style={{ backgroundColor: activeTheme.chipBg }}
                  className="inline-flex h-[34px] items-center justify-center rounded-[999px] px-[16px]"
                >
                  <span
                    className="font-lexend whitespace-nowrap text-[12.5px] font-semibold leading-none"
                    style={{ color: activeTheme.chipText }}
                  >
                    {chip.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Hành trình (#FFFAF3 · Không nút lọc) */}
      <section id="hanh-trinh" className="relative w-full scroll-mt-[74px] bg-[#fffaf3]">
        <div className="relative mx-auto h-[1150px] w-[1440px] bg-[#fffaf3]">
          <div className="absolute left-[857px] top-[105px] flex h-[38px] w-[297px] items-center justify-center rounded-[9px] bg-[#1d4d3e]">
            <p className="font-lexend whitespace-nowrap text-[15px] font-normal leading-none text-[#fffaf3]">
              Hãy cùng EMAN khám phá Đại Ngàn
            </p>
          </div>
          <p className="font-lexend absolute left-[170px] top-[72px] whitespace-nowrap text-[13px] font-bold leading-normal tracking-[2.34px] text-[#c25b35]">
            DẤU ẤN ĐẠI NGÀN
          </p>
          <h2 className="font-phudu absolute left-[170px] top-[100px] whitespace-nowrap text-[44px] font-black leading-normal text-[#1d4d3e]">
            Hành trình
          </h2>
          <div className="absolute left-[170px] top-[156px] h-[3px] w-[170px] bg-[#1d4d3e]" />

          <div className="pointer-events-none absolute left-[1109px] top-[119px] h-[223px] w-[159px]">
            <img
              src={mascot03}
              alt="Mascot Emando"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>

          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onOpenDestination(dest)}
              style={{ left: `${dest.left}px`, top: `${dest.top}px` }}
              className="absolute block h-[412px] w-[258px] cursor-pointer overflow-hidden rounded-[14px] border border-[#e3d6c2] bg-white text-left"
            >
              <div className="absolute left-[-1px] top-[-1px] h-[256px] w-[258px]">
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-0 bg-[#14382c]" />
                  <img
                    src={dest.photo}
                    alt={dest.title}
                    className="absolute size-full max-w-none object-cover"
                  />
                </div>
              </div>
              <div className="absolute left-[-1px] top-[145px] h-[110px] w-[258px] bg-gradient-to-b from-[rgba(20,56,43,0)] to-[rgba(20,56,43,0.88)]" />
              <p className="font-phudu absolute left-[13px] top-[197px] w-[230px] text-left text-[17px] font-black leading-normal text-[#fffaf3]">
                {dest.nameUpper}
              </p>
              <p className="font-lexend absolute left-[13px] top-[225px] w-[230px] text-left text-[10px] font-semibold leading-normal text-[#b9dfa9]">
                {dest.subtitle}
              </p>
              <div
                className="absolute left-[13px] top-[271px] inline-flex h-[24px] min-w-[78px] items-center justify-center overflow-hidden rounded-[999px] px-[12px]"
                style={{ backgroundColor: dest.tagBg }}
              >
                <span
                  className="font-lexend whitespace-nowrap text-[11px] font-semibold leading-none"
                  style={{ color: dest.tagText }}
                >
                  {dest.tag}
                </span>
              </div>
              <p className="font-lexend absolute left-[13px] top-[307px] w-[230px] text-left text-[13px] font-normal leading-[20px] text-[#2c463c]">
                {dest.cardDescription}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 05 · Sổ ảnh Đắk Lắk (#1D4D3E + Pattern Tây Nguyên) */}
      <section id="so-anh" className="relative w-full scroll-mt-[74px] bg-[#1d4d3e]">
        {/* Full-bleed Vector Pattern Border Top */}
        <div
          className="absolute inset-x-0 top-0 h-[32px] bg-[#1d4d3e]"
          style={{
            backgroundImage: `url(${patternTile})`,
            backgroundRepeat: 'repeat-x',
            backgroundSize: '240px 32px',
            backgroundPosition: 'center top',
          }}
        />
        {/* Full-bleed Vector Pattern Border Bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-[32px] bg-[#1d4d3e]"
          style={{
            backgroundImage: `url(${patternTile})`,
            backgroundRepeat: 'repeat-x',
            backgroundSize: '240px 32px',
            backgroundPosition: 'center top',
          }}
        />

        <div className="relative mx-auto h-[840px] w-[1440px]">
          <p className="font-lexend absolute left-[720px] top-[102px] w-[1100px] -translate-x-1/2 text-center text-[13px] font-bold leading-normal tracking-[2.34px] text-[#b9dfa9]">
            KHUNG HÌNH CỦA ĐẠI NGÀN
          </p>
          <h2 className="font-phudu absolute left-[720px] top-[130px] w-[1100px] -translate-x-1/2 text-center text-[42px] font-black leading-normal text-[#fffaf3]">
            lưu giữ khoảnh khắc
          </h2>

          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.index}
              type="button"
              onClick={() => onOpenLightbox(photo.index)}
              style={{
                left: `${photo.left}px`,
                top: `${photo.top}px`,
                height: `${photo.height}px`,
              }}
              className="absolute block w-[266px] cursor-pointer rounded-[10px]"
              aria-label={photo.title}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[10px]"
              >
                <div className="absolute inset-0 rounded-[10px] bg-[#14382c]" />
                <img
                  src={photo.thumb}
                  alt={photo.title}
                  className="absolute size-full max-w-none rounded-[10px] object-cover"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 06 · Đi để gìn giữ (Full-bleed Pha Line Banner) */}
      <section
        id="di-de-gin-giu"
        className="relative h-[540px] w-full scroll-mt-[74px] overflow-hidden bg-[#fffaf3]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-[calc(50%-37px)] right-0 top-0 min-w-[980px] bg-[#14382c]"
        >
          <img
            src={keepHolakBg}
            alt="Hồ Lắk"
            className="absolute size-full max-w-none object-cover"
          />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 right-[calc(50%+37px)] bg-[#fffaf3]"
        />

        <div className="pointer-events-none absolute left-[calc(50%-776px)] top-0 h-[540px] w-[1477px]">
          <img
            src={keepFade}
            alt=""
            className="absolute inset-0 block size-full max-w-none"
          />
        </div>

        <div className="relative mx-auto h-[540px] w-[1440px]">

          <p className="font-lexend absolute left-[280px] top-[68px] whitespace-nowrap text-[13px] font-bold leading-normal tracking-[2.34px] text-[#c25b35]">
            CAM KẾT ĐẠI NGÀN
          </p>
          <h2 className="font-phudu absolute left-[280px] top-[96px] whitespace-nowrap text-[46px] font-black leading-normal text-[#1d4d3e]">
            Đi để gìn giữ
          </h2>
          <p className="font-lexend absolute left-[280px] top-[158px] w-[489px] text-[15.5px] font-normal leading-[25px] text-[#547064]">
            Mỗi chuyến đi cùng Emando bắt đầu từ sự tôn trọng thiên nhiên, muôn loài và nhịp sống bản địa.
          </p>

          {/* Check badges behind mascot exactly per Figma layer order */}
          {[234, 294, 354, 414].map((checkTop) => (
            <div
              key={checkTop}
              style={{ top: `${checkTop}px` }}
              className="absolute left-[170px] size-[24px] overflow-hidden rounded-[999px] bg-[#1d4d3e]"
            >
              <span className="font-lexend absolute left-[6px] top-[4px] whitespace-nowrap text-[13px] font-bold leading-normal text-[#fffaf3]">
                ✓
              </span>
            </div>
          ))}

          <p className="font-lexend absolute left-[293px] top-[232px] h-[26px] w-[468px] text-[15px] font-normal leading-[24px] text-[#162922]">
            Đừng quá ồn ào để tránh xáo trộn mọi thứ bạn nhé
          </p>
          <p className="font-lexend absolute left-[293px] top-[281px] w-[468px] text-[15px] font-normal leading-[24px] text-[#162922]">
            Không tham gia các hoạt động cưỡi voi hay khai thác động vật hoang dã.
          </p>
          <p className="font-lexend absolute left-[293px] top-[352px] w-[510px] text-[15px] font-normal leading-[24px] text-[#162922]">
            {'Không tự ý tách đoàn để tránh lầm đường lạc lối '}
          </p>
          <p className="font-lexend absolute left-[293px] top-[405px] w-[463px] text-[15px] font-normal leading-[24px] text-[#162922]">
            Đừng để lại gì ở rừng hay buôn làng ngoài dấu chân của bạn
          </p>

          <div className="pointer-events-none absolute left-[26px] top-[134px] h-[356px] w-[254px]">
            <img
              src={mascot04}
              alt="Mascot Emando"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>

          <div className="absolute left-[282px] top-[241px] size-[9px]">
            <img
              src={dot1}
              alt=""
              className="absolute inset-0 block size-full max-w-none"
            />
          </div>
          <div className="absolute left-[282px] top-[290px] size-[9px]">
            <img
              src={dot2}
              alt=""
              className="absolute inset-0 block size-full max-w-none"
            />
          </div>
          <div className="absolute left-[282px] top-[361px] size-[9px]">
            <img
              src={dot2}
              alt=""
              className="absolute inset-0 block size-full max-w-none"
            />
          </div>
          <div className="absolute left-[282px] top-[414px] size-[9px]">
            <img
              src={dot2}
              alt=""
              className="absolute inset-0 block size-full max-w-none"
            />
          </div>
        </div>
      </section>

      {/* 07 · Đồng hành cùng Eman (#1D4D3E) */}
      <section id="dong-hanh" className="relative w-full scroll-mt-[74px] bg-[#1d4d3e]">
        <div className="relative mx-auto h-[680px] w-[1440px] bg-[#1d4d3e]">
          <p className="font-lexend absolute left-[170px] top-[68px] whitespace-nowrap text-[13px] font-bold leading-normal tracking-[2.34px] text-[#b9dfa9]">
            KẾT NỐI HÀNH TRÌNH
          </p>
          <h2 className="font-phudu absolute left-[170px] top-[96px] whitespace-nowrap text-[40px] font-black leading-normal text-[#fffaf3]">
            Hãy để đại ngàn dẫn lối
          </h2>

          {/* Policies Card (#FFFAF3) */}
          <div className="absolute left-[170px] top-[162px] h-[314px] w-[620px] overflow-hidden rounded-[18px] bg-[#fffaf3]">
            <p className="font-lexend absolute left-[26px] top-[28px] w-[210px] text-[13.5px] font-bold leading-normal text-[#1d4d3e]">
              / CHỌN THEO CHỦ ĐỀ
            </p>
            <p className="font-lexend absolute left-[246px] top-[24px] w-[348px] whitespace-pre-wrap text-[14px] font-normal leading-[21px] text-[#2c463c]">
              {'•  Kết hợp nhiều chủ đề trong một chuyến đi'}
            </p>
            <div className="absolute left-[26px] top-[82px] h-px w-[568px] bg-[#e3d6c2]" />

            <p className="font-lexend absolute left-[26px] top-[100px] w-[210px] text-[13.5px] font-bold leading-normal text-[#1d4d3e]">
              / LỊCH TRÌNH RIÊNG
            </p>
            <p className="font-lexend absolute left-[246px] top-[96px] w-[348px] whitespace-pre-wrap text-[14px] font-normal leading-[21px] text-[#2c463c]">
              {'•  Lịch trình và chi phí trao đổi sau khi nhận '}
              <br aria-hidden />
              {'    mong muốn'}
            </p>
            <div className="absolute left-[26px] top-[154px] h-px w-[568px] bg-[#e3d6c2]" />

            <p className="font-lexend absolute left-[26px] top-[172px] w-[210px] text-[13.5px] font-bold leading-normal text-[#1d4d3e]">
              / NHÓM NHỎ
            </p>
            <p className="font-lexend absolute left-[246px] top-[168px] w-[348px] whitespace-pre-wrap text-[14px] font-normal leading-[21px] text-[#2c463c]">
              {'•  Phù hợp đi một mình, đi đôi hoặc nhóm bạn'}
            </p>
            <div className="absolute left-[26px] top-[226px] h-px w-[568px] bg-[#e3d6c2]" />

            <p className="font-lexend absolute left-[26px] top-[244px] w-[210px] text-[13.5px] font-bold leading-normal text-[#1d4d3e]">
              / NGƯỜI ĐỊA PHƯƠNG
            </p>
            <p className="font-lexend absolute left-[246px] top-[240px] w-[348px] whitespace-pre-wrap text-[14px] font-normal leading-[21px] text-[#2c463c]">
              {'•  Hướng tới đồng hành cùng người dẫn đường '}
              <br aria-hidden />
              {'   bản địa'}
            </p>
          </div>

          {/* Form · Đồng hành cùng Eman */}
          <div className="absolute left-[826px] top-[68px] h-[548px] w-[444px] overflow-hidden rounded-[20px] bg-[#fffaf3]">
            {formSubmitted ? (
              <div className="relative h-full w-full">
                <h3 className="font-phudu absolute left-[30px] top-[28px] whitespace-nowrap text-[28px] font-black leading-normal text-[#1d4d3e]">
                  Đồng hành cùng Eman
                </h3>
                <div className="absolute left-[165px] top-[104px] h-[154px] w-[114px]">
                  <img
                    src={mascotEman}
                    alt="Mascot Êman"
                    className="size-full object-contain"
                  />
                </div>
                <div className="absolute left-[30px] top-[284px] w-[384px] rounded-[12px] border-[1.5px] border-[#4b7c59] bg-[#e6f4ea] p-[18px]">
                  <p className="font-lexend mb-1 text-[13.5px] font-medium leading-[21px] text-[#1d4d3e]">
                    {'✓  Cảm ơn bạn đã Đồng hành cùng Eman!'}
                  </p>
                  <p className="font-lexend text-[13.5px] font-medium leading-[21px] text-[#1d4d3e]">
                    Đội ngũ Emando đã nhận thông tin và sẽ liên hệ tư vấn lịch trình trong 24 giờ.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFullName('');
                    setContact('');
                    setSelectedTopics([]);
                    setSelectedDest('');
                    setNotes('');
                  }}
                  className="font-lexend absolute left-[30px] top-[468px] h-[50px] w-[384px] cursor-pointer rounded-[999px] bg-[#1d4d3e] text-[15px] font-bold text-[#fffaf3]"
                >
                  Gửi thông tin khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative h-full w-full">
                <h3 className="font-phudu absolute left-[30px] top-[28px] whitespace-nowrap text-[28px] font-black leading-normal text-[#1d4d3e]">
                  Đồng hành cùng Eman
                </h3>

                {/* Input / Họ & Tên */}
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (formError) setFormError(false);
                  }}
                  placeholder={formError && !fullName.trim() ? 'Họ & Tên *' : 'Họ & Tên'}
                  className={`font-lexend absolute left-[30px] top-[82px] h-[44px] w-[384px] rounded-[8px] px-[13px] text-[14px] outline-none ${
                    formError && !fullName.trim()
                      ? 'border-[1.5px] border-[#c93b32] bg-[#fdeceb] text-[#c93b32] placeholder:text-[#c93b32]'
                      : 'border border-[#e3d6c2] bg-white text-[#162922] placeholder:text-[#6e7b75] focus:border-[#1d4d3e]'
                  }`}
                />

                {/* Input / Liên hệ */}
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (formError) setFormError(false);
                  }}
                  placeholder={
                    formError && !contact.trim()
                      ? 'Số điện thoại hoặc email *'
                      : 'Số điện thoại hoặc email'
                  }
                  className={`font-lexend absolute left-[30px] top-[140px] h-[44px] w-[384px] rounded-[8px] px-[13px] text-[14px] outline-none ${
                    formError && !contact.trim()
                      ? 'border-[1.5px] border-[#c93b32] bg-[#fdeceb] text-[#c93b32] placeholder:text-[#c93b32]'
                      : 'border border-[#e3d6c2] bg-white text-[#162922] placeholder:text-[#6e7b75] focus:border-[#1d4d3e]'
                  }`}
                />

                {/* Chủ đề quan tâm */}
                <div className="absolute left-[30px] top-[198px] h-[88px] w-[384px] overflow-hidden rounded-[8px] border border-[#e3d6c2] bg-white">
                  <p className="font-lexend absolute left-[13px] top-[9px] whitespace-nowrap text-[12px] font-semibold leading-normal text-[#547064]">
                    Chủ đề quan tâm
                  </p>
                  {FORM_TOPICS.map((topic, idx) => {
                    const checked = selectedTopics.includes(topic);
                    const coords = [
                      { left: 13, top: 33 },
                      { left: 195, top: 33 },
                      { left: 13, top: 59 },
                      { left: 195, top: 59 },
                    ][idx];
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        style={{
                          left: `${coords.left}px`,
                          top: `${coords.top}px`,
                        }}
                        className="absolute flex h-[26px] w-[146px] cursor-pointer items-center gap-[8px]"
                      >
                        <div
                          className={`relative flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border-[1.5px] border-solid ${
                            checked
                              ? 'border-[#1d4d3e] bg-[#1d4d3e]'
                              : 'border-[#8f8271] bg-white'
                          }`}
                        >
                          {checked && (
                            <img
                              src={checkboxTick}
                              alt=""
                              className="size-[12px]"
                            />
                          )}
                        </div>
                        <span
                          className={`font-lexend whitespace-nowrap text-left text-[13px] leading-normal ${
                            checked
                              ? 'font-medium text-[#1d4d3e]'
                              : 'font-normal text-[#162922]'
                          }`}
                        >
                          {topic}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Select / Điểm đến */}
                <div className="absolute left-[30px] top-[300px] z-20 w-[384px]">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className={`font-lexend flex h-[44px] w-[384px] cursor-pointer items-center justify-between rounded-[8px] px-[13px] text-left text-[14px] ${
                      dropdownOpen
                        ? 'border-[1.5px] border-[#1d4d3e] bg-white font-medium text-[#1d4d3e]'
                        : 'border border-[#e3d6c2] bg-white font-normal'
                    }`}
                  >
                    <span
                      className={
                        dropdownOpen
                          ? 'text-[#1d4d3e]'
                          : effectiveDest
                            ? 'text-[#162922]'
                            : 'text-[#6e7b75]'
                      }
                    >
                      {dropdownOpen
                        ? 'Chọn điểm đến muốn ghé'
                        : effectiveDest || 'Điểm đến muốn ghé (không bắt buộc)'}
                    </span>
                    <span className="text-[12px] text-[#547064]">
                      {dropdownOpen ? '▴' : '▾'}
                    </span>
                  </button>

                  {dropdownOpen && (
                    <div className="mt-[4px] flex h-[168px] w-[384px] flex-col overflow-hidden rounded-[10px] border-[1.2px] border-[#1d4d3e] bg-[#fffaf3] shadow-[0px_10px_24px_0px_rgba(15,38,26,0.18)]">
                      {FORM_DESTINATION_OPTIONS.map((option) => {
                        const isSelected = effectiveDest === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setSelectedDest(option);
                              setDropdownOpen(false);
                            }}
                            className={`font-lexend flex h-[42px] w-full shrink-0 cursor-pointer items-center px-[14px] text-left text-[13.5px] transition-colors ${
                              isSelected
                                ? 'bg-[#eef3e1] font-medium text-[#1d4d3e]'
                                : 'bg-[#fffaf3] font-normal text-[#162922] hover:bg-[#eef3e1]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Textarea / Ghi chú */}
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Bạn muốn chuyến đi như thế nào?"
                  className="font-lexend absolute left-[30px] top-[358px] h-[92px] w-[384px] resize-none rounded-[8px] border border-[#e3d6c2] bg-white p-[13px] text-[14px] text-[#162922] outline-none placeholder:text-[#6e7b75] focus:border-[#1d4d3e]"
                />

                {formError && (
                  <p className="font-lexend absolute left-[30px] top-[450px] w-[384px] text-[11.5px] font-medium text-[#c93b32]">
                    ⚠ Vui lòng điền họ tên và cách liên hệ để Đồng hành cùng Eman.
                  </p>
                )}

                <button
                  type="submit"
                  className="font-lexend absolute left-[30px] top-[468px] flex h-[50px] w-[384px] cursor-pointer items-center justify-center overflow-hidden rounded-[999px] border-0 bg-[#1d4d3e] text-[15px] font-bold leading-none text-[#fffaf3] outline-none transition-colors hover:bg-[#14382c]"
                >
                  Đồng hành cùng Eman
                </button>
              </form>
            )}
          </div>

          {/* Lưu ý · Thông tin chuyến đi */}
          <div className="absolute left-[170px] top-[496px] flex w-[620px] items-center gap-[20px] overflow-hidden">
            <div className="relative h-[130px] w-[96px] shrink-0">
              <img
                src={mascotEman}
                alt="Mascot Êman"
                className="absolute inset-0 size-full max-w-none object-contain pointer-events-none"
              />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[8px] overflow-hidden">
              <p className="font-lexend whitespace-nowrap text-[12.5px] font-bold leading-normal tracking-[1.25px] text-[#b9dfa9]">
                LƯU Ý
              </p>
              <div className="font-lexend text-[13.5px] font-normal leading-[22px] text-[rgba(255,250,243,0.9)]">
                <p className="mb-0">
                  • Lịch trình và chi phí được thiết kế riêng theo mùa, thời tiết và nhịp đi của nhóm bạn.
                </p>
                <p className="m-0">
                  • Đội ngũ Emando sẽ liên hệ cho bạn trong vòng 24h sau khi nhận thông tin — hoàn toàn miễn phí tư vấn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 · Câu Hỏi Thường Gặp (#FFFAF3) */}
      <section id="faq" className="relative w-full scroll-mt-[74px] bg-[#fffaf3]">
        <div className="relative mx-auto h-[520px] w-[1440px] bg-[#fffaf3]">
          <p className="font-lexend absolute left-[190px] top-[62px] whitespace-nowrap text-[13px] font-bold leading-normal tracking-[2.34px] text-[#c25b35]">
            GIẢI ĐÁP NHANH
          </p>
          <h2 className="font-phudu absolute left-[190px] top-[90px] whitespace-nowrap text-[40px] font-black leading-normal text-[#1d4d3e]">
            Câu Hỏi Thường Gặp
          </h2>
          <div className="absolute left-[190px] top-[144px] h-[3px] w-[240px] bg-[#1d4d3e]" />

          <p className="font-lexend absolute left-[190px] top-[178px] w-[1060px] whitespace-pre-wrap text-[17px] font-semibold leading-normal text-[#1d4d3e]">
            {'–   Tôi có thể kết hợp nhiều chủ đề trong một chuyến không?'}
          </p>
          <p className="font-lexend absolute left-[218px] top-[214px] w-[1020px] text-[14.5px] font-normal leading-[24px] text-[#2c463c]">
            Tất nhiên rồi, bạn có thể đi tới nhiều điểm đến thuộc hơn một chủ đề, ví dụ Yok Đôn vừa là rừng khộp để hòa mình vào thiên nhiên, vừa là nơi tìm hiểu bảo tồn voi. Hồ Lắk kết hợp được thiên nhiên và văn hóa bản địa. Quan trọng là bạn có đủ sức không thôi hihi!
          </p>
          <div className="absolute left-[190px] top-[286px] h-px w-[1060px] bg-[#e3d6c2]" />

          <p className="font-lexend absolute left-[190px] top-[308px] w-[1060px] whitespace-pre-wrap text-[17px] font-medium leading-normal text-[#162922]">
            {'+   Chủ đề bảo tồn voi có cưỡi voi hay chắc chắn gặp voi không?'}
          </p>
          <div className="absolute left-[190px] top-[352px] h-px w-[1060px] bg-[#e3d6c2]" />

          <p className="font-lexend absolute left-[190px] top-[374px] w-[1060px] whitespace-pre-wrap text-[17px] font-medium leading-normal text-[#162922]">
            {'+  Địa điểm trong ảnh là ở đâu?'}
          </p>
          <div className="absolute left-[190px] top-[418px] h-px w-[1060px] bg-[#e3d6c2]" />

          <p className="font-lexend absolute left-[190px] top-[440px] w-[1060px] whitespace-pre-wrap text-[17px] font-medium leading-normal text-[#162922]">
            {'+   Khi nào có lịch trình và chi phí cụ thể?'}
          </p>
          <div className="absolute left-[190px] top-[484px] h-px w-[1060px] bg-[#e3d6c2]" />

          <div className="pointer-events-none absolute left-[1206px] top-[189px] h-[327px] w-[234px]">
            <img
              src={mascot05}
              alt="Mascot Emando"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>
        </div>
      </section>

      {/* 09 · Footer (#1D4D3E + Pattern Tây Nguyên) */}
      <footer className="relative w-full bg-[#1d4d3e]">
        {/* Full-bleed Vector Pattern Border Top */}
        <div
          className="absolute inset-x-0 top-0 h-[32px] bg-[#1d4d3e]"
          style={{
            backgroundImage: `url(${footerPatternTile})`,
            backgroundRepeat: 'repeat-x',
            backgroundSize: '240px 32px',
            backgroundPosition: 'center top',
          }}
        />

        <div className="relative mx-auto h-[380px] w-[1440px]">

          <div className="absolute left-[170px] top-[109px] size-[41px] rounded-[8px] bg-[#d9d9d9]" />
          <div className="absolute left-[174px] top-[115px] h-[30px] w-[33px]">
            <img
              src={footerLogo}
              alt="Emando"
              className="absolute inset-0 size-full max-w-none object-cover pointer-events-none"
            />
          </div>

          <p className="font-lexend absolute left-[170px] top-[160px] w-[250px] text-[13.5px] font-normal leading-[22px] text-[rgba(255,250,243,0.9)]">
            Hướng Về Đại Ngàn. Sổ tay khám phá Đắk Lắk theo chủ đề, văn minh và có trách nhiệm.
          </p>

          <p className="font-lexend absolute left-[466px] top-[117px] whitespace-nowrap text-[14px] font-bold leading-normal text-[#b9dfa9]">
            CHỦ ĐỀ
          </p>
          <div className="font-lexend absolute left-[466px] top-[142px] w-[220px] text-[13.5px] font-normal leading-[28px] text-[rgba(255,250,243,0.9)]">
            <p className="mb-0">Hòa mình vào thiên nhiên</p>
            <p className="mb-0">Bảo tồn voi</p>
            <p className="mb-0">Bảo tồn thiên nhiên</p>
            <p className="m-0">Văn hóa bản địa</p>
          </div>

          <p className="font-lexend absolute left-[730px] top-[117px] whitespace-nowrap text-[14px] font-bold leading-normal text-[#b9dfa9]">
            HÀNH TRÌNH
          </p>
          <div className="font-lexend absolute left-[730px] top-[142px] w-[220px] text-[13.5px] font-normal leading-[28px] text-[rgba(255,250,243,0.9)]">
            <p className="mb-0">Vườn Quốc Gia Yok Đôn</p>
            <p className="mb-0">Buôn Ako Dhong</p>
            <p className="mb-0">Thác Dray Nur · Hồ Lắk</p>
            <p className="m-0">Chư Yang Sin · PalSol</p>
          </div>

          <p className="font-lexend absolute left-[990px] top-[117px] whitespace-nowrap text-[14px] font-bold leading-normal text-[#b9dfa9]">
            NGUỒN ẢNH
          </p>
          <p className="font-lexend absolute left-[990px] top-[142px] w-[280px] text-[13.5px] font-normal leading-[22px] text-[rgba(255,250,243,0.9)]">
            {'Ảnh thực tế có giấy phép Creative Commons (Wikimedia Commons & Flickr), ghi đầy đủ tác giả và liên kết gốc.'}
          </p>

          <div className="absolute left-[170px] top-[316px] h-px w-[1100px] bg-[rgba(255,250,243,0.18)]" />
        </div>
      </footer>
    </div>
  );
}
