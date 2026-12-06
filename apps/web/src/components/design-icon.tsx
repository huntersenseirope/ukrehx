// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { cn } from '@/lib/utils';

/**
 * A 20px icon from the Figma file that lucide does not have. The SVG is used as a mask, so the
 * background color sets the icon color.
 */
export function DesignIcon({
  name,
  className,
}: {
  name: 'settings-gear' | 'wallet-check' | 'wallet-chevron';
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn('size-5 shrink-0 bg-current mask-contain', className)}
      style={{ maskImage: `url(/icons/${name}.svg)` }}
    />
  );
}
