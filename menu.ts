export type MenuCategory = 'all' | 'street' | 'special';

export interface PackOption {
  packId: 'single' | 'double' | 'family';
  labelBn: string;
  servingsBn: string;
  portionDetailBn: string;
  price: number;
  savingsBn?: string;
}

export interface SnackItem {
  id: 'velpuri' | 'chotpoti' | 'fuchka' | 'haleem';
  nameBn: string;
  subtitleBn: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabelBn: string;
  descriptionBn: string;
  image: string;
  altBn: string;
  packages: PackOption[];
}

export interface ComboPackage {
  id: 'combo-couple' | 'combo-friends' | 'combo-family';
  nameBn: string;
  servingsBn: string;
  price: number;
  regularPrice: number;
  contentsBn: string[];
  noteBn: string;
}

export interface CatalogEntry {
  skuId: string;
  titleBn: string;
  packLabelBn: string;
  servingsBn: string;
  price: number;
  kind: 'item' | 'combo';
}

export const BRAND_NAME = 'উত্তরা উত্তর স্ন্যাক্স হাব';
export const BRAND_SLOGAN = 'সুস্বাদে সুখের সাথে...';
export const DELIVERY_FEE = 20;
export const FREE_DELIVERY_THRESHOLD = 500;
export const WHATSAPP_NUMBER = '8801575018460';
export const FACEBOOK_URL = 'https://www.facebook.com/uttara.uttar.snacks.hub';
export const PHONE_DISPLAY = '০১৫৭৫-০১৮৪৬০';

export const UTTARA_SECTORS = [
  'উত্তরা উত্তর (মেট্রো স্টেশন সংলগ্ন)',
  'সেক্টর ১',
  'সেক্টর ৩',
  'সেক্টর ৪',
  'সেক্টর ৫',
  'সেক্টর ৬',
  'সেক্টর ৭',
  'সেক্টর ৯',
  'সেক্টর ১০',
  'সেক্টর ১১',
  'সেক্টর ১২',
  'সেক্টর ১৩',
  'সেক্টর ১৪',
  'সেক্টর ১৫',
  'সেক্টর ১৬',
  'সেক্টর ১৭',
  'সেক্টর ১৮ / দিয়াবাড়ি',
];

export const MENU_ITEMS: SnackItem[] = [
  {
    id: 'velpuri',
    nameBn: 'মচমচে ঝাল ভেলপুরি',
    subtitleBn: 'মশলাদার ঘুগনি ও চাটনির সাথে',
    category: 'street',
    categoryLabelBn: 'স্ট্রিট স্ন্যাক্স',
    descriptionBn:
      'হালকা ও মচমচে ভেলপুরির ওপর ঘন মশলাদার ঘুগনি (ডাল ছাড়া), মিষ্টি-টক তেঁতুলের চাটনি, ধনেপাতা ও কুরকুরে ঝুরি।',
    image: './assets/aistudio/image_28192f48.png',
    altBn: '৪-কম্পার্টমেন্ট ফুড বক্সে আলাদা ঘুগনি ও টকসহ মচমচে ঝাল ভেলপুরি',
    packages: [
      {
        packId: 'single',
        labelBn: '১ প্যাকেট',
        servingsBn: '১–২ জন',
        portionDetailBn: '১৫ পিস',
        price: 100,
      },
      {
        packId: 'double',
        labelBn: 'ডাবল প্যাক',
        servingsBn: '৩–৪ জন',
        portionDetailBn: '৩০ পিস',
        price: 190,
        savingsBn: '৳ ১০ সাশ্রয়',
      },
      {
        packId: 'family',
        labelBn: 'আড্ডা প্যাক',
        servingsBn: '৫–৬ জন',
        portionDetailBn: '৪৫ পিস',
        price: 280,
        savingsBn: '৳ ২০ সাশ্রয়',
      },
    ],
  },
  {
    id: 'chotpoti',
    nameBn: 'ঢাকাইয়া স্পেশাল চটপটি',
    subtitleBn: 'সেদ্ধ ডিম ও ভাজা জিরা মশলায়',
    category: 'street',
    categoryLabelBn: 'স্ট্রিট স্ন্যাক্স',
    descriptionBn:
      'ঘন সেদ্ধ ডাবলি মটর, ঝুরি করা ডিম, তাজা শসা-পেঁয়াজ, মচমচে পাপড়ি এবং ঘরোয়া ভাজা মশলার অনন্য স্বাদ।',
    image: './assets/aistudio/Gemini_Generated_Image_5g6xh15g6xh15g6x_75614948.jpeg',
    altBn: 'ব্র্যান্ডেড বোল ও ক্যারি ব্যাগসহ ঢাকাইয়া স্পেশাল চটপটি',
    packages: [
      {
        packId: 'single',
        labelBn: '১ প্যাকেট',
        servingsBn: '১–২ জন',
        portionDetailBn: '১ ফুল বক্স',
        price: 150,
      },
      {
        packId: 'double',
        labelBn: 'ডাবল বক্স',
        servingsBn: '৩–৪ জন',
        portionDetailBn: '২ ফুল বক্স',
        price: 290,
        savingsBn: '৳ ১০ সাশ্রয়',
      },
      {
        packId: 'family',
        labelBn: 'ফ্যামিলি বোল',
        servingsBn: '৫–৬ জন',
        portionDetailBn: '৩ ফুল বক্স',
        price: 430,
        savingsBn: '৳ ২০ সাশ্রয়',
      },
    ],
  },
  {
    id: 'fuchka',
    nameBn: 'স্পেশাল তেঁতুল ফুচকা',
    subtitleBn: 'আলাদা তেঁতুল টক ও মশলাসহ',
    category: 'street',
    categoryLabelBn: 'স্ট্রিট স্ন্যাক্স',
    descriptionBn:
      'মচমচে হাতে ভাজা ফুচকা, ঘন আলু-ডাবলির পুর, ধনেপাতা-শসা এবং খাঁটি তেঁতুলের টক আলাদা বক্সে পরিবেশিত।',
    image: './assets/aistudio/Gemini_Generated_Image_tsdigetsdigetsdi_f5f31755.jpeg',
    altBn: '৪-কম্পার্টমেন্ট ফুড বক্সে স্পেশাল তেঁতুল ফুচকা, পুর ও টক',
    packages: [
      {
        packId: 'single',
        labelBn: '১ প্যাকেট',
        servingsBn: '১–২ জন',
        portionDetailBn: '২০ পিস',
        price: 120,
      },
      {
        packId: 'double',
        labelBn: 'ডাবল প্যাক',
        servingsBn: '৩–৪ জন',
        portionDetailBn: '৪০ পিস',
        price: 230,
        savingsBn: '৳ ১০ সাশ্রয়',
      },
      {
        packId: 'family',
        labelBn: 'গ্রুপ প্যাক',
        servingsBn: '৫–৬ জন',
        portionDetailBn: '৬০ পিস',
        price: 340,
        savingsBn: '৳ ২০ সাশ্রয়',
      },
    ],
  },
  {
    id: 'haleem',
    nameBn: 'শাহী মাটন হালিম',
    subtitleBn: 'বেরেস্তা, আদা ও লেবুসহ গরম বক্স',
    category: 'special',
    categoryLabelBn: 'হালিম স্পেশাল',
    descriptionBn:
      'সাত রকমের ডাল, গম, খাঁটি ঘি ও নরম খাসির মাংসে ধীরে রান্না করা শাহী হালিম—সঙ্গে পেঁয়াজ বেরেস্তা, আদা ও লেবু।',
    image: './assets/haleem_special.jpeg',
    altBn: 'ব্র্যান্ডেড বক্স ও ক্যারি ব্যাগসহ গরম শাহী মাটন হালিম',
    packages: [
      {
        packId: 'single',
        labelBn: '১ প্যাকেট',
        servingsBn: '২–৩ জন',
        portionDetailBn: '৫০০ গ্রাম',
        price: 280,
      },
      {
        packId: 'double',
        labelBn: 'ফ্যামিলি প্যাক',
        servingsBn: '৪–৫ জন',
        portionDetailBn: '১ কেজি',
        price: 540,
        savingsBn: '৳ ২০ সাশ্রয়',
      },
      {
        packId: 'family',
        labelBn: 'মেহমান প্যাক',
        servingsBn: '৭–৮ জন',
        portionDetailBn: '১.৫ কেজি',
        price: 800,
        savingsBn: '৳ ৪০ সাশ্রয়',
      },
    ],
  },
];

export const COMBO_PACKAGES: ComboPackage[] = [
  {
    id: 'combo-couple',
    nameBn: 'মিনি আড্ডা কম্বো',
    servingsBn: '২–৩ জন খেতে পারবেন',
    price: 350,
    regularPrice: 370,
    contentsBn: [
      '১ প্যাকেট স্পেশাল ফুচকা (২০ পিস)',
      '১ প্যাকেট ঝাল ভেলপুরি (১৫ পিস)',
      '১ ফুল বক্স ঢাকাইয়া চটপটি',
    ],
    noteBn: '৳ ২০ সাশ্রয় · বিকেলের আড্ডার জন্য সেরা',
  },
  {
    id: 'combo-friends',
    nameBn: 'সন্ধ্যার আড্ডা কম্বো',
    servingsBn: '৪–৫ জন খেতে পারবেন',
    price: 620,
    regularPrice: 650,
    contentsBn: [
      '১ প্যাকেট স্পেশাল ফুচকা (২০ পিস)',
      '১ প্যাকেট ঝাল ভেলপুরি (১৫ পিস)',
      '১ ফুল বক্স ঢাকাইয়া চটপটি',
      '১ বক্স শাহী মাটন হালিম (৫০০ গ্রাম)',
    ],
    noteBn: '৳ ৩০ সাশ্রয় · ফ্রি উত্তরা ডেলিভারি',
  },
  {
    id: 'combo-family',
    nameBn: 'উত্তরা ফ্যামিলি ফিস্ট',
    servingsBn: '৬–৮ জন খেতে পারবেন',
    price: 980,
    regularPrice: 1040,
    contentsBn: [
      '২ প্যাকেট স্পেশাল ফুচকা (৪০ পিস)',
      '২ প্যাকেট ঝাল ভেলপুরি (৩০ পিস)',
      '২ ফুল বক্স ঢাকাইয়া চটপটি',
      '১ কেজি শাহী মাটন হালিম (২ বক্স)',
    ],
    noteBn: '৳ ৬০ সাশ্রয় · ফ্রি উত্তরা ডেলিভারি',
  },
];

export function makeSkuId(itemId: SnackItem['id'], packId: PackOption['packId']): string {
  return `${itemId}:${packId}`;
}

export const CATALOG_MAP: Record<string, CatalogEntry> = (() => {
  const entries: Record<string, CatalogEntry> = {};
  for (const item of MENU_ITEMS) {
    for (const pack of item.packages) {
      const skuId = makeSkuId(item.id, pack.packId);
      entries[skuId] = {
        skuId,
        titleBn: item.nameBn,
        packLabelBn: `${pack.labelBn} (${pack.portionDetailBn})`,
        servingsBn: pack.servingsBn,
        price: pack.price,
        kind: 'item',
      };
    }
  }
  for (const combo of COMBO_PACKAGES) {
    entries[combo.id] = {
      skuId: combo.id,
      titleBn: combo.nameBn,
      packLabelBn: 'কম্বো প্যাকেজ',
      servingsBn: combo.servingsBn,
      price: combo.price,
      kind: 'combo',
    };
  }
  return entries;
})();

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function normalizePhoneDigits(input: string): string {
  const bengaliToAscii = input.replace(/[০-৯]/g, (ch) =>
    String(BENGALI_DIGITS.indexOf(ch))
  );
  return bengaliToAscii.replace(/[^\d]/g, '');
}

export function formatTaka(amount: number): string {
  return `৳ ${toBengaliDigits(amount)}`;
}
