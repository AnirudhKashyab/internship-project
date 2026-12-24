interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-14 w-14',
  xl: 'h-16 w-16',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-300 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src="/images/fours-epcm-logo.png"
        alt="Fours EPCM Private Limited logo"
        className="h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(0,200,255,0.28)]"
        draggable={false}
      />
    </span>
  );
}
