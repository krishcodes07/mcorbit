import Image from "next/image";

interface BrandMarkProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

export function BrandMark({
  className = "h-10 w-10",
  size = 48,
  priority = false,
}: BrandMarkProps) {
  return (
    <Image
      src="/images/mcorbit-logo.png"
      alt="MCOrbit SMP crest logo"
      width={size}
      height={size}
      priority={priority}
      className={`shrink-0 object-contain select-none ${className}`}
    />
  );
}
