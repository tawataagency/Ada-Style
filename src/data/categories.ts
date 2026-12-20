export type CategoryId =
  | 'all'
  | 'crops'
  | 'blouses'
  | 'dresses'
  | 'skirts'
  | 'sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام لباس‌های زنانه و دخترانه در مجموعه نمونه آدا استایل',
  },
  {
    id: 'crops',
    title: 'کراپ و تاپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌های آستین‌پفی، پاپیونی و تاپ‌های ساتن و نخی پینترستی',
  },
  {
    id: 'blouses',
    title: 'شومیز و بلوز',
    shortTitle: 'شومیز',
    description: 'شومیزهای لینن دکمه‌صدفی و پاپلین اوورسایز با دوخت ظریف',
  },
  {
    id: 'dresses',
    title: 'پیراهن',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی گلدار و مدل‌های کوتاه عروسکی پاپیونی',
  },
  {
    id: 'skirts',
    title: 'دامن',
    shortTitle: 'دامن',
    description: 'دامن‌های ساتن پلیسه میدی و مدل‌های کوتاه کالج با کمر بلند',
  },
  {
    id: 'sets',
    title: 'ست‌های پینترستی',
    shortTitle: 'ست',
    description: 'ست‌های هماهنگ دو تکه مناسب کافه، سفر و استایل روزمره',
  },
];
