type Props = { className?: string; size?: "sm" | "md" | "lg" | "xl" };

const sizes = {
  sm: "text-xl",
  md: "text-3xl",
  lg: "text-6xl md:text-7xl",
  xl: "text-7xl md:text-8xl lg:text-9xl",
};

export default function Wordmark({ className = "", size = "md" }: Props) {
  return (
    <span
      className={`font-display font-light tracking-tight leading-none ${sizes[size]} ${className}`}
      style={{ letterSpacing: "-0.03em" }}
    >
      jupiter
    </span>
  );
}
