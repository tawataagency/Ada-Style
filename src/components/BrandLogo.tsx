import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        {/* Preserve the exact attached square marble ADA STYLE logo without cropping, tinting, or distortion */}
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-white shrink-0 border ${
            compact ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11'
          } ${isLightText ? 'border-white/25' : 'border-[var(--brand-border)]'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`${BRAND.persianName} — ${BRAND.latinName}`}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        {!compact && (
          <span className="flex flex-col leading-none text-right">
            <span
              className={`font-extrabold tracking-tight text-base sm:text-lg ${
                isLightText ? 'text-white' : 'text-[var(--brand-text)]'
              }`}
            >
              {BRAND.persianName}
            </span>
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
                isLightText ? 'text-[#d9ced1]' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-[#d9ced1]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
