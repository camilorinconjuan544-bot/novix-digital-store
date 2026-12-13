import { MascotNova } from "@/components/brand/MascotNova";

type Pose = "wave" | "support" | "point";

export function NovaGuide({
  message,
  pose = "wave",
  className,
}: {
  message: string;
  pose?: Pose;
  className?: string;
}) {
  return (
    <div className={`flex items-end gap-3 ${className ?? ""}`}>
      <MascotNova pose={pose} bare label="NØVA, guía de NØVIX" className="h-32 w-auto shrink-0" />
      <div className="mb-3 max-w-xs border border-[#26262C] bg-[#101013] px-4 py-3 text-[0.8rem] leading-relaxed text-[#C9C5D0]">
        {message}
      </div>
    </div>
  );
}
