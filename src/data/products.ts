import heroBannerImage from '../assets/images/cocoxim_hero_banner_1797159435340.jpg';
import benTreGroveImage from '../assets/images/cocoxim_bentre_grove_1797159435988.jpg';
import organicImage from '../assets/images/cocoxim_organic_ingredient_1797159435746.jpg';
import pineappleImage from '../assets/images/cocoxim_pineapple_ingredient_1797159436136.jpg';
import lotusImage from '../assets/images/cocoxim_lotus_ingredient_1797159436176.jpg';
import kumquatImage from '../assets/images/cocoxim_kumquat_ingredient_1797159436116.jpg';

export type VolumeKey = '330ml' | '1000ml';

export interface VolumePrice {
  volume: VolumeKey;
  label: string;
  originalPrice: number;
  salePrice: number;
}

export interface CocoximProduct {
  id: string;
  name: string;
  modalTitle: string;
  shortNote: string;
  description: string;
  /** Optional official product photo URL to easily replace placeholder pack artwork later */
  officialPackImageUrl?: string;
  /** Optional official 1000ml (1L) tall carton photo URL */
  officialPack1000mlImageUrl?: string;
  /** Botanical ingredient background photo */
  ingredientImage: string;
  ingredientAlt: string;
  /** Palette representing the authentic COCOXIM flavor packaging tone */
  packColor: string;
  packAccent: string;
  packText: string;
  cardTint: string;
  /** Pricing is ONLY supplied where official data was provided (Organic) */
  pricing: VolumePrice[];
}

export interface CocoximCombo {
  id: string;
  title: string;
  subtitle: string;
  group: 'saving' | 'experience';
  volumeLabel: string;
  itemsSummary: string;
  salePrice: number;
  originalPrice: number;
  savings: number;
  packCount: number;
  packIds: string[];
  packSize: '1000ml' | '330ml';
  accentColor: string;
  /** Optional full combo image (background + product stack) */
  comboImageUrl?: string;
}

export const STORE_LINKS = {
  shopee: 'https://vn.shp.ee/NttGhaUJ',
  tiktok: 'https://vt.tiktok.com/ZSGhvDEF3/?page=TikTokShop',
} as const;

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/Cocoximvietnam/',
  instagram: 'https://www.instagram.com/cocoxim/',
  tiktok: 'https://www.tiktok.com/@cocoxim?_r=1&_t=ZS-9CC22m2m3C1',
  youtube: 'https://youtube.com/@betrimexvietnam?si=XuucZBHz230ddR_1',
  shopee: 'https://vn.shp.ee/NttGhaUJ',
} as const;

export const CAMPAIGN_SLOGAN = 'ĐẬM VỊ XỨ DỪA, CHỌN COCOXIM';

export const IMAGES = {
  heroBanner: heroBannerImage,
  benTreGrove: benTreGroveImage,
  organic: organicImage,
  pineapple: pineappleImage,
  lotus: lotusImage,
  kumquat: kumquatImage,
} as const;

export const STANDARD_PRICING: VolumePrice[] = [
  {
    volume: '330ml',
    label: '330ml',
    originalPrice: 48940,
    salePrice: 44000,
  },
  {
    volume: '1000ml',
    label: '1000ml',
    originalPrice: 98315,
    salePrice: 95000,
  },
];

export const COCOXIM_PRODUCTS: CocoximProduct[] = [
  {
    id: 'organic',
    name: 'Dừa Organic',
    modalTitle: 'ORGANIC',
    shortNote: 'Thanh mát, nhẹ nhàng từ dừa hữu cơ',
    description:
      'Lựa chọn dành cho những ai yêu thích phong cách sống gần gũi với thiên nhiên. Tận hưởng hương vị dừa thanh mát, nhẹ nhàng và cảm nhận sự tươi ngon trong từng hộp nước dừa.',
    officialPackImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__3__d03e2e1a.png',
    officialPack1000mlImageUrl: '/assets/aistudio/100ml_9b3ee29c.png',
    ingredientImage: IMAGES.organic,
    ingredientAlt: 'Trái dừa tươi Organic Bến Tre chẻ đôi cùng lá dừa xanh',
    packColor: '#2E7D32',
    packAccent: '#FFFDF6',
    packText: '#FFFFFF',
    cardTint: '#EEF8F1',
    pricing: STANDARD_PRICING,
  },
  {
    id: 'dua-non',
    name: 'Dừa Dứa Non',
    modalTitle: 'DỨA NON',
    shortNote: 'Hòa quyện dứa thơm dịu & dừa mát',
    description:
      'Hương dứa thơm dịu kết hợp cùng vị dừa thanh mát tạo nên sự hòa quyện độc đáo. Mang đến cảm giác tươi mới, thơm ngon và thú vị trong mỗi lần thưởng thức.',
    officialPackImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__4__b92fe7b4.png',
    ingredientImage: IMAGES.pineapple,
    ingredientAlt: 'Trái dừa tươi kết hợp lát dứa chín vàng và lá dứa xanh',
    packColor: '#7CB342',
    packAccent: '#F4D68A',
    packText: '#FFFFFF',
    cardTint: '#F4F9E9',
    pricing: STANDARD_PRICING,
  },
  {
    id: 'xiem-xanh',
    name: 'Dừa Xiêm Xanh',
    modalTitle: 'XIÊM XANH',
    shortNote: 'Ngọt thanh đặc trưng dừa Bến Tre',
    description:
      'Mang hương vị đặc trưng của dừa xiêm xanh Bến Tre, Xiêm Xanh chinh phục vị giác với vị ngọt thanh, dịu nhẹ và cảm giác tươi mát tự nhiên. Một lựa chọn quen thuộc cho những khoảnh khắc giải khát, giúp bạn tận hưởng trọn vẹn hương vị xứ Dừa.',
    officialPackImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__5__306507fd.png',
    officialPack1000mlImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__9__b17c221f.png',
    ingredientImage: IMAGES.heroBanner,
    ingredientAlt: 'Những trái dừa xiêm xanh Bến Tre tươi mát giữa vườn dừa',
    packColor: '#167442',
    packAccent: '#DFF3E5',
    packText: '#FFFFFF',
    cardTint: '#E9F5EE',
    pricing: STANDARD_PRICING,
  },
  {
    id: 'xiem-sen',
    name: 'Dừa Xiêm Sen',
    modalTitle: 'XIÊM SEN',
    shortNote: 'Tinh tế hương sen dịu nhẹ thanh tao',
    description:
      'Sự kết hợp giữa vị ngọt thanh của dừa và nét hương sen dịu nhẹ tạo nên trải nghiệm thưởng thức nhẹ nhàng, tinh tế. Một lựa chọn mới lạ dành cho những ai yêu thích hương vị thanh tao.',
    officialPackImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__6__6910090d.png',
    officialPack1000mlImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__10__00c1c971.png',
    ingredientImage: IMAGES.lotus,
    ingredientAlt: 'Cánh hoa sen hồng và gương sen tươi bên trái dừa xiêm',
    packColor: '#C96F82',
    packAccent: '#FCEBEF',
    packText: '#FFFFFF',
    cardTint: '#FBF1F3',
    pricing: STANDARD_PRICING,
  },
  {
    id: 'xiem-thom',
    name: 'Dừa Xiêm Thơm',
    modalTitle: 'XIÊM THƠM',
    shortNote: 'Ngọt thanh quyện hương thơm nhiệt đới',
    description:
      'Sự kết hợp giữa vị ngọt thanh đặc trưng của dừa xiêm và hương thơm dịu nhẹ, tạo nên trải nghiệm thưởng thức tươi mát, hấp dẫn. Một lựa chọn thú vị dành cho những ai yêu thích hương vị dừa thơm ngon và mới lạ.',
    officialPackImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__8__8aaa4649.png',
    ingredientImage: IMAGES.pineapple,
    ingredientAlt: 'Dừa xiêm tươi cùng dứa thơm vàng óng dịu mát',
    packColor: '#D49A2A',
    packAccent: '#FFF4D4',
    packText: '#FFFFFF',
    cardTint: '#FDF6E6',
    pricing: STANDARD_PRICING,
  },
  {
    id: 'xiem-tac',
    name: 'Dừa Xiêm Tắc',
    modalTitle: 'XIÊM TẮC',
    shortNote: 'Chua dịu sảng khoái hài hòa vị giác',
    description:
      'Vị ngọt thanh của dừa hòa quyện cùng chút chua dịu đặc trưng của tắc, tạo nên hương vị tươi mới, kích thích vị giác. Thức uống dành cho những ai yêu thích cảm giác chua ngọt hài hòa.',
    officialPackImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__7__7c35e2d0.png',
    ingredientImage: IMAGES.kumquat,
    ingredientAlt: 'Trái tắc tươi cắt đôi căng mọng bên trái dừa xiêm xanh',
    packColor: '#E07A2E',
    packAccent: '#FFE8D1',
    packText: '#FFFFFF',
    cardTint: '#FDF1E7',
    pricing: STANDARD_PRICING,
  },
];

export const COCOXIM_COMBOS: CocoximCombo[] = [
  {
    id: 'combo-gia-dinh',
    title: 'COMBO 1 – GIA ĐÌNH',
    subtitle: 'Phù hợp dự trữ mát lạnh cho cả nhà',
    group: 'saving',
    volumeLabel: '3 hộp × 1.000ml',
    itemsSummary: '3 hộp COCOXIM 1.000ml',
    salePrice: 249000,
    originalPrice: 282945,
    savings: 33945,
    packCount: 3,
    packIds: ['xiem-xanh', 'organic', 'xiem-xanh'],
    packSize: '1000ml',
    accentColor: '#167442',
    comboImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__11__9d8dc051.png',
  },
  {
    id: 'combo-tiet-kiem-hon',
    title: 'COMBO 2 – TIẾT KIỆM HƠN',
    subtitle: 'Lựa chọn tối ưu chi phí cho gia đình đông thành viên',
    group: 'saving',
    volumeLabel: '6 hộp × 1.000ml',
    itemsSummary: '6 hộp COCOXIM 1.000ml',
    salePrice: 499000,
    originalPrice: 565890,
    savings: 66890,
    packCount: 6,
    packIds: [
      'xiem-xanh',
      'organic',
      'xiem-xanh',
      'organic',
      'xiem-xanh',
      'organic',
    ],
    packSize: '1000ml',
    accentColor: '#075B37',
    comboImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__13__77a91e38.png',
  },
  {
    id: 'combo-trai-nghiem',
    title: 'COMBO TRẢI NGHIỆM – 6 HƯƠNG VỊ',
    subtitle: 'Đủ bộ 6 vị để khám phá hương vị yêu thích',
    group: 'experience',
    volumeLabel: '6 hộp × 330ml',
    itemsSummary:
      'Gồm 6 hương vị: Xiêm Xanh, Xiêm Sen, Xiêm Tắc, Dứa Non, Organic và Xiêm Thơm.',
    salePrice: 239000,
    originalPrice: 263640,
    savings: 24640,
    packCount: 6,
    packIds: [
      'xiem-xanh',
      'xiem-sen',
      'xiem-tac',
      'dua-non',
      'organic',
      'xiem-thom',
    ],
    packSize: '330ml',
    accentColor: '#795438',
    comboImageUrl: '/assets/aistudio/Thi_t_k__ch_a_c__t_n__14__94bf26e3.png',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Trang chủ' },
  { id: 'huong-vi', label: 'Hương vị' },
  { id: 'uu-dai', label: 'Ưu đãi' },
  { id: 'chien-dich', label: 'Chiến dịch' },
  { id: 'mua-ngay', label: 'Mua ngay' },
] as const;
