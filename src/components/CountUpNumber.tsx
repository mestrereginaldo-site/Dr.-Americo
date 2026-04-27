import { useCountUp } from '@/hooks/useCountUp';

interface CountUpNumberProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function CountUpNumber({ end, suffix = '', prefix = '', duration = 2000, className = '' }: CountUpNumberProps) {
  const { count, ref } = useCountUp(end, duration);

  return (
    <span ref={ref} className={className}>
      {prefix}{count}{suffix}
    </span>
  );
}
