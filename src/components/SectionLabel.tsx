interface SectionLabelProps {
  text: string;
  className?: string;
}

export function SectionLabel({ text, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="w-2 h-2 rounded-full bg-dourado" />
      <span className="label-section">{text}</span>
    </div>
  );
}
