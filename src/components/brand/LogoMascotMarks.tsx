import { MascotNova } from "@/components/brand/MascotNova";

type MarkProps = {
  className?: string;
  uid?: string;
};

export function NovaBadgeMark({ className }: MarkProps) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <div className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-white/80 bg-[#08080c] shadow-[0_0_30px_rgba(163,230,53,0.18)]">
        <div className="absolute inset-[7%] overflow-hidden rounded-full bg-[#0d0f13]">
          <MascotNova bare viewBox="128 20 204 250" className="h-full w-full" label="NØVA" />
        </div>
      </div>
      <div className="absolute inset-0 rounded-full border-2 border-[#a3e635]/45" />
      <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#a3e635] shadow-[0_0_10px_#a3e635]" />
      <div className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-[#f472b6]" />
    </div>
  );
}

export function NovaStickerMark({ className }: MarkProps) {
  return (
    <div className={`relative rotate-[-6deg] ${className ?? ""}`}>
      <div className="absolute inset-[2%] overflow-hidden rounded-[24%] border-[3px] border-[#a3e635] bg-[#08080c] shadow-[0_0_30px_rgba(163,230,53,0.2)]">
        <MascotNova bare viewBox="56 16 348 548" className="h-full w-full scale-110" label="NØVA" />
      </div>
      <div className="absolute inset-0 rounded-[24%] border border-white/25" />
      <div className="absolute -right-1 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#f472b6] font-mono text-[0.35rem] font-bold text-[#07070a]">
        12
      </div>
    </div>
  );
}

export function NovaStampMark({ className }: MarkProps) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <div className="absolute inset-0 rounded-full border-[3px] border-[#d8c3a5] bg-[#08080c] shadow-[0_0_30px_rgba(216,195,165,0.18)]" />
      <div className="absolute inset-[9%] overflow-hidden rounded-full bg-[#0d0f13]">
        <MascotNova bare viewBox="140 36 180 226" className="h-full w-full" label="NØVA" />
      </div>
      <div className="absolute inset-[2%] rounded-full border border-dashed border-[#a3e635]/55" />
      <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 rounded-full border border-[#a3e635] bg-[#a3e635] px-2 py-0.5 font-mono text-[0.32rem] font-bold text-[#07070a]">
        12
      </div>
      <div className="absolute left-[10%] top-[12%] h-1 w-1 rounded-full bg-[#f472b6]" />
    </div>
  );
}

export function NovaSilhouetteMark({ className }: MarkProps) {
  return (
    <div className={`relative overflow-hidden border border-white/15 bg-[#08080c] ${className ?? ""}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(163,230,53,0.10),transparent_65%)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <MascotNova bare viewBox="56 16 348 548" className="h-[96%] w-auto [filter:brightness(0)_invert(1)] opacity-80" label="NØVA" />
      </div>
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0,transparent_3px,rgba(255,255,255,0.035)_3px,rgba(255,255,255,0.035)_4px)]" />
      <div className="absolute inset-x-0 bottom-0 h-[5%] bg-[#a3e635]" />
      <div className="absolute left-[5%] top-[5%] font-mono text-[0.3rem] uppercase tracking-[0.16em] text-[#a3e635]">NØVA / 12</div>
      <div className="absolute right-[5%] top-[5%] h-2 w-2 rounded-full bg-[#f472b6]" />
    </div>
  );
}
