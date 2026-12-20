import type { CategoryId } from './categories';

import heroBoutiqueImg from '../assets/images/hero_ada_style_banner_1797760776573.jpg';
import floralDressImg from '../assets/images/product_floral_dress_1797760777974.jpg';
import cropTopImg from '../assets/images/product_crop_top_1797760777411.jpg';
import linenBlouseImg from '../assets/images/product_linen_blouse_1797760778012.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1797760779995.jpg';
import coquetteSetImg from '../assets/images/product_coquette_set_1797760779710.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-pinterest-collection',
    eyebrow: 'کالکشن پینترستی آدا استایل',
    title: 'ظریف، مدرن و دوخته‌شده برای تو',
    subtitle: 'پیراهن‌های گلدار، شومیزهای لینن و دامن‌های ساتن با الهام از «آدا؛ فرشتهٔ توانگر»',
    ctaLabel: 'مشاهده پیراهن کلارا',
    targetProductId: 'ada-floral-midi-dress',
    image: heroBoutiqueImg,
    gradientBg: 'from-[#1c191b] via-[#2d2327] to-[#4b353d]',
  },
  {
    id: 'slide-crop-coquette',
    eyebrow: 'ترند محبوب دخترانه',
    title: 'کراپ‌های پاپیونی و لطیف',
    subtitle: 'برش تمیز، پارچه‌های نخی‌کبریتی خوش‌فرم و هماهنگی ساده با دامن و شلوار کمر بلند',
    ctaLabel: 'بررسی کراپ لونا',
    targetProductId: 'ada-bow-crop-top',
    image: cropTopImg,
    gradientBg: 'from-[#1f1a1c] via-[#3c2b32] to-[#1c191b]',
  },
  {
    id: 'slide-capsule-sets',
    eyebrow: 'ست‌های آماده و هماهنگ',
    title: 'استایل کافه و روزمره بی‌دردسر',
    subtitle: 'کاردیگان‌های کوتاه سبز سیج، تاپ‌های نخی و شومیزهای دکمه‌صدفی با قیمت مناسب',
    ctaLabel: 'مشاهده ست‌ها',
    targetCategory: 'sets',
    image: coquetteSetImg,
    gradientBg: 'from-[#1a1f1d] via-[#283833] to-[#1c191b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-crops',
    tag: 'ترند روزانه',
    title: 'کراپ و تاپ پینترستی',
    subtitle: 'پاپیونی، کبریتی و ساتن',
    categoryId: 'crops',
    image: cropTopImg,
    surfaceGradient: 'from-[#231d1f] via-[#3b2c31] to-[#63434e]',
  },
  {
    id: 'quad-blouses',
    tag: 'ظرافت مینیمال',
    title: 'شومیزهای لینن و پاپلین',
    subtitle: 'دکمه‌صدفی و خوش‌ایست',
    categoryId: 'blouses',
    image: linenBlouseImg,
    surfaceGradient: 'from-[#23201e] via-[#3e3834] to-[#5e544e]',
  },
  {
    id: 'quad-dresses',
    tag: 'رمانتیک و فانتزی',
    title: 'پیراهن‌های گلدار و میدی',
    subtitle: 'دوخت تمیز با یقه مربعی',
    categoryId: 'dresses',
    image: floralDressImg,
    surfaceGradient: 'from-[#261c20] via-[#4a313a] to-[#7a4f5e]',
  },
  {
    id: 'quad-skirts',
    tag: 'ریزش ابریشمی',
    title: 'دامن‌های ساتن و پلیسه',
    subtitle: 'کمر بلند و چهارفصل',
    categoryId: 'skirts',
    image: pleatedSkirtImg,
    surfaceGradient: 'from-[#1c2120] via-[#2e3b37] to-[#4b6b63]',
  },
];

// Dual-row style aesthetics & fabrics marquee (authentic to Ada Style)
export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-coquette', name: 'Coquette', subtitle: 'ظرافت پاپیون و تور' },
  { id: 'st-linen', name: 'Natural Linen', subtitle: 'پارچه‌های خنک و تنفس‌پذیر' },
  { id: 'st-cottage', name: 'Cottagecore', subtitle: 'پیراهن‌های گلدار رمانتیک' },
  { id: 'st-minimal', name: 'Minimal Chic', subtitle: 'برش‌های ساده و ماندگار' },
  { id: 'st-satin', name: 'Soft Satin', subtitle: 'ریزش نرم و درخشش ملایم' },
  { id: 'st-capsule', name: 'Capsule Fit', subtitle: 'ترکیب آسان آیتم‌ها' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-cotton', name: 'Soft Cotton', subtitle: 'الیاف لطیف روزمره' },
  { id: 'st-pearl', name: 'Pearl Detail', subtitle: 'دکمه‌های صدفی و ظریف' },
  { id: 'st-paris', name: 'Parisian Mood', subtitle: 'الهام از استایل خیابانی' },
  { id: 'st-tailor', name: 'Clean Stitch', subtitle: 'دوخت تمیز اختصاصی آدا' },
  { id: 'st-pastel', name: 'Pastel Palette', subtitle: 'رنگ‌های کرم، رز و سیج' },
  { id: 'st-college', name: 'College Style', subtitle: 'ست‌های جوان‌پسند و راحت' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dresses',
    title: 'پیراهن‌های میدی و کوتاه',
    subtitle: 'مدل‌های گلدار و عروسکی مناسب عکاسی و مهمانی',
    categoryId: 'dresses',
    image: floralDressImg,
  },
  {
    id: 'spot-blouses',
    title: 'شومیزهای کلاسیک و لینن',
    subtitle: 'از یقه برگردان دکمه‌صدفی تا پاپلین اوورسایز',
    categoryId: 'blouses',
    image: linenBlouseImg,
  },
];
