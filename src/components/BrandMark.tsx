import { LOGO_SRC } from '../data/translations';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  onDark?: boolean;
}

export function BrandMark({ size = 'sm', onDark = true }: BrandMarkProps) {
  const sizeClass = {
    sm: 'h-7 sm:h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-12 sm:h-14 w-auto',
  }[size];

  return (
    <img
      src={LOGO_SRC}
      alt="IKRAMOVA INVEST Logo"
      referrerPolicy="no-referrer"
      className={`${sizeClass} object-contain shrink-0 select-none ${
        onDark
          ? 'brightness-115 drop-shadow-[0_0_6px_rgba(255,255,255,0.55)] drop-shadow-[0_2px_10px_rgba(226,194,152,0.3)]'
          : 'contrast-110'
      }`}
    />
  );
}
