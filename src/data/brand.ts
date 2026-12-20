export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  concept: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ada_style',
  persianName: 'آدا استایل',
  latinName: 'ADA STYLE',
  domainTitle: 'دوخت و فروش آنلاین پوشاک زنانه و دخترانه',
  slogan: 'پینترستی، ظریف و به سبک تو',
  concept: 'آدا؛ فرشتهٔ توانگر',
  description:
    'آدا استایل با الهام از زیبایی‌شناسی پینترستی و مفهوم «آدا؛ فرشتهٔ توانگر»، مجموعه‌ای ظریف و مدرن از کراپ، شومیز، تاپ، پیراهن و دامن زنانه و دخترانه را با تمرکز بر دوخت تمیز، تنوع مدل‌ها و قیمت مناسب عرضه می‌کند.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه آدا استایل؛ محصولات، قیمت‌ها، موجودی و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/437099915_1944135132707565_3519572285333685902_n_c16225cb.jpg`,
  palette: {
    primary: '#8e5b6c',
    primaryHover: '#734656',
    primarySoft: 'rgba(142, 91, 108, 0.11)',
    secondary: '#4b6b63',
    background: '#faf8f7',
    surface: '#ffffff',
    surfaceAlt: '#f2eeed',
    text: '#1a1819',
    muted: '#6e6668',
    border: '#e6e0de',
    dark: '#1c191b',
    darkElevated: '#282426',
  },
  searchKeywords: [
    'کراپ پینترستی',
    'شومیز لینن',
    'پیراهن گلدار',
    'دامن ساتن',
    'تاپ ابریشمی',
    'ست کاردیگان',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
