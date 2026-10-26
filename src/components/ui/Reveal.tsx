export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
      className={`${className} reveal`}
    >
      {children}
    </div>
  );
}
