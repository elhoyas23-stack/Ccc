interface ScreenLoaderProps {
  label: string;
}

export function ScreenLoader({ label }: ScreenLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0c0806] px-6 text-center"
    >
      <div className="w-11 h-11 rounded-full border-2 border-[#c89c54]/25 border-t-[#f6cb6b] animate-spin" />
      <p className="mt-4 font-display text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-[#f2dfb9]">
        {label}
      </p>
    </div>
  );
}
