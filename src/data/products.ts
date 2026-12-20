import type { CategoryId } from './categories';

import cropTopImg from '../assets/images/product_crop_top_1797760777411.jpg';
import floralDressImg from '../assets/images/product_floral_dress_1797760777974.jpg';
import linenBlouseImg from '../assets/images/product_linen_blouse_1797760778012.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1797760779995.jpg';
import coquetteSetImg from '../assets/images/product_coquette_set_1797760779710.jpg';
import satinCamisoleSvg from '../assets/images/fashion_satin_camisole.svg';
import poplinShirtSvg from '../assets/images/fashion_poplin_shirt.svg';
import tennisSkirtSvg from '../assets/images/fashion_tennis_skirt.svg';
import bowDressSvg from '../assets/images/fashion_bow_dress.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface SizeGuideRow {
  size: string;
  bust: string;
  waist: string;
  length: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  sizeGuide?: SizeGuideRow[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ada-floral-midi-dress',
    title: 'پیراهن میدی گلدار آدا مدل کلارا (کالکشن پینترستی)',
    englishModel: 'Clara Floral Midi Dress',
    brandName: 'ADA STYLE',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن',
    image: floralDressImg,
    gallery: [floralDressImg, bowDressSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی لطیف از پارچه نخی‌لینن کرم با طرح گل ریز رزکوهی، یقه مربعی و آستین پفی ظریف.',
    fullDescription:
      'مدل نمونه «کلارا» یکی از شاخص‌ترین طرح‌های الهام‌گرفته از استایل پینترستی در آدا استایل است. بالاتنه کش‌دوزی‌شده (اسموک) باعث می‌شود تن‌خور لباس روی اندام کاملاً مرتب و راحت بایستد. توجه: اطلاعات قیمت، موجودی و جدول سایز این کالا جهت پیش‌نمایش فروشگاه نمونه درج شده است.',
    variants: [
      {
        id: 'clara-cream-36',
        label: 'کرم گلدار · سایز ۳۶ تا ۳۸ (S/M)',
        colorName: 'کرم گلدار',
        colorHex: '#f1e7df',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸ (S/M)',
        price: 1280000,
        originalPrice: 1490000,
        stock: 8,
        image: floralDressImg,
      },
      {
        id: 'clara-cream-40',
        label: 'کرم گلدار · سایز ۴۰ تا ۴۲ (L/XL)',
        colorName: 'کرم گلدار',
        colorHex: '#f1e7df',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۲ (L/XL)',
        price: 1280000,
        originalPrice: 1490000,
        stock: 5,
        image: floralDressImg,
      },
      {
        id: 'clara-rose-38',
        label: 'رز غبارآلود · سایز ۳۸ تا ۴۰ (M/L)',
        colorName: 'رز غبارآلود',
        colorHex: '#9e6a7b',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸-۴۰ (M/L)',
        price: 1320000,
        stock: 0,
        image: floralDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخی‌لینن خنک با آستر نازک ضدبدن‌نما' },
      { label: 'مدل یقه و آستین', value: 'یقه مربعی با آستین پفی کوتاه کش‌دار' },
      { label: 'تن‌خور و قد', value: 'کمر جمع‌شونده اسموک · قد میدی (حدود ۱۱۵ سانتی‌متر)' },
      { label: 'مناسب برای', value: 'کافه، مهمانی‌های روزانه، عکاسی و استایل بهاره/تابستانه' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد (۳۰ درجه) و اتوکشی از پشت' },
    ],
    sizeGuide: [
      { size: '۳۶-۳۸ (S/M)', bust: '۸۴ تا ۹۲ سانتی‌متر', waist: '۶۴ تا ۷۴ سانتی‌متر', length: '۱۱۴ سانتی‌متر' },
      { size: '۴۰-۴۲ (L/XL)', bust: '۹۴ تا ۱۰۲ سانتی‌متر', waist: '۷۶ تا ۸۶ سانتی‌متر', length: '۱۱۶ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این مدل آبرفت دارد یا بدن‌نما است؟',
        answer: 'در نسخه نمونه، پارچه با آستر نازک هم‌رنگ در نظر گرفته شده است. برای ماندگاری بیشتر، شست‌وشو با آب سرد و بدون خشک‌کن داغ پیشنهاد می‌شود.',
      },
      {
        question: 'چطور سایز دقیق خودم را انتخاب کنم؟',
        answer: 'به‌دلیل کش‌دوزی بالاتنه (اسموک)، انعطاف سایز حدود ۴ تا ۶ سانتی‌متر دارد. می‌توانید اندازه‌های دور سینه و کمر را با جدول سایزبندی نمونه مقایسه کنید.',
      },
    ],
  },
  {
    id: 'ada-bow-crop-top',
    title: 'کراپ تاپ کبریتی پاپیون‌دار آدا مدل لونا',
    englishModel: 'Luna Ribbon Crop Top',
    brandName: 'ADA STYLE',
    categoryId: 'crops',
    categoryLabel: 'کراپ و تاپ',
    image: cropTopImg,
    gallery: [cropTopImg, satinCamisoleSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 2,
    shortDescription:
      'کراپ کبریتی پنبه‌ای به رنگ شیری با یقه دلبر، آستین پفی کوتاه و پاپیون ساتن ظریف.',
    fullDescription:
      'اگر به دنبال یک آیتم دخترانه و شیک برای ست‌کردن با دامن‌های ساتن یا شلوارهای بگ کمر بلند هستید، کراپ لونا انتخابی مینیمال و ترند است. جزئیات پاپیون ساتن در مرکز یقه حال‌وهوای پینترستی لطیفی به استایل می‌دهد. داده‌های نمایشی صرفاً جهت پیش‌نمایش قالب هستند.',
    variants: [
      {
        id: 'luna-ivory-sm',
        label: 'شیری صدفی · سایز ۳۶ تا ۳۸ (S/M)',
        colorName: 'شیری صدفی',
        colorHex: '#f5efe6',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸ (S/M)',
        price: 540000,
        originalPrice: 650000,
        stock: 14,
        image: cropTopImg,
      },
      {
        id: 'luna-ivory-ml',
        label: 'شیری صدفی · سایز ۴۰ تا ۴۲ (M/L)',
        colorName: 'شیری صدفی',
        colorHex: '#f5efe6',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۲ (M/L)',
        price: 540000,
        originalPrice: 650000,
        stock: 9,
        image: cropTopImg,
      },
      {
        id: 'luna-blush-sm',
        label: 'صورتی چرک · سایز ۳۶ تا ۳۸ (S/M)',
        colorName: 'صورتی چرک',
        colorHex: '#d9b8be',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸ (S/M)',
        price: 560000,
        stock: 6,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'تریکو کبریتی پنبه‌ای لطیف با کشسانی استاندارد' },
      { label: 'جزئیات طراحی', value: 'یقه دلبر با پاپیون ساتن دوخته‌شده' },
      { label: 'قد کراپ', value: 'حدود ۴۰ سانتی‌متر (مناسب شلوار و دامن کمر بلند)' },
      { label: 'نحوه نگهداری', value: 'شست‌وشو با دست یا کیسه لباس ظریف' },
    ],
    sizeGuide: [
      { size: '۳۶-۳۸ (S/M)', bust: '۷۸ تا ۸۸ سانتی‌متر', waist: '۶۲ تا ۷۲ سانتی‌متر', length: '۳۹ سانتی‌متر' },
      { size: '۴۰-۴۲ (M/L)', bust: '۸۸ تا ۹۸ سانتی‌متر', waist: '۷۲ تا ۸۲ سانتی‌متر', length: '۴۱ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا پاپیون جلو ثابت است یا باز می‌شود؟',
        answer: 'در طراحی نمونه این مدل، پاپیون به‌صورت ثابت و تمیز دوخته شده تا در شست‌وشو فرم خود را از دست ندهد.',
      },
    ],
  },
  {
    id: 'ada-linen-shomiz',
    title: 'شومیز لینن دکمه‌صدفی آدا مدل آریا',
    englishModel: 'Aria Pearl-Button Blouse',
    brandName: 'ADA STYLE',
    categoryId: 'blouses',
    categoryLabel: 'شومیز و بلوز',
    image: linenBlouseImg,
    gallery: [linenBlouseImg, poplinShirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شومیز کلاسیک سفید گرم از نخ‌لینن سبک با دکمه‌های صدفی، یقه برگردان و سرآستین پهن.',
    fullDescription:
      'یک شومیز تمیز و خوش‌دوخت که در کمد هر بانوی خوش‌سلیقه‌ای ضروری است. مدل آریا با برش ظریف در سرشانه و آستین‌های کمی پفی، هم برای استایل روزمره و دانشگاه و هم برای ترکیب با دامن‌های ساتن مناسب است. مشخصات این صفحه به‌صورت نمونه درج شده‌اند.',
    variants: [
      {
        id: 'aria-white-38',
        label: 'سفید گرم · سایز ۳۶ تا ۳۸',
        colorName: 'سفید گرم',
        colorHex: '#f4f0eb',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸',
        price: 890000,
        originalPrice: 1050000,
        stock: 11,
        image: linenBlouseImg,
      },
      {
        id: 'aria-white-42',
        label: 'سفید گرم · سایز ۴۰ تا ۴۲',
        colorName: 'سفید گرم',
        colorHex: '#f4f0eb',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۲',
        price: 890000,
        originalPrice: 1050000,
        stock: 7,
        image: linenBlouseImg,
      },
      {
        id: 'aria-sand-40',
        label: 'بژ شنی · سایز ۳۸ تا ۴۲',
        colorName: 'بژ شنی',
        colorHex: '#d8c8b8',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸-۴۲ (آزاد)',
        price: 920000,
        stock: 4,
        image: linenBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب نخ و لینن تنفس‌پذیر' },
      { label: 'نوع دکمه', value: 'دکمه‌های ظریف با جلوه صدفی هم‌رنگ' },
      { label: 'قد شومیز', value: 'حدود ۶۴ سانتی‌متر' },
      { label: 'فرم تن‌خور', value: 'نرمال و خوش‌ایست با مچ دکمه‌دار' },
    ],
    sizeGuide: [
      { size: '۳۶-۳۸', bust: '۹۶ سانتی‌متر', waist: '۹۲ سانتی‌متر', length: '۶۳ سانتی‌متر' },
      { size: '۴۰-۴۲', bust: '۱۰۴ سانتی‌متر', waist: '۱۰۰ سانتی‌متر', length: '۶۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌های سرآستین قابل باز شدن هستند؟',
        answer: 'بله، سرآستین دارای دکمه هم‌طرح برای تنظیم راحت دور مچ است.',
      },
    ],
  },
  {
    id: 'ada-satin-pleated-skirt',
    title: 'دامن میدی ساتن پلیسه آدا مدل سرنا (رز غبارآلود)',
    englishModel: 'Serena Satin Pleated Skirt',
    brandName: 'ADA STYLE',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: pleatedSkirtImg,
    gallery: [pleatedSkirtImg, tennisSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'دامن میدی کمربلند با پلیسه نرم و ریزش ابریشمی در رنگ خاص موو-رز.',
    fullDescription:
      'مدل «سرنا» با پارچه ساتن نیمه‌مات و پلیسه ایستاده روی کمر، حرکتی لطیف و ظریف در راه رفتن ایجاد می‌کند. برای استایل مهمانی با تاپ ساتن یا برای استایل کژوال پینترستی با شومیز سفید فوق‌العاده هماهنگ می‌شود. اطلاعات کالا نمونه است.',
    variants: [
      {
        id: 'serena-mauve-sm',
        label: 'موو رز · سایز ۳۶ تا ۳۸',
        colorName: 'موو رز',
        colorHex: '#947478',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸',
        price: 960000,
        originalPrice: 1120000,
        stock: 10,
        image: pleatedSkirtImg,
      },
      {
        id: 'serena-mauve-lxl',
        label: 'موو رز · سایز ۴۰ تا ۴۴',
        colorName: 'موو رز',
        colorHex: '#947478',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۴',
        price: 960000,
        originalPrice: 1120000,
        stock: 6,
        image: pleatedSkirtImg,
      },
      {
        id: 'serena-black-sm',
        label: 'مشکی ساتن · سایز ۳۶ تا ۴۰',
        colorName: 'مشکی ساتن',
        colorHex: '#252224',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۴۰',
        price: 960000,
        stock: 5,
        image: pleatedSkirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات لطیف با ریزش نرم' },
      { label: 'نوع کمر', value: 'کمر پهن تخت با زیپ مخفی پشتی' },
      { label: 'قد دامن', value: 'حدود ۸۰ سانتی‌متر (میدی)' },
      { label: 'اتوکشی', value: 'اتوی بخار از فاصله یا دمای ملایم از پشت کار' },
    ],
    sizeGuide: [
      { size: '۳۶-۳۸', bust: '—', waist: '۶۶ تا ۷۴ سانتی‌متر', length: '۷۹ سانتی‌متر' },
      { size: '۴۰-۴۴', bust: '—', waist: '۷۶ تا ۸۸ سانتی‌متر', length: '۸۱ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا این دامن دارای آستر داخلی است؟',
        answer: 'بله، در الگوی نمونه برای عدم دید و ایستایی بهتر، آستر سبک در نظر گرفته می‌شود.',
      },
    ],
  },
  {
    id: 'ada-coquette-knit-set',
    title: 'ست دو تکه پینترستی کاردیگان سبز سیج و تاپ نخی',
    englishModel: 'Coquette Sage Cardigan Set',
    brandName: 'ADA STYLE',
    categoryId: 'sets',
    categoryLabel: 'ست‌های پینترستی',
    image: coquetteSetImg,
    gallery: [coquetteSetImg, cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست هماهنگ شامل کاردیگان کوتاه بافت ظریف سبز سیج و تاپ نخی سفید طرح دانتل‌دوزی.',
    fullDescription:
      'ترکیب آرامش‌بخش سبز سیج و سفید صدفی، دقیقاً همان حس لطیف و تمیز بوردهای پینترستی را می‌سازد. می‌توانید هر دو تکه را کنار هم یا جداگانه در استایل‌های چهارفصل خود بپوشید. تصاویر و قیمت‌ها جنبه پیش‌نمایش دارند.',
    variants: [
      {
        id: 'set-sage-free',
        label: 'سبز سیج و سفید · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'سبز سیج و سفید',
        colorHex: '#8fa399',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶-۴۲)',
        price: 1380000,
        originalPrice: 1590000,
        stock: 9,
        image: coquetteSetImg,
      },
      {
        id: 'set-rose-free',
        label: 'رز ملایم و کرم · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'رز ملایم و کرم',
        colorHex: '#ba929c',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶-۴۲)',
        price: 1380000,
        stock: 4,
        image: coquetteSetImg,
      },
    ],
    specs: [
      { label: 'تعداد تکه‌ها', value: '۲ تکه (کاردیگان کوتاه + تاپ نخی)' },
      { label: 'جنس پارچه (نمونه)', value: 'بافت ریز لطیف بهاره + نخی گیپورظریف' },
      { label: 'مناسب سایز', value: 'فری‌سایز مناسب ۳۶ تا ۴۲' },
    ],
    sizeGuide: [
      { size: 'فری‌سایز (۳۶-۴۲)', bust: '۸۲ تا ۱۰۰ سانتی‌متر', waist: '۶۴ تا ۸۴ سانتی‌متر', length: 'تاپ ۴۶ / کاردیگان ۵۰ سم' },
    ],
    faqs: [
      {
        question: 'آیا گیره سر مرواریدی داخل عکس همراه ست ارسال می‌شود؟',
        answer: 'در عکس نمونه برای الهام استایلینگ نمایش داده شده است و اقلام اصلی ست کاردیگان و تاپ هستند.',
      },
    ],
  },
  {
    id: 'ada-satin-camisole',
    title: 'تاپ ساتن یقه آبشاری آدا مدل رُزالی',
    englishModel: 'Rosalie Satin Cowl Cami',
    brandName: 'ADA STYLE',
    categoryId: 'crops',
    categoryLabel: 'کراپ و تاپ',
    image: satinCamisoleSvg,
    gallery: [satinCamisoleSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'تاپ مجلسی و زیرکتی از ساتن ابریشمی نرم با یقه آبشاری ملایم و بندهای باریک قابل تنظیم.',
    fullDescription:
      'مدل رُزالی با درخشش ملایم و رنگ رز-پودری، یک انتخاب شیک برای زیر کت، کاردیگان یا به‌تنهایی در مهمانی‌های صمیمی است. اطلاعات محصول به‌صورت نمونه نمایشی است.',
    variants: [
      {
        id: 'rosalie-blush-free',
        label: 'رز پودری · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'رز پودری',
        colorHex: '#d8b6b2',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶-۴۲)',
        price: 490000,
        originalPrice: 590000,
        stock: 15,
        image: satinCamisoleSvg,
      },
      {
        id: 'rosalie-champagne-free',
        label: 'شامپاینی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'شامپاینی',
        colorHex: '#e7dac9',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶-۴۲)',
        price: 490000,
        stock: 7,
        image: satinCamisoleSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ابریشمی سبک و خنک' },
      { label: 'مدل یقه', value: 'یقه آبشاری ملایم با نوار توری ظریف' },
      { label: 'قد تاپ', value: 'حدود ۵۴ سانتی‌متر (بند قابل تنظیم)' },
    ],
    faqs: [],
  },
  {
    id: 'ada-striped-poplin',
    title: 'شومیز پاپلین اوورسایز راه‌راه آدا مدل صوفیا',
    englishModel: 'Sofia Striped Poplin Shirt',
    brandName: 'ADA STYLE',
    categoryId: 'blouses',
    categoryLabel: 'شومیز و بلوز',
    image: poplinShirtSvg,
    gallery: [poplinShirtSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'شومیز آزاد راه‌راه طوسی‌آبی و سفید از پاپلین نخی خنک مناسب استایل روزمره و سفر.',
    fullDescription:
      'طرح راه‌راه عمودی همیشه در استایل‌های پینترستی پرطرفدار بوده است. مدل صوفیا با جیب سینه و سرآستین پهن، تن‌خوری آزاد و مرتب دارد. قیمت و موجودی نمایشی است.',
    variants: [
      {
        id: 'sofia-stripe-free',
        label: 'راه‌راه آبی‌طوسی · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'راه‌راه آبی‌طوسی',
        colorHex: '#9eb0b8',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز آزاد',
        price: 840000,
        originalPrice: 980000,
        stock: 12,
        image: poplinShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین نخی با ایستایی عالی' },
      { label: 'فرم', value: 'اوورسایز مناسب سایز ۳۶ تا ۴۴' },
      { label: 'قد شومیز', value: 'حدود ۷۰ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'ada-college-skirt',
    title: 'دامن کوتاه پلیسه کالج آدا مدل مایسا (ذغالی)',
    englishModel: 'Maysa Pleated Mini Skirt',
    brandName: 'ADA STYLE',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: tennisSkirtSvg,
    gallery: [tennisSkirtSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'دامن پلیسه کوتاه کمر بلند با کمربند ظریف زرشکی‌رز و سگک طلایی مینیمال.',
    fullDescription:
      'دامن مایسا با پیلی‌های مرتب و استایل کالج جوان‌پسند، همراه با کراپ کبریتی یا شومیز اوورسایز ترکیبی پرانرژی و مدرن می‌سازد. مشخصات صرفاً نمونه هستند.',
    variants: [
      {
        id: 'maysa-charcoal-sm',
        label: 'ذغالی مات · سایز ۳۶ تا ۳۸',
        colorName: 'ذغالی مات',
        colorHex: '#2f2b2d',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۳۸',
        price: 720000,
        stock: 10,
        image: tennisSkirtSvg,
      },
      {
        id: 'maysa-charcoal-ml',
        label: 'ذغالی مات · سایز ۴۰ تا ۴۲',
        colorName: 'ذغالی مات',
        colorHex: '#2f2b2d',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰-۴۲',
        price: 720000,
        stock: 6,
        image: tennisSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فاستونی ظریف مناسب چهارفصل' },
      { label: 'جزئیات', value: 'کمربند ظریف هم‌ست با سگک طلایی مات' },
      { label: 'قد دامن', value: 'حدود ۴۴ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'ada-bow-babydoll-dress',
    title: 'پیراهن کوتاه عروسکی پاپیون‌دار آدا مدل آوا',
    englishModel: 'Ava Bow Babydoll Dress',
    brandName: 'ADA STYLE',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن',
    image: bowDressSvg,
    gallery: [bowDressSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'پیراهن دخترانه کوتاه با آستین پفی، کمر برش‌دار و پاپیون ساتن شیری در رنگ رز خاص برند.',
    fullDescription:
      'طرح «آوا» نماد لطافت و فانتزی برند آدا استایل است؛ برش عروسکی کمر و آستین‌های پفی آن را به انتخابی جذاب برای جشن‌های تولد و دورهمی‌های دخترانه تبدیل می‌کند.',
    variants: [
      {
        id: 'ava-rose-sm',
        label: 'رز آدا · فری‌سایز (۳۶ تا ۴۰)',
        colorName: 'رز آدا',
        colorHex: '#9a6677',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶-۴۰',
        price: 1150000,
        originalPrice: 1320000,
        stock: 7,
        image: bowDressSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر لطیف با ایستایی دامن کلوش' },
      { label: 'جزئیات', value: 'پاپیون ساتن شیری روی کمر' },
      { label: 'قد پیراهن', value: 'حدود ۸۸ سانتی‌متر' },
    ],
    sizeGuide: [
      { size: '۳۶-۴۰', bust: '۸۲ تا ۹۴ سانتی‌متر', waist: '۶۴ تا ۷۶ سانتی‌متر', length: '۸۸ سانتی‌متر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
