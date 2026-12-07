import { useState } from 'react';
import {
  DESTINATIONS,
  DestinationItem,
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
import patternTile from '../assets/pattern-tile.svg';
import footerPatternTile from '../assets/footer-pattern-tile.svg';
import footerLogo from '../assets/footer-logo.png';
import keepHolakBg from '../assets/keep-holak-bg.png';
import mascotEman from '../assets/mascot-eman.png';
import checkboxTick from '../assets/checkbox-tick.svg';

interface MobileLandingProps {
  activeThemeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  onOpenDestination: (dest: DestinationItem) => void;
  onOpenLightbox: (index: number) => void;
}

export function MobileLanding({
  activeThemeId,
  onSelectTheme,
  onOpenDestination,
  onOpenLightbox,
}: MobileLandingProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const activeTheme = THEMES.find((t) => t.id === activeThemeId) ?? THEMES[1];

  const scrollTo = (id: string) => {
    setMenuOpen(false);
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
    <div className="block w-full bg-[#fffaf3] pb-[66px] md:hidden">
      {/* 00 · Header Mobile (49:726) */}
      <header className="sticky top-0 z-40 border-b border-[#e3d6c2] bg-[#fffaf3]">
        <div className="relative mx-auto flex h-[60px] max-w-[390px] items-center justify-between px-[16px]">
          <button
            type="button"
            onClick={() => scrollTo('m-tay-nguyen')}
            className="ml-[10px] block h-[32px] w-[36px] cursor-pointer"
            aria-label="Emando"
          >
            <img
              src={logoEmando}
              alt="Logo Emando"
              className="size-full object-cover"
            />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            className="flex h-[36px] w-[40px] cursor-pointer flex-col items-center justify-center gap-[5.5px] rounded-[8px] bg-[#fffaf3]"
          >
            {menuOpen ? (
              <span className="font-lexend text-[26px] leading-none text-[#1d4d3e]">
                ×
              </span>
            ) : (
              <>
                <span className="block h-[2.5px] w-[24px] bg-[#1d4d3e]" />
                <span className="block h-[2.5px] w-[24px] bg-[#1d4d3e]" />
                <span className="block h-[2.5px] w-[24px] bg-[#1d4d3e]" />
              </>
            )}
          </button>
        </div>

        {/* Dropdown menu (65:12) */}
        {menuOpen && (
          <div className="border-t border-[#e3d6c2] bg-[#fffaf3] px-[24px] pb-[20px] pt-[8px]">
            {[
              { label: 'Tổng quan', target: 'm-tong-quan' },
              { label: 'Chủ đề', target: 'm-chu-de' },
              { label: 'Hành trình', target: 'm-hanh-trinh' },
              { label: 'Sổ ảnh', target: 'm-so-anh' },
              { label: 'Đi để gìn giữ', target: 'm-di-de-gin-giu' },
              { label: 'Hỏi đáp', target: 'm-faq' },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollTo(item.target)}
                className="font-lexend flex h-[48px] w-full cursor-pointer items-center border-b border-[#e3d6c2] text-left text-[15px] font-medium text-[#162922]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo('m-dong-hanh')}
              className="font-lexend mt-[14px] h-[48px] w-full cursor-pointer rounded-full bg-[#1d4d3e] text-[14.5px] font-semibold text-[#fffaf3]"
            >
              Đồng hành cùng Eman
            </button>
          </div>
        )}
      </header>

      {/* 01 · Hero Mobile (49:733) */}
      <section
        id="m-tay-nguyen"
        className="relative h-[540px] w-full overflow-hidden bg-[#14382c]"
      >
        <img
          src={heroElephant}
          alt="Voi trong rừng đại ngàn"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(18, 48, 38, 0.28) 0%, rgba(18, 48, 38, 0.72) 100%)',
          }}
        />
        <div className="relative mx-auto h-full max-w-[390px] px-[20px]">
          <div className="absolute left-[14px] top-[342px] h-[48px] w-[280px] overflow-hidden">
            <img
              src={characterEmando}
              alt="EMANDO"
              className="absolute left-[-43.88%] top-[-35.22%] h-[242.06%] w-[177.51%] max-w-none"
            />
          </div>
          <p className="font-phudu absolute left-[20px] top-[400px] text-[20px] font-semibold text-[#fffaf3]">
            Hướng về đại ngàn
          </p>
          <button
            type="button"
            onClick={() => scrollTo('m-hanh-trinh')}
            className="font-lexend absolute left-[20px] top-[448px] h-[42px] w-[174px] cursor-pointer rounded-full bg-[#fffaf3] text-[13px] font-semibold text-[#1d4d3e]"
          >
            Khám phá hành trình
          </button>
        </div>
      </section>

      {/* 02 · Tổng quan Mobile (49:748) */}
      <section id="m-tong-quan" className="w-full bg-[#fffaf3] pb-[32px]">
        <div className="relative h-[300px] w-full overflow-hidden bg-[#14382c]">
          <img
            src={overviewDraynur}
            alt="Thác Dray Nur"
            className="size-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(255, 250, 243, 0) 50%, rgb(255, 250, 243) 100%)',
            }}
          />
        </div>
        <div className="mx-auto max-w-[390px] px-[20px]">
          <p className="font-lexend text-[11px] font-bold tracking-[1.8px] text-[#c25b35]">
            KHÁM PHÁ ĐẮK LẮK
          </p>
          <h2 className="font-phudu mt-[6px] text-[30px] font-black leading-[34px] text-[#1d4d3e]">
            Một vùng đất, nhiều cách bước vào
          </h2>
          <p className="font-lexend mt-[12px] text-[14px] leading-[22px] text-[#2c463c]">
            Emando gom tám điểm đến Đắk Lắk thành bốn chủ đề để bạn chọn cách bắt đầu hành trình hướng về đại ngàn.
          </p>

          <div className="relative mt-[22px] border-y border-[#dfd3bf] py-[14px]">
            <div className="grid grid-cols-2 gap-y-[16px]">
              <div className="px-[10px]">
                <p className="font-lexend text-[11.5px] text-[#547064]">Khu vực</p>
                <p className="font-phudu text-[18px] font-bold text-[#1d4d3e]">
                  Đắk Lắk
                </p>
              </div>
              <div className="px-[10px] pl-[26px]">
                <p className="font-lexend text-[11.5px] text-[#547064]">Chủ đề</p>
                <p className="font-phudu text-[18px] font-bold text-[#1d4d3e]">
                  4 chủ đề
                </p>
              </div>
              <div className="px-[10px]">
                <p className="font-lexend text-[11.5px] text-[#547064]">Điểm đến</p>
                <p className="font-phudu text-[18px] font-bold text-[#1d4d3e]">
                  8 điểm đến
                </p>
              </div>
              <div className="px-[10px] pl-[26px]">
                <p className="font-lexend text-[11.5px] text-[#547064]">Lịch trình</p>
                <p className="font-phudu text-[18px] font-bold text-[#1d4d3e]">
                  Đang cập nhật
                </p>
              </div>
            </div>
            <img
              src={mascot02}
              alt=""
              className="pointer-events-none absolute left-1/2 top-1/2 h-[116px] w-[83px] -translate-x-1/2 -translate-y-1/2 object-contain"
            />
          </div>
        </div>
      </section>

      {/* 03 · Bốn chủ đề Mobile (49:765) */}
      <section id="m-chu-de" className="w-full bg-[#1d4d3e] py-[38px]">
        <div className="mx-auto max-w-[390px] px-[16px]">
          <p className="font-lexend px-[4px] text-[11px] font-bold tracking-[1.8px] text-[#b9dfa9]">
            VĂN HÓA &amp; THIÊN NHIÊN
          </p>
          <h2 className="font-phudu px-[4px] pt-[6px] text-[30px] font-black text-[#fffaf3]">
            Đi cùng eman
          </h2>

          <div className="mt-[20px] overflow-hidden rounded-[16px] border border-[#e3d6c2] bg-[#fffaf3]">
            <div className="grid grid-cols-2">
              {THEMES.map((theme) => {
                const isActive = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectTheme(theme.id)}
                    style={{
                      backgroundColor: isActive ? theme.color : '#fffaf3',
                      color: isActive ? '#fffaf3' : '#162922',
                      borderTop: `3px solid ${theme.color}`,
                    }}
                    className="font-lexend h-[44px] cursor-pointer border-b border-r border-[#e3d6c2] text-[11px] font-bold"
                  >
                    {theme.mobileTabLabel}
                  </button>
                );
              })}
            </div>

            <div className="p-[16px]">
              <div className="h-[198px] w-full overflow-hidden rounded-[10px] bg-[#14382c]">
                <img
                  src={activeTheme.mainPhoto}
                  alt={activeTheme.title}
                  className="size-full object-cover"
                />
              </div>

              <h3
                className="font-phudu mt-[16px] text-[24px] font-black"
                style={{ color: activeTheme.color }}
              >
                {activeTheme.title}
              </h3>

              <p className="font-lexend mt-[8px] text-[13.5px] leading-[21px] text-[#2c463c]">
                {activeTheme.description}
              </p>

              <div className="font-lexend mt-[10px] space-y-1 text-[13px] leading-[20px] text-[#162922]">
                {activeTheme.bullets.map((bullet) => (
                  <p key={bullet}>✓ {bullet}</p>
                ))}
              </div>

              {activeTheme.mobileNote && (
                <div className="font-lexend mt-[14px] rounded-[8px] border-l-4 border-[#3a2619] bg-[#efe3d6] px-[12px] py-[11px] text-[12px] font-medium text-[#162922]">
                  {activeTheme.mobileNote}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Hành trình Mobile (49:782) */}
      <section id="m-hanh-trinh" className="w-full bg-[#fffaf3] py-[40px]">
        <div className="mx-auto max-w-[390px] px-[16px]">
          <p className="font-lexend text-[11px] font-bold tracking-[1.8px] text-[#c25b35]">
            DẤU ẤN ĐẠI NGÀN
          </p>
          <h2 className="font-phudu mt-[6px] text-[32px] font-black text-[#1d4d3e]">
            Hành trình
          </h2>

          <div className="mt-[20px] grid grid-cols-2 gap-[12px]">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => onOpenDestination(dest)}
                className="h-[170px] cursor-pointer overflow-hidden rounded-[12px] border border-[#e3d6c2] bg-white text-left"
              >
                <div className="h-[124px] w-full bg-[#14382c]">
                  <img
                    src={dest.photo}
                    alt={dest.title}
                    className="size-full object-cover"
                  />
                </div>
                <p className="font-lexend truncate px-[10px] pt-[10px] text-[12px] font-bold text-[#1d4d3e]">
                  {dest.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · Sổ ảnh Mobile (50:2787) */}
      <section id="m-so-anh" className="w-full bg-[#1d4d3e]">
        <div className="flex h-[26px] w-full overflow-hidden">
          <img src={patternTile} alt="" className="h-[26px] w-1/2 object-cover" />
          <img src={patternTile} alt="" className="h-[26px] w-1/2 object-cover" />
        </div>
        <div className="mx-auto max-w-[390px] px-[16px] py-[38px]">
          <h2 className="font-phudu text-center text-[28px] font-black text-[#fffaf3]">
            LƯU GIỮ KHOẢNH KHẮC
          </h2>
          <div className="mt-[18px] grid grid-cols-2 gap-[10px]">
            {GALLERY_PHOTOS.slice(0, 6).map((photo) => (
              <button
                key={photo.index}
                type="button"
                onClick={() => onOpenLightbox(photo.index)}
                className="h-[106px] w-full cursor-pointer overflow-hidden rounded-[8px] bg-[#14382c]"
              >
                <img
                  src={photo.thumb}
                  alt={photo.title}
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex h-[26px] w-full overflow-hidden">
          <img src={patternTile} alt="" className="h-[26px] w-1/2 object-cover" />
          <img src={patternTile} alt="" className="h-[26px] w-1/2 object-cover" />
        </div>
      </section>

      {/* 06 · Đi để gìn giữ Mobile (49:819) */}
      <section id="m-di-de-gin-giu" className="w-full bg-[#fffaf3] pb-[36px]">
        <div className="relative h-[220px] w-full overflow-hidden bg-[#14382c]">
          <img
            src={keepHolakBg}
            alt="Hồ Lắk"
            className="size-full object-cover"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[110px]"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(255, 250, 243, 0) 0%, rgb(255, 250, 243) 100%)',
            }}
          />
        </div>
        <div className="mx-auto max-w-[390px] px-[20px]">
          <p className="font-lexend mt-[8px] text-[11px] font-bold tracking-[1.8px] text-[#c25b35]">
            CAM KẾT ĐẠI NGÀN
          </p>
          <h2 className="font-phudu mt-[6px] text-[34px] font-black text-[#1d4d3e]">
            Đi để gìn giữ
          </h2>
          <div className="font-lexend mt-[14px] space-y-2 text-[14px] leading-[22px] text-[#162922]">
            <p>✓ Chỉ để lại dấu chân</p>
            <p>✓ Không quá ồn ào hay xáo trộn mọi thứ</p>
            <p>✓ Không tách đoàn, tránh lầm đường lạc lối</p>
            <p>✓ Không cưỡi voi hay khai thác động vật hoang dã.</p>
          </div>
        </div>
      </section>

      {/* 07 · Đồng hành cùng Eman Mobile (49:825) */}
      <section id="m-dong-hanh" className="w-full bg-[#1d4d3e] py-[36px]">
        <div className="mx-auto max-w-[390px] px-[16px]">
          <h2 className="font-phudu px-[4px] text-[28px] font-black text-[#fffaf3]">
            Hãy để đại ngàn dẫn lối
          </h2>

          <div className="mt-[20px] rounded-[18px] bg-[#fffaf3] p-[20px]">
            {formSubmitted ? (
              <div className="flex flex-col items-center py-[12px] text-center">
                <img
                  src={mascotEman}
                  alt="Mascot Êman"
                  className="h-[140px] w-[104px] object-contain"
                />
                <h3 className="font-phudu mt-[16px] text-[22px] font-black text-[#1d4d3e]">
                  Cảm ơn bạn đã Đồng hành cùng Eman!
                </h3>
                <div className="font-lexend mt-[16px] rounded-[10px] border border-[#4b7c59] bg-[#e6f4ea] p-[14px] text-left text-[13px] leading-[20px] text-[#1d4d3e]">
                  ✓ Thông tin của bạn đã được ghi nhận. Emando sẽ liên hệ tư vấn lịch trình &amp; chi phí trong 24 giờ.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-[12px]">
                <h3 className="font-phudu text-[24px] font-black text-[#1d4d3e]">
                  Đồng hành cùng Eman
                </h3>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (formError) setFormError(false);
                  }}
                  placeholder="Họ & Tên"
                  className={`font-lexend h-[42px] w-full rounded-[8px] px-[12px] text-[13.5px] outline-none ${
                    formError && !fullName.trim()
                      ? 'border-[1.5px] border-[#c93b32] bg-[#fdeceb] text-[#c93b32]'
                      : 'border border-[#e3d6c2] bg-white text-[#162922]'
                  }`}
                />
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (formError) setFormError(false);
                  }}
                  placeholder="Số điện thoại hoặc email"
                  className={`font-lexend h-[42px] w-full rounded-[8px] px-[12px] text-[13.5px] outline-none ${
                    formError && !contact.trim()
                      ? 'border-[1.5px] border-[#c93b32] bg-[#fdeceb] text-[#c93b32]'
                      : 'border border-[#e3d6c2] bg-white text-[#162922]'
                  }`}
                />

                <div className="grid grid-cols-2 gap-y-[6px] rounded-[8px] border border-[#e3d6c2] bg-white p-[10px]">
                  {FORM_TOPICS.map((topic) => {
                    const checked = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        className="flex cursor-pointer items-center gap-[8px]"
                      >
                        <div
                          className={`flex size-[16px] shrink-0 items-center justify-center rounded-[4px] border-[1.5px] ${
                            checked
                              ? 'border-[#1d4d3e] bg-[#1d4d3e]'
                              : 'border-[#8f8271] bg-white'
                          }`}
                        >
                          {checked && (
                            <img src={checkboxTick} alt="" className="size-[10px]" />
                          )}
                        </div>
                        <span className="font-lexend text-[12.5px] text-[#162922]">
                          {topic}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Bạn muốn chuyến đi như thế nào?"
                  className="font-lexend h-[108px] w-full resize-none rounded-[8px] border border-[#e3d6c2] bg-white p-[12px] text-[13.5px] text-[#162922] outline-none"
                />

                {formError && (
                  <p className="font-lexend text-[12px] text-[#c93b32]">
                    ⚠ Vui lòng điền họ tên và cách liên hệ.
                  </p>
                )}

                <button
                  type="submit"
                  className="font-lexend h-[48px] w-full cursor-pointer rounded-full bg-[#1d4d3e] text-[14.5px] font-bold text-[#fffaf3]"
                >
                  Đồng hành cùng Eman
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 08 · FAQ Mobile (49:839) */}
      <section id="m-faq" className="w-full bg-[#fffaf3] py-[32px]">
        <div className="mx-auto max-w-[390px] px-[20px]">
          <h2 className="font-phudu text-[26px] font-black text-[#1d4d3e]">
            Câu Hỏi Thường Gặp
          </h2>
          <div className="font-lexend mt-[18px] space-y-3 text-[13.5px] leading-[21px] text-[#162922]">
            <p className="font-semibold text-[#1d4d3e]">
              – Tôi có thể kết hợp nhiều chủ đề trong một chuyến không?
            </p>
            <p className="pl-[14px] text-[#2c463c]">
              Tất nhiên rồi, bạn có thể đi tới nhiều điểm đến thuộc hơn một chủ đề, ví dụ Yok Đôn vừa là rừng khộp để hòa mình vào thiên nhiên, vừa là nơi tìm hiểu bảo tồn voi. Hồ Lắk kết hợp được thiên nhiên và văn hóa bản địa. Quan trọng là bạn có đủ sức không thôi hihi!
            </p>
            <p className="border-t border-[#e3d6c2] pt-3">
              + Chủ đề bảo tồn voi có cưỡi voi hay chắc chắn gặp voi không?
            </p>
            <p className="border-t border-[#e3d6c2] pt-3">
              + Địa điểm trong ảnh là ở đâu?
            </p>
            <p className="border-t border-[#e3d6c2] pt-3">
              + Khi nào có lịch trình và chi phí cụ thể?
            </p>
          </div>
        </div>
      </section>

      {/* 09 · Footer Mobile (49:842) */}
      <footer className="w-full bg-[#1d4d3e]">
        <div className="flex h-[26px] w-full overflow-hidden">
          <img
            src={footerPatternTile}
            alt=""
            className="h-[26px] w-1/2 object-cover"
          />
          <img
            src={footerPatternTile}
            alt=""
            className="h-[26px] w-1/2 object-cover"
          />
        </div>
        <div className="mx-auto max-w-[390px] px-[20px] py-[28px]">
          <div className="flex size-[41px] items-center justify-center rounded-[8px] bg-[#d9d9d9]">
            <img src={footerLogo} alt="Emando" className="h-[30px] w-[33px]" />
          </div>
          <p className="font-lexend mt-[14px] text-[13px] font-semibold text-[#b9dfa9]">
            Chủ đề · Hành trình · Nguồn ảnh Creative Commons
          </p>
          <p className="font-lexend mt-[10px] text-[12.5px] leading-[20px] text-[rgba(255,250,243,0.9)]">
            Vườn Quốc Gia Yok Đôn · Buôn Ako Dhong · Thác Dray Nur · Hồ Lắk · Chư Yang Sin
          </p>
          <p className="font-lexend mt-[24px] text-[12px] text-[rgba(255,250,243,0.75)]">
            Emando · Hướng Về Đại Ngàn
          </p>
        </div>
      </footer>

      {/* Mobile Sticky CTA Bar (49:848) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#e3d6c2] bg-[#fffaf3]">
        <div className="mx-auto flex h-[66px] max-w-[390px] items-center justify-between px-[15px]">
          <div>
            <p className="font-lexend text-[11.5px] text-[#547064]">
              Khám phá Đắk Lắk
            </p>
            <p className="font-phudu text-[16px] font-black text-[#1d4d3e]">
              8 điểm · 4 chủ đề
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollTo('m-dong-hanh')}
            className="font-lexend h-[40px] w-[180px] cursor-pointer rounded-full bg-[#1d4d3e] text-[12.5px] font-semibold text-[#fffaf3]"
          >
            Đồng hành cùng Eman
          </button>
        </div>
      </div>
    </div>
  );
}
