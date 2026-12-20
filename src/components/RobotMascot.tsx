import React from 'react';

interface RobotMascotProps {
  src: string;
  alt: string;
  badgeText: string;
  floatVariant?: 'default' | 'slow' | 'delayed';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-[104px] sm:w-[122px]',
  md: 'w-[116px] sm:w-[144px]',
  lg: 'w-[128px] sm:w-[162px]'
};

const FLOAT_CLASSES: Record<'default' | 'slow' | 'delayed', string> = {
  default: 'animate-robot-float',
  slow: 'animate-robot-float-slow',
  delayed: 'animate-robot-float-delayed'
};

export const RobotMascot: React.FC<RobotMascotProps> = ({
  src,
  alt,
  badgeText,
  floatVariant = 'default',
  size = 'md',
  className = ''
}) => {
  return (
    <div
      className={`group relative flex shrink-0 flex-col items-center justify-center select-none ${className}`}
    >
      {/* Ambient Indigo Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full bg-brand-500/20 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-400/30"
      />

      {/* Floating Robot Figure */}
      <div
        className={`relative z-10 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 ${FLOAT_CLASSES[floatVariant]}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`${SIZE_CLASSES[size]} h-auto object-contain drop-shadow-[0_14px_24px_rgba(67,56,202,0.24)] transition-all duration-500 group-hover:drop-shadow-[0_18px_32px_rgba(129,140,248,0.38)]`}
        />
      </div>

      {/* Synchronized Soft Ground Shadow */}
      <div
        aria-hidden="true"
        className="animate-shadow-breathe mt-1 h-2.5 w-20 rounded-full bg-brand-400/20 blur-md"
      />

      {/* Clean Technical Tag */}
      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-brand-500/25 bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-brand-300 shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:border-brand-400/50 group-hover:text-brand-200">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
        <span>{badgeText}</span>
      </span>
    </div>
  );
};
