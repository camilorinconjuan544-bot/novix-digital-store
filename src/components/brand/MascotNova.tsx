"use client";

import { motion } from "framer-motion";
import {
  NovaChestFur,
  NovaHeadFur,
  NovaJacketFolds,
  NovaPantsFolds,
  NovaTailFur,
} from "@/components/brand/NovaTexture";

type NovaExpression =
  | "smile"
  | "neutral"
  | "wink"
  | "surprised"
  | "thinking"
  | "celebrate"
  | "tired"
  | "smirk";

type NovaPose = "hero" | "wave" | "point" | "loading" | "support" | "404" | "promo";

type Props = {
  reduced?: boolean;
  className?: string;
  label?: string;
  expression?: NovaExpression;
  pose?: NovaPose;
  viewBox?: string;
  back?: boolean;
  bare?: boolean;
};

/**
 * NØVA — mascota de marca de NØVIX.
 * Ilustración vectorial de cuerpo entero: zorro neón con chaqueta varsity,
 * cargo pants, tenis con suela neón, cadena con dije Ø, audífonos al cuello,
 * cola trabajada y escenario neón con luces volumétricas.
 */
export function MascotNova({
  reduced = false,
  className,
  label,
  expression = "smile",
  pose = "hero",
  viewBox = "0 0 460 600",
  back = false,
  bare = false,
}: Props) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <radialGradient id="nvx-bg" cx="50%" cy="36%" r="74%">
          <stop offset="0" stopColor="#2E1049" />
          <stop offset="0.55" stopColor="#120A1E" />
          <stop offset="1" stopColor="#08080B" />
        </radialGradient>
        <radialGradient id="nvx-halo" cx="50%" cy="42%" r="58%">
          <stop offset="0" stopColor="#A020F0" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#5B0E86" stopOpacity="0.15" />
          <stop offset="1" stopColor="#08080B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nvx-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF2E9A" />
          <stop offset="0.5" stopColor="#00D9FF" />
          <stop offset="1" stopColor="#B7FF00" />
        </linearGradient>
        <linearGradient id="nvx-holo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00D9FF" stopOpacity="0.6" />
          <stop offset="1" stopColor="#FF2E9A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nvx-beam1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00D9FF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#00D9FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nvx-beam2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A020F0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#A020F0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nvx-spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="nvx-fur" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#7A5FA0" />
          <stop offset="0.45" stopColor="#3A2A55" />
          <stop offset="1" stopColor="#1A1024" />
        </linearGradient>
        <linearGradient id="nvx-fur2" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#8A6FB0" />
          <stop offset="0.5" stopColor="#4A3568" />
          <stop offset="1" stopColor="#241A34" />
        </linearGradient>
        <linearGradient id="nvx-cream" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#FFF3E0" />
          <stop offset="1" stopColor="#D8C8E8" />
        </linearGradient>
        <linearGradient id="nvx-jacket" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#3E2C5C" />
          <stop offset="0.5" stopColor="#1A1226" />
          <stop offset="1" stopColor="#0A0710" />
        </linearGradient>
        <linearGradient id="nvx-sleeve" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#F0E6D8" />
          <stop offset="1" stopColor="#C9B8D8" />
        </linearGradient>
        <linearGradient id="nvx-pants" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#33254A" />
          <stop offset="0.5" stopColor="#160F20" />
          <stop offset="1" stopColor="#08060C" />
        </linearGradient>
        <linearGradient id="nvx-sneaker" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F0E6D8" />
          <stop offset="1" stopColor="#C9B8D8" />
        </linearGradient>
        <radialGradient id="nvx-iris" cx="42%" cy="38%" r="62%">
          <stop offset="0" stopColor="#F5FFB0" />
          <stop offset="0.32" stopColor="#B7FF00" />
          <stop offset="0.68" stopColor="#00D9FF" />
          <stop offset="1" stopColor="#7A1FC0" />
        </radialGradient>
        <linearGradient id="nvx-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7A5FA0" />
          <stop offset="0.55" stopColor="#2A1E3A" />
          <stop offset="1" stopColor="#120C1A" />
        </linearGradient>
        <linearGradient id="nvx-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E2DDEA" />
          <stop offset="0.5" stopColor="#6A627C" />
          <stop offset="1" stopColor="#2A2436" />
        </linearGradient>
        <linearGradient id="nvx-nose" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#3A3348" />
          <stop offset="1" stopColor="#0A0810" />
        </linearGradient>
        <linearGradient id="nvx-ear-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C86BFF" />
          <stop offset="1" stopColor="#6A1FA8" />
        </linearGradient>
        <linearGradient id="nvx-ear-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6BEAFF" />
          <stop offset="1" stopColor="#0A8FB0" />
        </linearGradient>
        <radialGradient id="nvx-forehead" cx="50%" cy="28%" r="62%">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nvx-chest-light" cx="50%" cy="38%" r="62%">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nvx-vignette" cx="50%" cy="45%" r="70%">
          <stop offset="0.55" stopColor="#08080B" stopOpacity="0" />
          <stop offset="1" stopColor="#08080B" stopOpacity="0.62" />
        </radialGradient>
        <pattern id="nvx-fur-tex" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <path d="M0 10L5 5M5 10L10 5" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.05" />
        </pattern>
        <filter id="nvx-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="nvx-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <clipPath id="nvx-jacket-clip">
          <path d="M150 280C150 260 175 250 230 250C285 250 310 260 310 280L295 430C288 445 265 452 230 452C195 452 172 445 165 430Z" />
        </clipPath>
        <clipPath id="nvx-pants-clip">
          <path d="M188 436C184 468 180 500 178 530L176 558H210L212 530C214 500 216 468 220 436Z" />
          <path d="M240 436C244 468 250 500 256 530L262 558H296L290 530C284 500 276 468 272 436Z" />
        </clipPath>
      </defs>

      {!bare && (
        <>
          {/* fondo / escenario */}
          <rect x="0" y="0" width="460" height="600" fill="url(#nvx-bg)" />
      <circle cx="230" cy="280" r="210" fill="none" stroke="url(#nvx-ring)" strokeWidth="2" opacity="0.5" />
      <circle cx="230" cy="280" r="180" fill="none" stroke="#00D9FF" strokeWidth="1" opacity="0.2" strokeDasharray="4 10" />
      <ellipse cx="230" cy="320" rx="220" ry="200" fill="url(#nvx-halo)" />
      <g opacity="0.22" fill="#120A1E" stroke="#00D9FF" strokeWidth="0.8">
        <rect x="18" y="310" width="34" height="210" />
        <rect x="56" y="348" width="26" height="172" />
        <rect x="86" y="286" width="40" height="234" />
        <rect x="332" y="316" width="38" height="204" />
        <rect x="374" y="354" width="28" height="166" />
        <rect x="406" y="296" width="36" height="224" />
      </g>
      <g fill="#00D9FF" opacity="0.22">
        <rect x="26" y="326" width="4" height="6" /><rect x="36" y="326" width="4" height="6" />
        <rect x="26" y="344" width="4" height="6" /><rect x="36" y="344" width="4" height="6" />
        <rect x="94" y="302" width="4" height="6" /><rect x="106" y="302" width="4" height="6" />
        <rect x="94" y="320" width="4" height="6" /><rect x="106" y="320" width="4" height="6" />
        <rect x="340" y="332" width="4" height="6" /><rect x="352" y="332" width="4" height="6" />
        <rect x="340" y="350" width="4" height="6" /><rect x="352" y="350" width="4" height="6" />
        <rect x="414" y="312" width="4" height="6" /><rect x="426" y="312" width="4" height="6" />
      </g>
      <path d="M180 0L280 0L350 600H110Z" fill="url(#nvx-spot)" opacity="0.12" />
      <g opacity="0.25">
        <path d="M110 0L170 600H120Z" fill="url(#nvx-beam1)" />
        <path d="M330 0L290 600H350Z" fill="url(#nvx-beam2)" />
      </g>
      <g opacity="0.35" stroke="#00D9FF" strokeWidth="1">
        <path d="M0 520H460M0 540H460M0 560H460M0 580H460M0 600H460" />
        <path d="M40 520L0 600M100 520L70 600M160 520L140 600M220 520L210 600M280 520L290 600M340 520L360 600M400 520L430 600M460 520L470 600" />
      </g>
      <text x="230" y="566" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="90" fill="#FFFFFF" opacity="0.03" letterSpacing="8">NØVIX</text>
      <text x="430" y="300" transform="rotate(90 430 300)" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="40" fill="#FF2E9A" opacity="0.06" letterSpacing="6">NØVIX</text>
      <ellipse cx="230" cy="574" rx="104" ry="12" fill="#00D9FF" opacity="0.12" filter="url(#nvx-soft)" />
      <ellipse cx="230" cy="574" rx="62" ry="6" fill="#FF2E9A" opacity="0.15" filter="url(#nvx-soft)" />
      <ellipse cx="230" cy="548" rx="92" ry="16" fill="#FF2E9A" opacity="0.1" filter="url(#nvx-soft)" />
      <ellipse cx="230" cy="500" rx="170" ry="70" fill="#FF2E9A" opacity="0.05" filter="url(#nvx-soft)" />
      <g fill="#F5F3EE">
        <circle cx="60" cy="120" r="1.5" opacity="0.5" />
        <circle cx="400" cy="170" r="2" opacity="0.4" />
        <circle cx="90" cy="420" r="1.5" opacity="0.4" />
        <circle cx="380" cy="440" r="1.5" opacity="0.3" />
        <circle cx="340" cy="90" r="1" opacity="0.5" />
        <circle cx="120" cy="300" r="1" opacity="0.35" />
      </g>
        </>
      )}

      <motion.g
        animate={reduced ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* cola */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "95% 95%" }}
          animate={reduced ? undefined : { rotate: [-3.5, 3.5, -3.5] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M190 452C110 440 60 370 70 300C78 245 108 220 134 218" fill="none" stroke="#08080B" strokeWidth="70" strokeLinecap="round" opacity="0.7" />
          <path d="M190 452C110 440 60 370 70 300C78 245 108 220 134 218" fill="none" stroke="url(#nvx-tail)" strokeWidth="64" strokeLinecap="round" />
          <path d="M190 452C110 440 60 370 70 300C78 245 108 220 134 218" fill="none" stroke="#0B0810" strokeWidth="30" strokeLinecap="round" opacity="0.25" />
          <path d="M184 446C116 434 70 366 80 302C88 254 112 228 132 224" fill="none" stroke="#A98CC8" strokeWidth="10" strokeLinecap="round" opacity="0.22" />
          <NovaTailFur />
          <path d="M86 398C76 386 66 384 58 392C66 404 76 408 86 398Z" fill="#2A2138" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M62 338C52 326 42 326 36 334C44 346 54 350 62 338Z" fill="#2A2138" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M78 286C72 272 62 270 56 278C64 290 72 294 78 286Z" fill="#2A2138" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M134 218C120 190 92 188 80 204C90 232 116 240 134 218Z" fill="url(#nvx-cream)" stroke="#4B4059" strokeWidth="2" />
          <path d="M134 218C120 190 92 188 80 204C90 232 116 240 134 218Z" fill="none" stroke="#A020F0" strokeWidth="2" opacity="0.15" />
          <path d="M122 212C110 198 96 196 88 206" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <circle cx="134" cy="218" r="18" fill="#FF2E9A" opacity="0.18" filter="url(#nvx-soft)" />
          <path d="M146 206C156 200 166 202 172 210" fill="none" stroke="#00D9FF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M150 198C162 190 176 192 184 202" fill="none" stroke="#FF2E9A" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
          <path d="M90 414C84 384 86 354 98 330" fill="none" stroke="#A98CC8" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          <path d="M74 352C72 330 78 310 88 296" fill="none" stroke="#A98CC8" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          <path d="M120 430C112 404 110 378 118 354" fill="none" stroke="#A98CC8" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          <path d="M100 400C94 378 94 356 102 336" fill="none" stroke="#A98CC8" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          <path d="M84 368C80 348 82 328 90 310" fill="none" stroke="#A98CC8" strokeWidth="2" strokeLinecap="round" opacity="0.28" />
          <path d="M72 336C70 318 74 300 82 286" fill="none" stroke="#A98CC8" strokeWidth="2" strokeLinecap="round" opacity="0.26" />
        </motion.g>

        {/* piernas / cargo pants */}
        <path d="M188 436C184 468 180 500 178 530L176 558H210L212 530C214 500 216 468 220 436Z" fill="url(#nvx-pants)" stroke="#4B4059" strokeWidth="2.5" />
        <path d="M188 436C184 468 180 500 178 530L176 558H210L212 530C214 500 216 468 220 436Z" fill="url(#nvx-fur-tex)" opacity="0.4" />
        <path d="M184 470H218M182 500H214" stroke="#B7FF00" strokeWidth="1.5" opacity="0.4" />
        <path d="M186 500H202V522H186Z" fill="#0D0A13" stroke="#4B4059" strokeWidth="1.5" />
        <path d="M198 470L204 500" stroke="#B9B3C6" strokeWidth="1.5" strokeDasharray="2 3" opacity="0.5" />

        <path d="M240 436C244 468 250 500 256 530L262 558H296L290 530C284 500 276 468 272 436Z" fill="url(#nvx-pants)" stroke="#4B4059" strokeWidth="2.5" />
        <path d="M240 436C244 468 250 500 256 530L262 558H296L290 530C284 500 276 468 272 436Z" fill="url(#nvx-fur-tex)" opacity="0.4" />
        <path d="M242 470H276M246 500H280" stroke="#B7FF00" strokeWidth="1.5" opacity="0.4" />
        <path d="M258 500H274V522H258Z" fill="#0D0A13" stroke="#4B4059" strokeWidth="1.5" />
        <path d="M262 470L256 500" stroke="#B9B3C6" strokeWidth="1.5" strokeDasharray="2 3" opacity="0.5" />

        <NovaPantsFolds />
        <ellipse cx="198" cy="500" rx="12" ry="18" fill="#FFFFFF" opacity="0.05" />
        <ellipse cx="262" cy="500" rx="12" ry="18" fill="#FFFFFF" opacity="0.05" />

        {/* tenis */}
        <path d="M168 552C168 544 178 540 190 544L216 554C222 557 222 566 214 568H174C168 568 166 560 168 552Z" fill="url(#nvx-sneaker)" stroke="#4B4059" strokeWidth="2.5" />
        <path d="M170 560H218" stroke="#B7FF00" strokeWidth="3" opacity="0.8" />
        <path d="M180 548L184 558M190 546L194 558M200 548L204 558" stroke="#4B4059" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M168 552C168 544 178 540 190 544" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.4" />

        <path d="M246 552C246 544 256 540 268 544L294 554C300 557 300 566 292 568H252C246 568 244 560 246 552Z" fill="url(#nvx-sneaker)" stroke="#4B4059" strokeWidth="2.5" />
        <path d="M248 560H296" stroke="#B7FF00" strokeWidth="3" opacity="0.8" />
        <path d="M258 548L262 558M268 546L272 558M278 548L282 558" stroke="#4B4059" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M246 552C246 544 256 540 268 544" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.4" />
        <path d="M190 544L216 554" stroke="#4B4059" strokeWidth="2" />
        <path d="M174 552C182 548 190 550 196 554" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" />
        <path d="M268 544L294 554" stroke="#4B4059" strokeWidth="2" />
        <path d="M252 552C260 548 268 550 274 554" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" />

        {/* chaqueta varsity */}
        <path d="M150 280C150 260 175 250 230 250C285 250 310 260 310 280L295 430C288 445 265 452 230 452C195 452 172 445 165 430Z" fill="url(#nvx-jacket)" stroke="#4B4059" strokeWidth="2.5" />
        <path d="M150 280C150 260 175 250 230 250C285 250 310 260 310 280L295 430C288 445 265 452 230 452C195 452 172 445 165 430Z" fill="url(#nvx-fur-tex)" opacity="0.5" />
        <path d="M150 280C150 260 175 250 230 250L216 276C196 282 180 292 174 308L165 430C158 410 154 350 150 280Z" fill="#08080B" opacity="0.3" />
        <path d="M310 280C310 260 285 250 230 250L244 276C264 282 280 292 286 308L295 430C302 410 306 350 310 280Z" fill="#08080B" opacity="0.22" />
        <ellipse cx="230" cy="330" rx="62" ry="80" fill="url(#nvx-chest-light)" opacity="0.3" />

        <NovaJacketFolds />

        {/* cremallera */}
        <path d="M230 268V452" stroke="#514A63" strokeWidth="2.5" />
        <path d="M226 280V448" stroke="#B9B3C6" strokeWidth="0.8" strokeDasharray="2 4" opacity="0.4" />
        <g stroke="#8A7FA0" strokeWidth="1.2" opacity="0.5">
          <path d="M226 290H234M226 300H234M226 310H234M226 320H234M226 330H234M226 340H234M226 350H234M226 360H234M226 370H234M226 380H234M226 390H234M226 400H234M226 410H234M226 420H234M226 430H234M226 440H234" />
        </g>

        {/* bolsillos */}
        <path d="M180 390H212L208 418H184Z" fill="#0D0A13" stroke="#4B4059" strokeWidth="1.5" opacity="0.85" />
        <path d="M248 390H280L276 418H252Z" fill="#0D0A13" stroke="#4B4059" strokeWidth="1.5" opacity="0.85" />
        <path d="M184 394H208M252 394H276" stroke="#B9B3C6" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />

        {/* bolso cruzado */}
        <g>
          <path d="M300 272L186 424" stroke="#08080B" strokeWidth="16" strokeLinecap="round" opacity="0.6" />
          <path d="M300 272L186 424" stroke="#2A2138" strokeWidth="12" strokeLinecap="round" />
          <path d="M300 272L186 424" stroke="#FF2E9A" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          <path d="M296 268L190 420" stroke="#B9B3C6" strokeWidth="1" strokeDasharray="3 4" opacity="0.35" />
          <path d="M188 420L184 430" stroke="#B9B3C6" strokeWidth="2" opacity="0.6" />
          <path d="M300 272L306 282" stroke="#B9B3C6" strokeWidth="2" opacity="0.6" />
          <path d="M158 414H222L216 468C215 474 210 478 204 478H174C168 478 163 474 162 468Z" fill="#1E1828" stroke="#4B4059" strokeWidth="2.5" />
          <path d="M158 414H222L218 444H162Z" fill="#2A2138" stroke="#4B4059" strokeWidth="2" />
          <path d="M158 414H222L218 444H162Z" fill="none" stroke="#FF2E9A" strokeWidth="1.5" opacity="0.5" />
          <path d="M162 418H218" stroke="#FFFFFF" strokeWidth="2" opacity="0.1" />
          <path d="M162 448H218M162 460H216" stroke="#B9B3C6" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />
          <path d="M160 452H178V472H160Z" fill="#0D0A13" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M164 456H174" stroke="#B9B3C6" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
          <rect x="184" y="440" width="14" height="10" rx="2" fill="url(#nvx-metal)" />
          <path d="M188 445H194" stroke="#0D0A13" strokeWidth="1.5" />
          <g transform="translate(200 458)">
            <circle r="9" fill="#0D0A13" stroke="#FF2E9A" strokeWidth="2.5" />
            <path d="M-5 5L5 -5" stroke="#FF2E9A" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <path d="M222 414L216 468" stroke="#FF2E9A" strokeWidth="1.5" opacity="0.4" />
          <ellipse cx="190" cy="480" rx="34" ry="8" fill="#08080B" opacity="0.35" filter="url(#nvx-soft)" />
        </g>

        {/* bajo acanalado */}
        <path d="M170 430H290" stroke="#4B4059" strokeWidth="2" />
        <g stroke="#4B4059" strokeWidth="1.5" opacity="0.6">
          <path d="M178 434V446M188 436V448M198 437V449M208 438V450M218 438V450M238 438V450M248 438V450M258 437V449M268 436V448M278 434V446" />
        </g>

        {/* capucha */}
        <path d="M172 270C192 254 210 248 230 248C250 248 268 254 288 270L276 298C260 284 246 278 230 278C214 278 200 284 184 298Z" fill="#1E1A28" stroke="#332C40" strokeWidth="1.5" />
        <path d="M180 272C198 258 214 252 230 252C246 252 262 258 280 272" fill="none" stroke="#B9B3C6" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
        <path d="M210 280C206 300 204 316 206 332" stroke="#B9B3C6" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <path d="M250 280C254 300 256 316 254 332" stroke="#B9B3C6" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <rect x="203" y="332" width="6" height="10" rx="2" fill="url(#nvx-metal)" />
        <rect x="251" y="332" width="6" height="10" rx="2" fill="url(#nvx-metal)" />

        <NovaChestFur />

        {/* cadena */}
        <path d="M200 272C210 292 220 300 230 300C240 300 250 292 260 272" fill="none" stroke="#B9B3C6" strokeWidth="2" strokeDasharray="2 3" opacity="0.7" />
        <g transform="translate(230 310)">
          <circle r="8" fill="#0D0A13" stroke="#B7FF00" strokeWidth="2" />
          <path d="M-4 4L4 -4" stroke="#B7FF00" strokeWidth="2" strokeLinecap="round" />
        </g>

        {back && (
          <g>
            <path d="M150 280C150 260 175 250 230 250C285 250 310 260 310 280L295 430C288 445 265 452 230 452C195 452 172 445 165 430Z" fill="url(#nvx-jacket)" stroke="#4B4059" strokeWidth="2.5" />
            <path d="M150 280C150 260 175 250 230 250C285 250 310 260 310 280L295 430C288 445 265 452 230 452C195 452 172 445 165 430Z" fill="url(#nvx-fur-tex)" opacity="0.5" />
            <path d="M150 280C150 260 175 250 230 250L216 276C196 282 180 292 174 308L165 430C158 410 154 350 150 280Z" fill="#08080B" opacity="0.3" />
            <path d="M310 280C310 260 285 250 230 250L244 276C264 282 280 292 286 308L295 430C302 410 306 350 310 280Z" fill="#08080B" opacity="0.22" />
            <path d="M172 270C192 254 210 248 230 248C250 248 268 254 288 270L276 298C260 284 246 278 230 278C214 278 200 284 184 298Z" fill="#1E1A28" stroke="#332C40" strokeWidth="1.5" />
            <g transform="translate(230 350)">
              <circle r="34" fill="none" stroke="#FF2E9A" strokeWidth="4" opacity="0.85" />
              <path d="M-24 24L24 -24" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" />
              <circle r="42" fill="none" stroke="#FF2E9A" strokeWidth="1" strokeDasharray="3 6" opacity="0.5" />
            </g>
            <text x="230" y="414" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="16" fill="#B7FF00" opacity="0.7" letterSpacing="4">NØVIX</text>
          </g>
        )}

        {/* brazo izquierdo levantado */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "85% 85%" }}
          animate={
            reduced
              ? undefined
              : pose === "wave"
                ? { rotate: [-18, -26, -12, -18] }
                : pose === "404"
                  ? { rotate: [-28, -36, -28] }
                  : pose === "hero"
                    ? { rotate: [0, 7, -3, 0] }
                    : { rotate: [0, 3, 0] }
          }
          transition={
            pose === "wave"
              ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
              : { duration: 1.8, repeat: Infinity, repeatDelay: 3.2, ease: "easeInOut" }
          }
        >
          <path d="M158 288C130 280 108 258 100 232C96 218 108 208 120 214C136 222 148 246 162 274L174 296Z" fill="url(#nvx-sleeve)" stroke="#4B4059" strokeWidth="2.5" />
          <path d="M154 280C132 268 116 248 110 228" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
          <rect x="94" y="238" width="32" height="20" rx="8" fill="#F5F3EE" stroke="#4B4059" strokeWidth="2" transform="rotate(-35 110 248)" />
          <path d="M98 246L126 236M100 252L128 242" stroke="#B7FF00" strokeWidth="2" opacity="0.7" />
          <ellipse cx="104" cy="218" rx="16" ry="14" fill="url(#nvx-cream)" stroke="#4B4059" strokeWidth="2" transform="rotate(-15 104 218)" />
          <path d="M84 196L104 156L124 196Z" fill="url(#nvx-holo)" opacity="0.3" />
          <path d="M104 156L104 192" stroke="#00D9FF" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
          <circle cx="104" cy="156" r="9" fill="none" stroke="#FF2E9A" strokeWidth="2" opacity="0.8" filter="url(#nvx-glow)" />
          <path d="M100 151L110 156L100 161Z" fill="#FF2E9A" />
          <rect x="82" y="188" width="44" height="36" rx="9" fill="#0D0A13" stroke="#00D9FF" strokeWidth="2" filter="url(#nvx-glow)" />
          {pose !== "404" && <path d="M96 198V214L112 206Z" fill="#FF2E9A" />}
          <rect x="86" y="192" width="36" height="28" rx="6" fill="none" stroke="#00D9FF" strokeWidth="1" opacity="0.4" />
          <circle cx="104" cy="206" r="18" fill="none" stroke="#FF2E9A" strokeWidth="1.5" opacity="0.45" />
          <circle cx="104" cy="206" r="24" fill="none" stroke="#00D9FF" strokeWidth="1" strokeDasharray="2 4" opacity="0.35" />
          <path d="M88 220C92 224 96 224 100 220M106 222C110 224 114 222 116 218" fill="none" stroke="#4B4059" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </motion.g>

        {pose === "loading" && (
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="104" cy="206" r="30" fill="none" stroke="#B7FF00" strokeWidth="2.5" strokeDasharray="10 14" opacity="0.8" />
            <circle cx="104" cy="206" r="36" fill="none" stroke="#FF2E9A" strokeWidth="1.5" strokeDasharray="3 8" opacity="0.5" />
          </motion.g>
        )}

        {/* brazo derecho */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "20% 0%" }}
          animate={
            reduced
              ? undefined
              : pose === "point" || pose === "promo"
                ? { rotate: [-32, -40, -32] }
                : pose === "404"
                  ? { rotate: [-45, -54, -45] }
                  : pose === "support"
                    ? { rotate: [-12, -8, -12] }
                    : undefined
          }
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M302 288C320 312 326 350 318 384C314 402 300 410 290 402C280 394 280 376 286 354L294 296Z" fill="url(#nvx-sleeve)" stroke="#4B4059" strokeWidth="2.5" />
          <path d="M306 302C318 330 322 358 316 382" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
          <rect x="282" y="392" width="28" height="20" rx="8" fill="#F5F3EE" stroke="#4B4059" strokeWidth="2" />
          <path d="M286 400L306 396" stroke="#B7FF00" strokeWidth="2" opacity="0.7" />
        </motion.g>

        {pose === "support" && (
          <g>
            <path d="M230 296L274 312V356C274 384 252 400 230 408C208 400 186 384 186 356V312Z" fill="#0D0A13" stroke="#00D9FF" strokeWidth="2.5" opacity="0.92" />
            <path d="M230 296L274 312V356C274 384 252 400 230 408C208 400 186 384 186 356V312Z" fill="none" stroke="#FF2E9A" strokeWidth="1" opacity="0.5" />
            <circle cx="230" cy="348" r="18" fill="none" stroke="#FF2E9A" strokeWidth="2.5" />
            <path d="M218 360L242 336" stroke="#00D9FF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M200 320H214M246 320H260" stroke="#B7FF00" strokeWidth="2" opacity="0.6" />
          </g>
        )}

        {pose === "point" && (
          <g>
            <path d="M318 258L344 240" stroke="#B7FF00" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            <path d="M338 238L346 236L342 244Z" fill="#B7FF00" opacity="0.9" />
            <circle cx="350" cy="232" r="10" fill="none" stroke="#FF2E9A" strokeWidth="2" opacity="0.6" />
          </g>
        )}

        {pose === "404" && (
          <g>
            <motion.g
              animate={reduced ? undefined : { y: [-4, 4, -4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <text x="330" y="160" fontFamily="Anton, sans-serif" fontSize="46" fill="#B7FF00" opacity="0.9">?</text>
              <text x="330" y="160" fontFamily="Anton, sans-serif" fontSize="46" fill="none" stroke="#00D9FF" strokeWidth="1" opacity="0.5">?</text>
            </motion.g>
            <text x="104" y="212" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="16" fill="#B7FF00">?</text>
            <path d="M86 232H126" stroke="#FF2E9A" strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
            <path d="M90 238H122" stroke="#B7FF00" strokeWidth="1.5" strokeDasharray="2 4" opacity="0.5" />
          </g>
        )}

        {pose === "promo" && (
          <g>
            <text x="336" y="300" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="12" fill="#FF2E9A" letterSpacing="3">PROMO</text>
            <g transform="translate(336 330)">
              <path d="M-26 -10H26L20 54H-20Z" fill="#0D0A13" stroke="#FF2E9A" strokeWidth="2.5" />
              <path d="M-14 -10C-14 -26 14 -26 14 -10" fill="none" stroke="#B7FF00" strokeWidth="2.5" />
              <text x="0" y="26" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="20" fill="#B7FF00">-20%</text>
              <path d="M-18 40H18" stroke="#00D9FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
            </g>
            <motion.g
              animate={reduced ? undefined : { scale: [0.9, 1.1, 0.9], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <path d="M300 250L306 264L320 266L310 276L312 290L300 283L288 290L290 276L280 266L294 264Z" fill="#B7FF00" opacity="0.9" />
            </motion.g>
          </g>
        )}

        {/* luces de borde */}
        <path d="M310 280C310 260 285 250 230 250" fill="none" stroke="#00D9FF" strokeWidth="2.5" opacity="0.5" />
        <path d="M150 280C150 260 175 250 230 250" fill="none" stroke="#FF2E9A" strokeWidth="2.5" opacity="0.45" />
        <path d="M295 430C302 410 306 350 310 280" fill="none" stroke="#00D9FF" strokeWidth="2" opacity="0.4" />
        <path d="M272 436C276 468 284 500 290 530" fill="none" stroke="#00D9FF" strokeWidth="2" opacity="0.35" />
        <path d="M176 558L178 530C180 500 184 468 188 436" fill="none" stroke="#A020F0" strokeWidth="2" opacity="0.35" />
        <path d="M290 440C296 480 298 520 296 552" fill="none" stroke="#00D9FF" strokeWidth="2.5" opacity="0.4" />
        <path d="M168 278C180 264 200 256 220 254" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.08" />
        <path d="M158 292C168 272 188 258 214 252" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.07" />
        <path d="M190 450C186 480 182 510 180 540" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.06" />
        <path d="M250 450C254 480 258 510 260 540" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.05" />
        <path d="M176 320C184 340 188 362 186 384" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.45" />
        <path d="M284 320C276 340 272 362 274 384" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.45" />
        <path d="M200 360C204 380 206 400 204 420" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
        <path d="M260 360C256 380 254 400 256 420" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
        <path d="M140 300C132 316 126 332 122 348" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
        <path d="M310 310C316 330 320 350 318 370" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
        <path d="M192 460C190 480 188 500 188 520" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
        <path d="M266 460C268 480 270 500 270 520" fill="none" stroke="#4B4059" strokeWidth="1.5" opacity="0.4" />
        <path d="M172 428H288" stroke="#0D0A13" strokeWidth="7" opacity="0.8" />
        <rect x="218" y="422" width="24" height="12" rx="3" fill="url(#nvx-metal)" />
        <path d="M224 428H236" stroke="#0D0A13" strokeWidth="2" />
        <ellipse cx="186" cy="548" rx="8" ry="3" fill="#FFFFFF" opacity="0.5" />
        <ellipse cx="266" cy="548" rx="8" ry="3" fill="#FFFFFF" opacity="0.5" />

        {/* audífonos al cuello */}
        <path d="M162 260C162 240 190 230 230 230C270 230 298 240 298 260" fill="none" stroke="#221D2C" strokeWidth="11" strokeLinecap="round" />
        <path d="M162 260C162 240 190 230 230 230C270 230 298 240 298 260" fill="none" stroke="#00D9FF" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        <rect x="148" y="262" width="28" height="48" rx="13" fill="#1B1722" stroke="url(#nvx-metal)" strokeWidth="2.5" />
        <rect x="284" y="262" width="28" height="48" rx="13" fill="#1B1722" stroke="url(#nvx-metal)" strokeWidth="2.5" />
        <ellipse cx="162" cy="286" rx="5" ry="13" fill="#A020F0" opacity="0.7" />
        <ellipse cx="298" cy="286" rx="5" ry="13" fill="#00D9FF" opacity="0.7" />
        <g transform="translate(298 298)">
          <circle r="7" fill="#0D0A13" stroke="#B7FF00" strokeWidth="2" />
          <path d="M-4 4L4 -4" stroke="#B7FF00" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* sombras suaves */}
        <ellipse cx="230" cy="262" rx="64" ry="18" fill="#08080B" opacity="0.55" filter="url(#nvx-soft)" />
        <ellipse cx="158" cy="330" rx="30" ry="50" fill="#08080B" opacity="0.3" filter="url(#nvx-soft)" />
        <ellipse cx="302" cy="330" rx="30" ry="50" fill="#08080B" opacity="0.3" filter="url(#nvx-soft)" />
        <ellipse cx="230" cy="450" rx="60" ry="14" fill="#08080B" opacity="0.4" filter="url(#nvx-soft)" />
        <path d="M150 280C150 330 158 400 170 440L190 436C178 390 172 330 172 282Z" fill="#08080B" opacity="0.28" filter="url(#nvx-soft)" />
        <path d="M310 280C310 330 302 400 290 440L270 436C282 390 288 330 288 282Z" fill="#08080B" opacity="0.24" filter="url(#nvx-soft)" />
        <path d="M180 450C178 490 176 520 176 548L210 548C210 520 212 490 214 450Z" fill="#08080B" opacity="0.2" filter="url(#nvx-soft)" />

        {/* cabeza */}
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          animate={reduced ? undefined : { rotate: [-2, 2, -2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="210" y="238" width="40" height="30" rx="13" fill="#1A1522" />

          {/* orejas */}
          <path d="M160 120L130 20L210 70Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="2.5" />
          <path d="M300 120L330 20L250 70Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="2.5" />
          <path d="M168 108L148 44L196 78Z" fill="url(#nvx-ear-left)" />
          <path d="M292 108L312 44L264 78Z" fill="url(#nvx-ear-right)" />
          <path d="M170 104L156 58L188 82Z" fill="#120F18" opacity="0.35" />
          <path d="M290 104L304 58L272 82Z" fill="#120F18" opacity="0.35" />
          <path d="M160 120L152 138L172 132Z" fill="url(#nvx-fur)" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M300 120L308 138L288 132Z" fill="url(#nvx-fur)" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M160 120L130 20L210 70" fill="none" stroke="#A020F0" strokeWidth="2" opacity="0.55" />
          <path d="M300 120L330 20L250 70" fill="none" stroke="#00D9FF" strokeWidth="2" opacity="0.55" />
          <path d="M162 96C158 84 156 72 156 62" fill="none" stroke="#C86BFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M298 96C302 84 304 72 304 62" fill="none" stroke="#6BEAFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <circle cx="154" cy="132" r="4" fill="none" stroke="#FF2E9A" strokeWidth="2" opacity="0.85" />
          <path d="M136 74L144 80L134 88Z" fill="#08080B" />

          {/* mejillas */}
          <path d="M150 172L112 186L130 198L118 208L148 204Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="2" />
          <path d="M310 172L348 186L330 198L342 208L312 204Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="2" />
          <path d="M128 194L144 200M134 202L146 206" stroke="#8A6FB0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          <path d="M332 194L316 200M326 202L314 206" stroke="#8A6FB0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

          {/* base de la cabeza */}
          <path d="M150 150C150 90 185 60 230 60C275 60 310 90 310 150C310 190 292 220 262 238L230 254L198 238C168 220 150 190 150 150Z" fill="url(#nvx-fur)" stroke="#4B4059" strokeWidth="2.5" />
          <path d="M150 150C150 90 185 60 230 60C275 60 310 90 310 150C310 190 292 220 262 238L230 254L198 238C168 220 150 190 150 150Z" fill="url(#nvx-forehead)" />
          <path d="M150 150C150 90 185 60 230 60C275 60 310 90 310 150C310 190 292 220 262 238L230 254L198 238C168 220 150 190 150 150Z" fill="url(#nvx-fur-tex)" opacity="0.7" />
          <path d="M150 150C150 90 185 60 230 60L216 84C192 92 174 112 168 138C162 166 168 194 184 216L198 238C168 220 150 190 150 150Z" fill="#08080B" opacity="0.28" />
          <path d="M292 90C304 112 310 130 310 150C310 190 292 220 262 238" fill="none" stroke="#00D9FF" strokeWidth="2.5" opacity="0.45" />
          <path d="M156 140C148 170 158 200 178 222" fill="none" stroke="#A020F0" strokeWidth="2.5" opacity="0.4" />
          <path d="M150 150C150 90 185 60 230 60" fill="none" stroke="#FF2E9A" strokeWidth="2.5" opacity="0.45" />
          <path d="M180 96C198 74 262 74 280 96C262 84 198 84 180 96Z" fill="#FFFFFF" opacity="0.1" />

          {/* mechón */}
          <path d="M204 62C212 42 228 34 246 40C234 48 224 56 218 70Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="1.5" />
          <path d="M214 78C220 66 230 62 238 68C230 74 224 82 222 90Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="1" />

          {/* pelaje */}
          <g stroke="#8A6FB0" strokeWidth="2" strokeLinecap="round" opacity="0.35">
            <path d="M168 148C164 162 164 176 168 190" />
            <path d="M176 134C170 150 168 168 172 186" />
            <path d="M292 148C296 162 296 176 292 190" />
            <path d="M284 134C290 150 292 168 288 186" />
            <path d="M196 92C192 104 190 116 192 128" />
            <path d="M264 92C268 104 270 116 268 128" />
            <path d="M164 158C160 170 160 182 164 194" />
            <path d="M172 146C166 160 164 176 168 192" />
            <path d="M288 158C292 170 292 182 288 194" />
            <path d="M280 146C286 160 288 176 284 192" />
            <path d="M206 84C202 96 200 108 202 120" />
            <path d="M254 84C258 96 260 108 258 120" />
            <path d="M186 118C182 128 180 138 182 148" />
            <path d="M274 118C278 128 280 138 278 148" />
          </g>
          <ellipse cx="178" cy="200" rx="10" ry="6" fill="#E86A8A" opacity="0.18" />
          <ellipse cx="282" cy="200" rx="10" ry="6" fill="#E86A8A" opacity="0.18" />
          <ellipse cx="190" cy="192" rx="9" ry="5" fill="#FFFFFF" opacity="0.16" />
          <ellipse cx="270" cy="192" rx="9" ry="5" fill="#FFFFFF" opacity="0.1" />

          <NovaHeadFur />

          {/* hocico */}
          <path d="M180 180C195 165 265 165 280 180C280 210 258 230 230 240C202 230 180 210 180 180Z" fill="url(#nvx-cream)" />
          <path d="M180 180C195 165 265 165 280 180C280 210 258 230 230 240C202 230 180 210 180 180Z" fill="url(#nvx-fur-tex)" opacity="0.3" />
          <path d="M224 168C226 184 226 194 228 202" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <path d="M234 172C236 184 237 194 237 202" stroke="#C9B8D8" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          <path d="M200 226C214 238 246 238 260 226C252 242 242 250 230 252C218 250 208 242 200 226Z" fill="#08080B" opacity="0.2" />
          <path d="M164 194C156 200 150 206 146 214" fill="none" stroke="#8A6FB0" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <path d="M296 194C304 200 310 206 314 214" fill="none" stroke="#8A6FB0" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <g fill="#8A6FB0" opacity="0.5">
            <circle cx="170" cy="212" r="1.8" />
            <circle cx="178" cy="218" r="1.8" />
            <circle cx="164" cy="222" r="1.8" />
            <circle cx="290" cy="212" r="1.8" />
            <circle cx="282" cy="218" r="1.8" />
            <circle cx="296" cy="222" r="1.8" />
          </g>

          {/* nariz */}
          <path d="M222 202C222 198 238 198 238 202C238 208 231 213 230 213C229 213 222 208 222 202Z" fill="url(#nvx-nose)" stroke="#08080B" strokeWidth="1" />
          <ellipse cx="226" cy="201" rx="3.2" ry="1.8" fill="#FFFFFF" opacity="0.55" />
          <ellipse cx="225" cy="205" rx="1.4" ry="0.9" fill="#08080B" opacity="0.7" />
          <ellipse cx="235" cy="205" rx="1.4" ry="0.9" fill="#08080B" opacity="0.7" />

          {/* boca */}
          {expression === "neutral" ? (
            <path d="M214 224H246" fill="none" stroke="#4B4059" strokeWidth="2.5" strokeLinecap="round" />
          ) : expression === "surprised" ? (
            <ellipse cx="230" cy="225" rx="8" ry="10" fill="#08080B" stroke="#4B4059" strokeWidth="2" />
          ) : expression === "thinking" ? (
            <path d="M214 226C222 230 238 230 246 226" fill="none" stroke="#4B4059" strokeWidth="2.5" strokeLinecap="round" />
          ) : expression === "celebrate" ? (
            <>
              <path d="M212 220C218 238 242 238 248 220C240 229 220 229 212 220Z" fill="#08080B" stroke="#4B4059" strokeWidth="2" />
              <path d="M220 231C226 237 234 237 240 231" fill="none" stroke="#E86A8A" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : expression === "tired" ? (
            <path d="M218 224C222 232 238 232 242 224C238 230 222 230 218 224Z" fill="#08080B" stroke="#4B4059" strokeWidth="2" />
          ) : expression === "smirk" ? (
            <>
              <path d="M230 213C226 222 217 226 210 224M230 213C238 220 247 218 253 210" fill="none" stroke="#4B4059" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M216 228C223 233 237 233 244 228" fill="none" stroke="#C9C0D8" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </>
          ) : (
            <>
              <path d="M230 213C226 222 217 226 210 224M230 213C236 219 243 221 250 217" fill="none" stroke="#4B4059" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M250 217C256 214 262 215 266 220" fill="none" stroke="#4B4059" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
              <path d="M216 228C223 233 237 233 244 228" fill="none" stroke="#C9C0D8" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            </>
          )}

          {/* ojos */}
          <g>
            {/* ojo izquierdo */}
            {expression === "wink" ? (
              <path d="M184 160C192 168 208 168 216 158" fill="none" stroke="#4B4059" strokeWidth="3" strokeLinecap="round" />
            ) : (
              <g transform={expression === "surprised" ? "translate(202 159) scale(1.12) translate(-202 -159)" : undefined}>
                <path d="M182 160C188 147 205 143 218 152C210 169 193 173 182 160Z" fill="#08080B" />
                <ellipse cx="202" cy="159" rx="14" ry="17" fill="url(#nvx-iris)" filter="url(#nvx-glow)" />
                <g stroke="#08080B" strokeWidth="1" opacity="0.25">
                  <path d="M202 147V155M194 151L198 157M210 151L206 157M192 160H200M212 160H220" />
                </g>
                <ellipse cx="202" cy="161" rx="6" ry="9" fill="#08080B" />
                <circle cx="196" cy="152" r="4.5" fill="#FFFFFF" />
                <circle cx="207" cy="168" r="2.3" fill="#FFFFFF" opacity="0.85" />
                <path d="M184 149C190 143 197 141 204 143" fill="none" stroke="#F5F3EE" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
              </g>
            )}
            {/* ojo derecho: señal Ø */}
            <path d="M242 152C255 143 272 147 278 160C267 173 250 169 242 152Z" fill="#08080B" />
            <circle cx="260" cy="159" r="14" fill="#FF2E9A" opacity="0.15" filter="url(#nvx-soft)" />
            <circle cx="260" cy="159" r="9" fill="none" stroke="#FF2E9A" strokeWidth="2.5" filter="url(#nvx-glow)" />
            <path d="M254 165L266 153" stroke="#00D9FF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="260" cy="159" r="13" fill="none" stroke="#FF2E9A" strokeWidth="1" opacity="0.3" />
            <circle cx="255" cy="153" r="2" fill="#FFFFFF" opacity="0.85" />
          </g>

          {/* párpados */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "top" }}
            initial={{ scaleY: expression === "tired" ? 0.55 : 0 }}
            animate={reduced || expression === "wink" || expression === "surprised" || expression === "tired" ? undefined : { scaleY: [0, 1, 0] }}
            transition={{ duration: 0.24, repeat: Infinity, repeatDelay: 4.2, times: [0, 0.5, 1], ease: "easeInOut" }}
          >
            <rect x="182" y="143" width="40" height="36" rx="18" fill="url(#nvx-fur)" />
            <rect x="240" y="143" width="40" height="36" rx="18" fill="url(#nvx-fur)" />
          </motion.g>

          {/* cejas */}
          {expression === "neutral" ? (
            <>
              <path d="M182 140H208" fill="none" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M252 140H278" fill="none" stroke="#A020F0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            </>
          ) : expression === "tired" ? (
            <>
              <path d="M180 146C189 142 200 144 208 150" fill="none" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M252 146C260 144 270 146 278 152" fill="none" stroke="#A020F0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            </>
          ) : expression === "smirk" ? (
            <>
              <path d="M180 132C189 124 200 124 208 131" fill="none" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M252 141C260 137 270 139 278 145" fill="none" stroke="#A020F0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            </>
          ) : expression === "surprised" || expression === "celebrate" ? (
            <>
              <path d="M180 132C189 124 200 124 208 131" fill="none" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M252 132C260 124 270 126 278 133" fill="none" stroke="#A020F0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            </>
          ) : expression === "thinking" ? (
            <>
              <path d="M180 134C189 126 200 126 208 132" fill="none" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M252 146C260 143 270 145 278 149" fill="none" stroke="#A020F0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            </>
          ) : (
            <>
              <path d="M180 138C189 129 200 129 208 136" fill="none" stroke="#00D9FF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M252 141C260 137 270 139 278 145" fill="none" stroke="#A020F0" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            </>
          )}

          {/* Ø de la frente */}
          <g transform="translate(230 108)">
            <circle r="13" fill="#0D0A13" stroke="#4B4059" strokeWidth="1.5" />
            <circle r="11" fill="none" stroke="#B7FF00" strokeWidth="3" />
            <path d="M-7 7L7 -7" stroke="#B7FF00" strokeWidth="3" strokeLinecap="round" />
            <path d="M-5 5L5 -5" stroke="#F5FFB0" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
            <circle r="11" fill="none" stroke="#B7FF00" strokeWidth="3" opacity="0.35" filter="url(#nvx-glow)" />
          </g>

          {back && (
            <g>
              <path d="M150 150C150 90 185 60 230 60C275 60 310 90 310 150C310 190 292 220 262 238L230 254L198 238C168 220 150 190 150 150Z" fill="url(#nvx-forehead)" />
              <path d="M150 150C150 90 185 60 230 60C275 60 310 90 310 150C310 190 292 220 262 238L230 254L198 238C168 220 150 190 150 150Z" fill="url(#nvx-fur-tex)" opacity="0.7" />
              <g stroke="#8A6FB0" strokeWidth="2" strokeLinecap="round" opacity="0.35">
                <path d="M180 120C190 100 210 90 230 90" />
                <path d="M280 120C270 100 250 90 230 90" />
                <path d="M200 140C210 120 220 110 230 110" />
                <path d="M260 140C250 120 240 110 230 110" />
                <path d="M184 180C194 160 208 150 222 146" />
                <path d="M276 180C266 160 252 150 238 146" />
              </g>
              <path d="M204 62C212 42 228 34 246 40C234 48 224 56 218 70Z" fill="url(#nvx-fur2)" stroke="#4B4059" strokeWidth="1.5" />
              <path d="M230 200C238 212 238 224 230 234C222 224 222 212 230 200Z" fill="#2A2138" stroke="#4B4059" strokeWidth="1.2" />
              <path d="M156 140C148 170 158 200 178 222" fill="none" stroke="#A020F0" strokeWidth="2.5" opacity="0.3" />
              <path d="M292 90C304 112 310 130 310 150" fill="none" stroke="#00D9FF" strokeWidth="2.5" opacity="0.3" />
            </g>
          )}
        </motion.g>
      </motion.g>

      {/* sello holográfico */}
      <motion.g
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.4"
      >
        <circle cx="70" cy="86" r="30" fill="none" stroke="#FF2E9A" strokeWidth="1.5" strokeDasharray="3 5" />
        <circle cx="70" cy="86" r="22" fill="none" stroke="#00D9FF" strokeWidth="1" opacity="0.6" />
        <g transform="translate(70 86)">
          <circle r="10" fill="none" stroke="#FF2E9A" strokeWidth="2" />
          <path d="M-6 6L6 -6" stroke="#FF2E9A" strokeWidth="2" strokeLinecap="round" />
        </g>
        <text x="70" y="128" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6" letterSpacing="2" fill="#00D9FF">SIGNAL</text>
      </motion.g>

      {!bare && (
        <rect x="0" y="0" width="460" height="600" fill="url(#nvx-vignette)" opacity="0.42" pointerEvents="none" />
      )}
    </svg>
  );
}
