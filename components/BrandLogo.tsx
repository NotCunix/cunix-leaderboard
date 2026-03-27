import Image from "next/image";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.35rem] border border-white/20 bg-white/10 shadow-[0_14px_30px_rgba(0,0,0,0.18)] ${
        compact ? "h-14 w-14" : "h-20 w-20"
      }`}
    >
      <Image
        src="/cunix avatar.png"
        alt="Cunix Rewards avatar"
        fill
        sizes={compact ? "56px" : "80px"}
        className="object-cover"
        priority
      />
    </div>
  );
}
