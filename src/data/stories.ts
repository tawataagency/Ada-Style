import type { CategoryId } from './categories';

import cropTopImg from '../assets/images/product_crop_top_1797760777411.jpg';
import floralDressImg from '../assets/images/product_floral_dress_1797760777974.jpg';
import linenBlouseImg from '../assets/images/product_linen_blouse_1797760778012.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1797760779995.jpg';
import coquetteSetImg from '../assets/images/product_coquette_set_1797760779710.jpg';
import satinCamisoleSvg from '../assets/images/fashion_satin_camisole.svg';
import poplinShirtSvg from '../assets/images/fashion_poplin_shirt.svg';
import tennisSkirtSvg from '../assets/images/fashion_tennis_skirt.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-floral',
    title: 'پیراهن گلدار',
    coverImage: floralDressImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن میدی گلدار کلارا',
        caption: 'الهام‌گرفته از استایل رمانتیک پینترستی با یقه مربعی، آستین پفی و کمر اسموک.',
        accentLabel: 'کالکشن جدید آدا',
        targetProductId: 'ada-floral-midi-dress',
        gradientClass: 'from-[#281e22] via-[#5c3c47] to-[#1c191b]',
      },
      {
        id: 'st-1-2',
        headline: 'راهنمای سایزبندی دقیق در صفحه محصول',
        caption: 'جدول اندازه دور سینه، کمر و قد هر مدل را پیش از افزودن به سبد خرید بررسی کنید.',
        accentLabel: 'انتخاب راحت سایز',
        targetProductId: 'ada-floral-midi-dress',
        gradientClass: 'from-[#1f1b1d] via-[#4a323b] to-[#282426]',
      },
    ],
  },
  {
    id: 'story-crop',
    title: 'کراپ پاپیونی',
    coverImage: cropTopImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کراپ کبریتی لونا با پاپیون ساتن',
        caption: 'رنگ شیری صدفی و صورتی چرک؛ انتخابی لطیف برای ترکیب با دامن و شلوار کمر بلند.',
        accentLabel: 'ترند محبوب',
        targetProductId: 'ada-bow-crop-top',
        gradientClass: 'from-[#261e21] via-[#6e4654] to-[#1c191b]',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز لینن',
    coverImage: linenBlouseImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'شومیز دکمه‌صدفی آریا',
        caption: 'دوخت تمیز، پارچه تنفس‌پذیر نخ‌لینن و سرآستین پهن برای استایل‌های مرتب روزمره.',
        accentLabel: 'مینیمال و شیک',
        targetProductId: 'ada-linen-shomiz',
        gradientClass: 'from-[#24201f] via-[#524946] to-[#1c191b]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن ساتن',
    coverImage: pleatedSkirtImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'دامن میدی پلیسه سرنا',
        caption: 'ریزش ابریشمی و رنگ موو-رز خاص که به‌سادگی با تاپ و شومیز سفید ست می‌شود.',
        accentLabel: 'استایل مجلسی و کافه',
        targetProductId: 'ada-satin-pleated-skirt',
        gradientClass: 'from-[#271d20] via-[#694b55] to-[#1c191b]',
      },
    ],
  },
  {
    id: 'story-set',
    title: 'ست سیج',
    coverImage: coquetteSetImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست دو تکه کاردیگان سبز سیج',
        caption: 'کاردیگان بافت ظریف همراه با تاپ سفید نخی؛ آماده برای یک استایل پینترستی کامل.',
        accentLabel: 'ست پیشنهادی آدا',
        targetProductId: 'ada-coquette-knit-set',
        gradientClass: 'from-[#1a2220] via-[#3d564f] to-[#1c191b]',
      },
    ],
  },
  {
    id: 'story-cami',
    title: 'تاپ ساتن',
    coverImage: satinCamisoleSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'تاپ یقه آبشاری رُزالی',
        caption: 'مناسب زیر کت و کاردیگان با بندهای باریک قابل تنظیم و درخشش ملایم ساتن.',
        accentLabel: 'لطافت ابریشمی',
        targetProductId: 'ada-satin-camisole',
        gradientClass: 'from-[#2a2022] via-[#75525a] to-[#1c191b]',
      },
    ],
  },
  {
    id: 'story-poplin',
    title: 'شومیز راه‌راه',
    coverImage: poplinShirtSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'شومیز اوورسایز پاپلین صوفیا',
        caption: 'استایل آزاد و خنک راه‌راه آبی‌طوسی مناسب روزهای دانشگاه و سفر.',
        accentLabel: 'راحت و مدرن',
        targetProductId: 'ada-striped-poplin',
        gradientClass: 'from-[#1e2326] via-[#4a5c66] to-[#1c191b]',
      },
    ],
  },
  {
    id: 'story-college',
    title: 'دامن کالج',
    coverImage: tennisSkirtSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'دامن پلیسه کوتاه مایسا',
        caption: 'رنگ ذغالی مات همراه با کمربند ظریف رز و سگک طلایی مینیمال.',
        accentLabel: 'استایل جوان‌پسند',
        targetProductId: 'ada-college-skirt',
        gradientClass: 'from-[#1c191b] via-[#3d3337] to-[#1a1819]',
      },
    ],
  },
];
