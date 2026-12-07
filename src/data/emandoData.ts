import themeElephantMain from '../assets/theme-elephant-main.png';
import themeElephantInset from '../assets/theme-elephant-inset.png';
import themeNatureMain from '../assets/theme-nature-main.png';
import themeNatureInset from '../assets/theme-nature-inset.png';
import themeConservationMain from '../assets/theme-conservation-main.png';
import themeConservationInset from '../assets/theme-conservation-inset.png';
import themeCultureMain from '../assets/theme-culture-main.png';
import themeCultureInset from '../assets/theme-culture-inset.png';

import destYokDon from '../assets/dest-yokdon.png';
import destAkoDhong from '../assets/dest-akodhong.png';
import destPalSol from '../assets/dest-palsol.png';
import destDrayNur from '../assets/dest-draynur.png';
import destHoLak from '../assets/dest-holak.png';
import destSuoiThanhNien from '../assets/dest-suoithanhnien.png';
import destChuYangLak from '../assets/dest-chuyanglak.png';
import destChuYangSin from '../assets/dest-chuyangsin.png';

import gallery01 from '../assets/gallery-01.png';
import gallery02 from '../assets/gallery-02.png';
import gallery03 from '../assets/gallery-03.png';
import gallery04 from '../assets/gallery-04.png';
import gallery05 from '../assets/gallery-05.png';
import gallery06 from '../assets/gallery-06.png';
import gallery07 from '../assets/gallery-07.png';
import gallery08 from '../assets/gallery-08.png';
import gallery09 from '../assets/gallery-09.png';
import gallery10 from '../assets/gallery-10.png';
import gallery11 from '../assets/gallery-11.png';
import gallery12 from '../assets/gallery-12.png';

import lightbox01 from '../assets/lightbox-01.png';
import lightbox02 from '../assets/lightbox-02.png';
import lightbox03 from '../assets/lightbox-03.png';
import lightbox04 from '../assets/lightbox-04.png';
import lightbox05 from '../assets/lightbox-05.png';
import lightbox06 from '../assets/lightbox-06.png';
import lightbox07 from '../assets/lightbox-07.png';
import lightbox08 from '../assets/lightbox-08.png';
import lightbox09 from '../assets/lightbox-09.png';
import lightbox10 from '../assets/lightbox-10.png';
import lightbox11 from '../assets/lightbox-11.png';
import lightbox12 from '../assets/lightbox-12.png';

export type ThemeId = 'nature' | 'elephant' | 'conservation' | 'culture';

export interface ThemeItem {
  id: ThemeId;
  tabLabel: string;
  mobileTabLabel: string;
  color: string;
  chipBg: string;
  chipText: string;
  title: string;
  description: string;
  bullets: string[];
  note?: string;
  mobileNote?: string;
  caption: string;
  chips: { label: string; width: number }[];
  mainPhoto: string;
  insetPhoto: string;
}

export const THEMES: ThemeItem[] = [
  {
    id: 'nature',
    tabLabel: 'HÒA MÌNH VÀO THIÊN NHIÊN',
    mobileTabLabel: 'THIÊN NHIÊN',
    color: '#24624b',
    chipBg: '#eef3e1',
    chipText: '#24624b',
    title: 'Hòa mình vào thiên nhiên',
    description:
      'Rừng, núi, thác và hồ. Chủ đề dành cho người muốn chậm lại, đi bộ dưới tán rừng nhiều tầng, nghe nước đổ qua vách bazan và ngắm thung lũng từ trên cao.',
    bullets: [
      'Rừng núi: Chư Yang Sin, Chư Yang Lắk',
      'Thác và suối: Thác Dray Nur, Suối Thanh Niên',
      'Đồi cỏ và mặt hồ: Thảo Nguyên PalSol, Hồ Lắk',
      'Rừng khộp mùa khô: Vườn Quốc Gia Yok Đôn',
    ],
    caption: 'Vườn Quốc Gia Chư Yang Sin · Đỗ Tuấn Hưng, CC BY-SA 3.0',
    chips: [
      { label: 'Vườn Quốc Gia Yok Đôn', width: 200 },
      { label: 'Thác Dray Nur', width: 134.6 },
      { label: 'Hồ Lắk', width: 77.2 },
    ],
    mainPhoto: themeNatureMain,
    insetPhoto: themeNatureInset,
  },
  {
    id: 'elephant',
    tabLabel: 'BẢO TỒN VOI',
    mobileTabLabel: 'BẢO TỒN VOI',
    color: '#3a2619',
    chipBg: '#efe3d6',
    chipText: '#3a2619',
    title: 'Bảo tồn voi',
    description:
      'Vườn Quốc Gia Yok Đôn là nơi bắt đầu để hiểu voi cần một khu rừng như thế nào: rừng khộp thưa, nguồn nước theo mùa và những hành lang di chuyển rộng lớn.',
    bullets: [
      'Tìm hiểu sinh cảnh rừng khộp và công tác bảo tồn',
      'Nghe câu chuyện về voi và con người ở vùng Bản Đôn',
      'Không cưỡi voi, không cho ăn, không chụp ảnh cận kề',
    ],
    note: 'Tìm hiểu và tôn trọng loài voi. Emando không cam kết bạn sẽ gặp voi.',
    mobileNote: 'Emando không cam kết gặp voi · Tôn trọng tự nhiên.',
    caption:
      'Voi châu Á (Elephas maximus) trong rừng tự nhiên · Ảnh minh họa: Shadow Ayush, CC BY-SA 4.0',
    chips: [{ label: 'Vườn Quốc Gia Yok Đôn', width: 200 }],
    mainPhoto: themeElephantMain,
    insetPhoto: themeElephantInset,
  },
  {
    id: 'conservation',
    tabLabel: 'BẢO TỒN THIÊN NHIÊN',
    mobileTabLabel: 'BẢO TỒN TN',
    color: '#4b7c59',
    chipBg: '#eef3e1',
    chipText: '#4b7c59',
    title: 'Bảo tồn thiên nhiên',
    description:
      'Hai vườn quốc gia Yok Đôn và Chư Yang Sin giữ những cánh rừng lớn của Đắk Lắk. Đi qua đó, mỗi người có thể để lại ít dấu chân hơn.',
    bullets: [
      'Tìm hiểu quy định của vườn quốc gia trước khi vào',
      'Đi cùng người dẫn đường địa phương, giữ đúng lối mòn',
      'Mang rác ra khỏi rừng, dùng bình nước cá nhân',
      'Giữ yên lặng, không hái cây, không bắt động vật',
    ],
    caption: 'Vườn Quốc Gia Yok Đôn · Đỗ Tuấn Hưng, CC BY-SA 3.0',
    chips: [
      { label: 'Vườn Quốc Gia Yok Đôn', width: 200 },
      { label: 'Chư Yang Sin', width: 126.4 },
    ],
    mainPhoto: themeConservationMain,
    insetPhoto: themeConservationInset,
  },
  {
    id: 'culture',
    tabLabel: 'VĂN HÓA BẢN ĐỊA',
    mobileTabLabel: 'VĂN HÓA',
    color: '#c25b35',
    chipBg: '#f8e3d8',
    chipText: '#c25b35',
    title: 'Văn hóa bản địa',
    description:
      "Bắt đầu từ những nếp nhà dài của người Ê Đê ở Buôn Ako Dhong, rồi đến các buôn M'nông ven Hồ Lắk, nơi thuyền độc mộc vẫn lướt trên mặt nước.",
    bullets: [
      'Đi bộ chậm qua buôn, ngắm kiến trúc nhà sàn',
      'Lắng nghe câu chuyện về nhà dài và đời sống buôn làng',
      'Xin phép trước khi chụp ảnh người và nhà',
    ],
    caption: 'Buôn Ako Dhong · Key2015, CC BY-SA 4.0',
    chips: [
      { label: 'Buôn Ako Dhong', width: 142.8 },
      { label: 'Hồ Lắk', width: 77.2 },
    ],
    mainPhoto: themeCultureMain,
    insetPhoto: themeCultureInset,
  },
];

export interface DestinationItem {
  id: string;
  nameUpper: string;
  title: string;
  subtitle: string;
  tag: string;
  tagBg: string;
  tagText: string;
  cardDescription: string;
  modalDescription: string;
  suggestions: string[];
  photo: string;
  left: number;
  top: number;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'yok-don',
    nameUpper: 'VƯỜN QUỐC GIA YOK ĐÔN',
    title: 'Vườn Quốc Gia Yok Đôn',
    subtitle: 'VƯỜN QUỐC GIA · RỪNG KHỘP',
    tag: 'Bảo tồn voi',
    tagBg: '#efe3d6',
    tagText: '#3a2619',
    cardDescription:
      'Rừng khộp thưa, mùa khô vàng lá và những dòng sông chảy chậm.',
    modalDescription:
      'Rừng khộp thưa, mùa khô vàng lá và những dòng sông chảy chậm. Đây là nơi bắt đầu để hiểu voi cần một khu rừng như thế nào.',
    suggestions: [
      'Tìm hiểu sinh cảnh rừng khộp cùng người bản địa',
      'Quan sát rừng theo mùa khô và mùa mưa',
      'Nghe câu chuyện bảo tồn voi, không cưỡi voi',
    ],
    photo: destYokDon,
    left: 170,
    top: 196,
  },
  {
    id: 'buon-ako-dhong',
    nameUpper: 'BUÔN AKO DHONG',
    title: 'Buôn Ako Dhong',
    subtitle: 'BUÔN LÀNG · BUÔN MA THUỘT',
    tag: 'Văn hóa',
    tagBg: '#f8e3d8',
    tagText: '#c25b35',
    cardDescription:
      'Những nếp nhà sàn dài của người Ê Đê nằm ngay trong thành phố.',
    modalDescription:
      'Những nếp nhà sàn dài của người Ê Đê nằm ngay trong thành phố. Một điểm khởi đầu nhẹ nhàng để làm quen với văn hóa bản địa.',
    suggestions: [
      'Đi bộ chậm qua buôn, ngắm kiến trúc nhà sàn dài',
      'Lắng nghe câu chuyện về nhà dài và đời sống Ê Đê',
      'Tôn trọng buôn làng, xin phép trước khi chụp ảnh',
    ],
    photo: destAkoDhong,
    left: 450,
    top: 248,
  },
  {
    id: 'thao-nguyen-palsol',
    nameUpper: 'THẢO NGUYÊN PALSOL',
    title: 'Thảo Nguyên PalSol',
    subtitle: 'ĐỒI CỎ · ĐẮK LẮK',
    tag: 'Thiên nhiên',
    tagBg: '#eef3e1',
    tagText: '#24624b',
    cardDescription:
      'Một vùng đồi cỏ rộng mở trong danh sách khám phá đại ngàn.',
    modalDescription:
      'Một vùng đồi cỏ rộng mở nằm trong danh sách khám phá đại ngàn. Không gian thoáng đạt đón gió cao nguyên và ánh sáng sớm.',
    suggestions: [
      'Ngắm đồi cỏ và bầu trời rộng giữa cao nguyên',
      'Đi chậm cùng người am hiểu địa hình địa phương',
      'Tư vấn thời điểm đẹp nhất theo mùa thời tiết',
    ],
    photo: destPalSol,
    left: 730,
    top: 196,
  },
  {
    id: 'thac-dray-nur',
    nameUpper: 'THÁC DRAY NUR',
    title: 'Thác Dray Nur',
    subtitle: 'THÁC NƯỚC · SÔNG KRÔNG ANA',
    tag: 'Thiên nhiên',
    tagBg: '#eef3e1',
    tagText: '#24624b',
    cardDescription:
      'Dòng nước trắng xóa đổ qua vách đá bazan tạo màn sương mát.',
    modalDescription:
      'Dòng nước trắng xóa đổ qua vách đá bazan tạo màn sương mát lành. Vào mùa nước lớn, hơi nước bốc lên phủ mờ tán rừng ven thác.',
    suggestions: [
      'Ngắm toàn cảnh thác từ những điểm nhìn an toàn',
      'Cảm nhận sắc thái khác biệt mùa mưa và mùa khô',
      'Giữ khoảng cách mép đá trơn, mang rác ra khỏi rừng',
    ],
    photo: destDrayNur,
    left: 1010,
    top: 248,
  },
  {
    id: 'ho-lak',
    nameUpper: 'HỒ LẮK',
    title: 'Hồ Lắk',
    subtitle: 'HỒ NƯỚC · BUÔN VEN HỒ',
    tag: 'Văn hóa',
    tagBg: '#f8e3d8',
    tagText: '#c25b35',
    cardDescription:
      "Mặt hồ rộng giữa thung lũng, thuyền độc mộc và buôn M'nông ven bờ.",
    modalDescription:
      "Mặt hồ rộng giữa thung lũng, thuyền độc mộc lướt nhẹ trên nước và những buôn làng người M'nông yên bình ven bờ.",
    suggestions: [
      'Ngắm mặt hồ lặng gió lúc sáng sớm hoặc chiều muộn',
      "Tìm hiểu đời sống văn hóa các buôn M'nông ven hồ",
      'Trải nghiệm thuyền độc mộc chậm rãi cùng bản địa',
    ],
    photo: destHoLak,
    left: 170,
    top: 644,
  },
  {
    id: 'suoi-thanh-nien',
    nameUpper: 'SUỐI THANH NIÊN',
    title: 'Suối Thanh Niên',
    subtitle: 'SUỐI · RỪNG NGUYÊN SINH',
    tag: 'Thiên nhiên',
    tagBg: '#eef3e1',
    tagText: '#24624b',
    cardDescription:
      'Một dòng suối mát giữa rừng cây dành cho nhịp đi chậm rãi.',
    modalDescription:
      'Một dòng suối mát len giữa tán rừng xanh, dành cho nhịp đi chậm rãi để lắng nghe tiếng nước chảy và rời xa sự ồn ào.',
    suggestions: [
      'Nghỉ chân bên dòng suối mát giữa tán rừng xanh',
      'Đi bộ nhẹ nhàng, quan sát hệ thực vật ven suối',
      'Tuân thủ an toàn mùa mưa cùng người dẫn đường',
    ],
    photo: destSuoiThanhNien,
    left: 450,
    top: 696,
  },
  {
    id: 'chu-yang-lak',
    nameUpper: 'CHƯ YANG LẮK',
    title: 'Chư Yang Lắk',
    subtitle: 'NÚI · VÙNG HỒ LẮK',
    tag: 'Thiên nhiên',
    tagBg: '#eef3e1',
    tagText: '#24624b',
    cardDescription:
      'Ngọn núi gắn với vùng Hồ Lắk nhìn xuống toàn cảnh thung lũng.',
    modalDescription:
      'Ngọn núi gắn liền với vùng Hồ Lắk, dành cho người muốn nhìn toàn cảnh thung lũng và mặt hồ từ trên cao giữa mây trời đại ngàn.',
    suggestions: [
      'Ngắm thung lũng và mặt Hồ Lắk rộng từ trên cao',
      'Chọn cung đường và nhịp đi vừa sức nhóm bạn',
      'Đi cùng người dẫn đường, giữ nguyên cảnh quan',
    ],
    photo: destChuYangLak,
    left: 730,
    top: 644,
  },
  {
    id: 'chu-yang-sin',
    nameUpper: 'CHƯ YANG SIN',
    title: 'Chư Yang Sin',
    subtitle: 'NÚI · VƯỜN QUỐC GIA',
    tag: 'Bảo tồn TN',
    tagBg: '#eef3e1',
    tagText: '#4b7c59',
    cardDescription:
      'Rừng nhiều tầng phủ kín sườn núi, mốc đỉnh nằm giữa rêu xanh.',
    modalDescription:
      'Rừng nhiều tầng phủ kín sườn núi, cột mốc đỉnh 2.442m nằm giữa rêu xanh và lá mục. Một trong những vùng rừng núi lớn nhất Đắk Lắk.',
    suggestions: [
      'Đi bộ xuyên rừng nhiều tầng cùng người bản địa',
      'Tuân thủ nghiêm quy định Vườn Quốc Gia',
      'Chuẩn bị thể lực và lịch trình riêng theo thời tiết',
    ],
    photo: destChuYangSin,
    left: 1010,
    top: 696,
  },
];

export interface GalleryPhotoItem {
  index: number;
  counter: string;
  title: string;
  caption: string;
  thumb: string;
  full: string;
  left: number;
  top: number;
  height: number;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    index: 0,
    counter: '01 / 12',
    title: 'Thác Dray Nur · Sông Krông Ana, Đắk Lắk',
    caption:
      'Thác Dray Nur đổ trắng xóa qua vách đá bazan, hơi nước bốc lên dưới tán cây · Ảnh: Gurval LB (Sketyl), CC BY 2.0',
    thumb: gallery01,
    full: lightbox01,
    left: 170,
    top: 198,
    height: 162,
  },
  {
    index: 1,
    counter: '02 / 12',
    title: 'Voi châu Á trong rừng tự nhiên · Bảo tồn voi',
    caption:
      'Ảnh minh họa · Voi châu Á (Elephas maximus) bước đi tự do giữa tán rừng · Ảnh: Shadow Ayush, CC BY-SA 4.0',
    thumb: gallery02,
    full: lightbox02,
    left: 448,
    top: 198,
    height: 196,
  },
  {
    index: 2,
    counter: '03 / 12',
    title: 'Nhà sàn dài của già làng · Buôn Ako Dhong',
    caption:
      'Nhà sàn dài bằng gỗ, mái ngói đỏ bên con đường đất đỏ tại Buôn Ma Thuột · Ảnh: Key2015, CC BY-SA 4.0',
    thumb: gallery03,
    full: lightbox03,
    left: 726,
    top: 198,
    height: 154,
  },
  {
    index: 3,
    counter: '04 / 12',
    title: 'Rừng khộp mùa khô · Vườn Quốc Gia Yok Đôn',
    caption:
      'Rừng khộp thưa chuyển sắc vàng lá bên mặt nước phẳng lặng ở Yok Đôn · Ảnh: Đỗ Tuấn Hưng, CC BY-SA 3.0',
    thumb: gallery04,
    full: lightbox04,
    left: 1004,
    top: 198,
    height: 184,
  },
  {
    index: 4,
    counter: '05 / 12',
    title: 'Mốc đỉnh Chư Yang Sin (2.442m) · Vườn Quốc Gia Chư Yang Sin',
    caption:
      'Cột mốc đỉnh núi Chư Yang Sin nằm giữa rêu xanh và tán rừng nguyên sinh · Ảnh: NKSTTSSHNVN, CC BY-SA 4.0',
    thumb: gallery05,
    full: lightbox05,
    left: 170,
    top: 372,
    height: 214,
  },
  {
    index: 5,
    counter: '06 / 12',
    title: 'Thuyền độc mộc trên hồ · Hồ Lắk, gần buôn Jun',
    caption:
      'Người dân chèo thuyền độc mộc lướt nhẹ trên mặt Hồ Lắk giữa thung lũng xanh · Ảnh: Doron, CC BY-SA 3.0',
    thumb: gallery06,
    full: lightbox06,
    left: 448,
    top: 406,
    height: 156,
  },
  {
    index: 6,
    counter: '07 / 12',
    title: 'Voi châu Á bước dưới dòng suối · Bảo tồn voi',
    caption:
      'Ảnh minh họa · Voi châu Á bước đi tự do dưới dòng suối đá cao nguyên, không xiềng xích · Ảnh: Basile Morin, CC BY-SA 4.0',
    thumb: gallery07,
    full: lightbox07,
    left: 726,
    top: 364,
    height: 194,
  },
  {
    index: 7,
    counter: '08 / 12',
    title: 'Toàn cảnh thác Dray Nur · Đắk Lắk',
    caption:
      'Dải thác Dray Nur trải rộng hùng vĩ dưới bầu trời xanh vùng sông Krông Ana · Ảnh: Bich Le, CC BY 3.0',
    thumb: gallery08,
    full: lightbox08,
    left: 1004,
    top: 394,
    height: 166,
  },
  {
    index: 8,
    counter: '09 / 12',
    title: 'Nhà mái tranh trong khu sinh thái · Buôn Ako Dhong',
    caption:
      'Cụm nhà mái tranh giữa bãi cỏ xanh và bóng cây cổ thụ trong buôn làng Ê Đê · Ảnh: Key2015, CC BY-SA 4.0',
    thumb: gallery09,
    full: lightbox09,
    left: 170,
    top: 598,
    height: 152,
  },
  {
    index: 9,
    counter: '10 / 12',
    title: 'Dòng sông phù sa qua rừng · Vườn Quốc Gia Yok Đôn',
    caption:
      'Dòng sông Srêpốk mang sắc phù sa chảy chậm qua hai bờ rừng khộp nguyên sinh · Ảnh: Đỗ Tuấn Hưng, CC BY-SA 3.0',
    thumb: gallery10,
    full: lightbox10,
    left: 448,
    top: 574,
    height: 176,
  },
  {
    index: 10,
    counter: '11 / 12',
    title: 'Hoàng hôn và dãy núi bên Hồ Lắk · Đắk Lắk',
    caption:
      'Thuyền độc mộc neo bên bờ khi mặt Hồ Lắk và dãy núi Chư Yang Lắk chuyển sắc chiều · Ảnh: Chris Feser, CC BY 2.0',
    thumb: gallery11,
    full: lightbox11,
    left: 726,
    top: 570,
    height: 180,
  },
  {
    index: 11,
    counter: '12 / 12',
    title: 'Rừng núi nhiều tầng · Vườn Quốc Gia Chư Yang Sin',
    caption:
      'Tán rừng xanh dày nhiều tầng phủ kín sườn núi cao nguyên Đắk Lắk · Ảnh: Đỗ Tuấn Hưng, CC BY-SA 3.0',
    thumb: gallery12,
    full: lightbox12,
    left: 1004,
    top: 572,
    height: 178,
  },
];

export const FORM_TOPICS = [
  'Thiên nhiên',
  'Bảo tồn voi',
  'Bảo tồn',
  'Văn hóa',
] as const;

export const FORM_DESTINATION_OPTIONS = [
  'Vườn Quốc Gia Yok Đôn · Bảo tồn voi',
  'Thác Dray Nur · Sông Krông Ana',
  "Hồ Lắk · Thuyền độc mộc & buôn M'nông",
  'Buôn Ako Dhong · Văn hóa Ê Đê',
] as const;
