export function MascotNovaPremium({
  className,
  label = "NØVA, mascota de NØVIX, edición calavera",
  viewBox = "0 0 640 800",
}: {
  className?: string;
  label?: string;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="mnp-bg" cx="58%" cy="32%" r="78%">
          <stop offset="0" stopColor="#12324A" />
          <stop offset="0.42" stopColor="#0B1822" />
          <stop offset="1" stopColor="#070707" />
        </radialGradient>
        <radialGradient id="mnp-cyan" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#35E0F0" stopOpacity="0.38" />
          <stop offset="1" stopColor="#35E0F0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mnp-cobalt" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#1F3BE8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#1F3BE8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mnp-bone" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#FBF4E4" />
          <stop offset="0.55" stopColor="#E8DCC8" />
          <stop offset="1" stopColor="#C7B596" />
        </linearGradient>
        <linearGradient id="mnp-bone-shadow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8C8AA" />
          <stop offset="1" stopColor="#A8916E" />
        </linearGradient>
        <linearGradient id="mnp-coat" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#2B3038" />
          <stop offset="0.45" stopColor="#15181D" />
          <stop offset="1" stopColor="#08090B" />
        </linearGradient>
        <linearGradient id="mnp-coat-light" x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0" stopColor="#4B5563" />
          <stop offset="0.4" stopColor="#242A32" />
          <stop offset="1" stopColor="#0B0C0E" />
        </linearGradient>
        <linearGradient id="mnp-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6E3B4" />
          <stop offset="0.45" stopColor="#D9A441" />
          <stop offset="1" stopColor="#8C5E19" />
        </linearGradient>
        <linearGradient id="mnp-cyan-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#A8F7FF" />
          <stop offset="0.45" stopColor="#35E0F0" />
          <stop offset="1" stopColor="#0A6E8A" />
        </linearGradient>
        <linearGradient id="mnp-lens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0A3A6A" />
          <stop offset="0.5" stopColor="#0D6E8A" />
          <stop offset="1" stopColor="#0A1524" />
        </linearGradient>
        <linearGradient id="mnp-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3EAD8" />
          <stop offset="1" stopColor="#CDBB9C" />
        </linearGradient>
        <pattern id="mnp-halftone" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#F3EAD8" opacity="0.18" />
        </pattern>
        <pattern id="mnp-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 8L8 0" stroke="#0B0A09" strokeWidth="1.2" opacity="0.35" />
        </pattern>
        <pattern id="mnp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#35E0F0" strokeWidth="0.6" opacity="0.12" />
        </pattern>
        <filter id="mnp-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="mnp-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <radialGradient id="mnp-vignette" cx="50%" cy="45%" r="70%">
          <stop offset="0.55" stopColor="#070707" stopOpacity="0" />
          <stop offset="1" stopColor="#070707" stopOpacity="0.6" />
        </radialGradient>
        <filter id="mnp-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id="mnp-frame">
          <rect x="24" y="24" width="592" height="752" />
        </clipPath>
      </defs>

      <g clipPath="url(#mnp-frame)">
        <rect x="0" y="0" width="640" height="800" fill="url(#mnp-bg)" />
        <rect x="0" y="0" width="640" height="800" fill="url(#mnp-grid)" />
        <circle cx="360" cy="330" r="270" fill="url(#mnp-cobalt)" filter="url(#mnp-soft)" />
        <circle cx="470" cy="300" r="210" fill="url(#mnp-cyan)" filter="url(#mnp-soft)" />
        <circle cx="360" cy="330" r="262" fill="none" stroke="#35E0F0" strokeOpacity="0.16" strokeWidth="1.5" />
        <circle cx="360" cy="330" r="226" fill="none" stroke="#D9A441" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 8" />
        <rect x="0" y="0" width="640" height="800" fill="url(#mnp-halftone)" opacity="0.7" />

        <g opacity="0.5" stroke="#35E0F0" strokeWidth="1">
          <path d="M0 640H640M0 664H640M0 688H640M0 712H640" />
          <path d="M40 620L0 800M120 620L90 800M200 620L180 800M280 620L270 800M360 620L360 800M440 620L450 800M520 620L540 800M600 620L630 800" />
        </g>

        <text x="46" y="58" fontFamily="var(--font-mono), monospace" fontSize="11" fill="#35E0F0" letterSpacing="4">SEÑAL HUMANA · COLOMBIA</text>
        <text x="594" y="58" textAnchor="end" fontFamily="var(--font-mono), monospace" fontSize="10" fill="#D9A441" letterSpacing="3">EDICIÓN 02 / NØVA</text>

        {/* MANE / FUR */}
        <g>
          <path
            d="M158 232C128 286 136 374 178 432C210 478 262 506 322 506C392 506 452 476 484 414C520 346 506 254 464 204C424 156 372 126 320 126C258 126 198 164 158 232Z"
            fill="#14110E"
            stroke="#070707"
            strokeWidth="3"
          />
          <path
            d="M176 240C150 292 158 368 196 420C228 462 276 486 326 486C388 486 440 458 470 404C502 344 490 262 452 216C416 174 370 148 322 148C266 148 212 182 176 240Z"
            fill="#1F1812"
            stroke="#0B0A09"
            strokeWidth="2"
            opacity="0.9"
          />
          <path
            d="M452 210C486 264 494 344 466 402C440 454 392 482 334 486"
            fill="none"
            stroke="#35E0F0"
            strokeWidth="3"
            opacity="0.5"
          />
          <path
            d="M170 256C148 302 154 362 186 408"
            fill="none"
            stroke="#C8552F"
            strokeWidth="2"
            opacity="0.45"
          />
          {[
            [190, 200, 26],
            [170, 250, 30],
            [168, 312, 28],
            [182, 372, 30],
            [212, 424, 26],
            [254, 462, 28],
            [304, 480, 26],
            [356, 480, 30],
            [404, 460, 28],
            [444, 426, 26],
            [470, 380, 30],
            [486, 328, 26],
            [482, 272, 30],
            [462, 222, 26],
            [426, 184, 30],
            [380, 160, 26],
            [332, 152, 30],
            [282, 160, 26],
            [238, 178, 30],
          ].map(([cx, cy, r], index) => (
            <g key={`curl-${index}`}>
              <circle cx={cx} cy={cy} r={r} fill="#231A13" stroke="#0B0A09" strokeWidth="2" />
              <path
                d={`M${cx - r * 0.5} ${cy + r * 0.2}C${cx - r * 0.2} ${cy - r * 0.5} ${cx + r * 0.5} ${cy - r * 0.2} ${cx + r * 0.3} ${cy + r * 0.4}`}
                fill="none"
                stroke="#E8C27A"
                strokeWidth="1.4"
                opacity="0.25"
              />
            </g>
          ))}
        </g>

        {[
          [220, 240, 17], [200, 282, 15], [200, 330, 17], [218, 378, 15],
          [246, 420, 17], [286, 450, 15], [336, 460, 17], [386, 450, 15],
          [428, 420, 17], [454, 378, 15], [462, 330, 17], [446, 282, 15],
          [420, 240, 17], [382, 212, 15], [340, 202, 17], [298, 212, 15],
        ].map(([cx, cy, r], index) => (
          <g key={`curl2-${index}`}>
            <circle cx={cx} cy={cy} r={r} fill="#2B2018" stroke="#0B0A09" strokeWidth="2" />
            <path
              d={`M${cx - r * 0.45} ${cy + r * 0.15}C${cx - r * 0.15} ${cy - r * 0.45} ${cx + r * 0.45} ${cy - r * 0.2} ${cx + r * 0.25} ${cy + r * 0.35}`}
              fill="none"
              stroke="#35E0F0"
              strokeWidth="1.2"
              opacity="0.22"
            />
          </g>
        ))}
        {/* EARS */}
        <path d="M232 190L176 62L288 132Z" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="4" strokeLinejoin="round" />
        <path d="M226 166L196 92L264 132Z" fill="#2A1C16" stroke="#0B0A09" strokeWidth="2" />
        <path d="M408 190L466 54L352 132Z" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="4" strokeLinejoin="round" />
        <path d="M416 166L446 86L376 132Z" fill="#2A1C16" stroke="#0B0A09" strokeWidth="2" />
        <circle cx="462" cy="152" r="12" fill="none" stroke="url(#mnp-gold)" strokeWidth="4" />
        <path d="M462 140V128" stroke="url(#mnp-gold)" strokeWidth="3" />

        {/* SKULL */}
        <path d="M228 258C228 198 268 164 320 164C372 164 412 198 412 258C412 304 404 342 386 372C378 386 368 398 356 406L350 424C342 442 328 450 320 450C312 450 298 442 290 424L284 406C272 398 262 386 254 372C236 342 228 304 228 258Z" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="4" strokeLinejoin="round" />
        <path d="M252 330C270 350 294 360 320 360C346 360 370 350 388 330" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.25" />
        <path d="M246 240C254 200 290 176 330 176C300 190 276 218 264 252C254 280 252 310 260 336C246 318 240 292 242 268Z" fill="#B8A47E" opacity="0.35" />
        <path d="M300 210C320 198 346 196 366 204" stroke="#FFFFFF" strokeWidth="6" opacity="0.45" />
        <path d="M286 206C292 220 292 236 286 250M382 206C376 222 376 238 382 252M330 190C336 214 336 236 330 258" stroke="#0B0A09" strokeWidth="1.6" opacity="0.28" />
        <path d="M250 292C258 306 268 316 280 322M408 292C400 306 390 316 378 322" stroke="#0B0A09" strokeWidth="2" opacity="0.3" />
        <path d="M252 318C270 332 300 340 326 336" stroke="#0B0A09" strokeWidth="4" opacity="0.22" />
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <path key={`skull-hatch-${index}`} d={`M${264 + index * 9} 222C${284 + index * 9} 252 ${304 + index * 9} 292 ${312 + index * 9} 332`} stroke="#0B0A09" strokeWidth="1" opacity="0.12" />
        ))}
        {[0, 1, 2, 3].map((index) => (
          <path key={`cheek-hatch-${index}`} d={`M${252 + index * 5} 300C${264 + index * 5} 320 ${278 + index * 5} 338 ${292 + index * 5} 348`} stroke="#0B0A09" strokeWidth="1" opacity="0.14" />
        ))}

        {/* EYE SOCKETS */}
        <ellipse cx="282" cy="286" rx="38" ry="34" fill="#0B0A09" />
        <ellipse cx="358" cy="286" rx="38" ry="34" fill="#0B0A09" />
        <ellipse cx="282" cy="286" rx="22" ry="20" fill="#35E0F0" opacity="0.3" filter="url(#mnp-glow)" />
        <ellipse cx="358" cy="286" rx="22" ry="20" fill="#35E0F0" opacity="0.3" filter="url(#mnp-glow)" />
        <circle cx="282" cy="286" r="5" fill="#FFB020" />
        <circle cx="358" cy="286" r="5" fill="#FFB020" />

        {/* SUNGLASSES */}
        <ellipse cx="282" cy="282" rx="42" ry="36" fill="#1F3BE8" stroke="#0B0A09" strokeWidth="4" />
        <ellipse cx="358" cy="282" rx="42" ry="36" fill="#1F3BE8" stroke="#0B0A09" strokeWidth="4" />
        <ellipse cx="282" cy="282" rx="34" ry="28" fill="url(#mnp-lens)" />
        <ellipse cx="358" cy="282" rx="34" ry="28" fill="url(#mnp-lens)" />
        <path d="M316 274H324" stroke="#D9A441" strokeWidth="7" strokeLinecap="round" />
        <path d="M240 270L220 262M400 270L420 262" stroke="#D9A441" strokeWidth="5" strokeLinecap="round" />
        <path d="M258 262C268 254 284 254 296 262L288 276C276 272 264 274 256 280Z" fill="#A8F7FF" opacity="0.55" />
        <path d="M334 262C344 254 360 254 372 262L364 276C352 272 340 274 332 280Z" fill="#A8F7FF" opacity="0.55" />
        <path d="M260 300L286 296M336 300L362 296" stroke="#A8F7FF" strokeWidth="3" opacity="0.5" />

        {/* NOSE / JAW / TEETH */}
        <path d="M320 320C312 332 308 344 312 352C316 360 324 360 328 352C332 344 328 332 320 320Z" fill="#0B0A09" />
        <path d="M320 352V364" stroke="#0B0A09" strokeWidth="3" />
        <path d="M288 360C300 368 340 368 352 360L348 392C338 400 302 400 292 392Z" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="4" />
        {Array.from({ length: 8 }).map((_, index) => (
          <rect key={`tooth-upper-${index}`} x={294 + index * 7} y="366" width="6" height="18" rx="1" fill="#FBF4E4" stroke="#0B0A09" strokeWidth="1.2" />
        ))}
        <path d="M292 392C304 400 336 400 348 392L344 424C334 436 306 436 296 424Z" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="4" />
        {Array.from({ length: 6 }).map((_, index) => (
          <rect key={`tooth-lower-${index}`} x={300 + index * 7} y="400" width="6" height="12" rx="1" fill="#E8DCC8" stroke="#0B0A09" strokeWidth="1" />
        ))}
        <path d="M330 366H336V384H330Z" fill="url(#mnp-gold)" stroke="#0B0A09" strokeWidth="1.2" />
        <path d="M270 330C286 352 306 362 320 362" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.2" />
        <path d="M370 330C354 352 334 362 320 362" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.2" />
        <path d="M302 392H338" stroke="#0B0A09" strokeWidth="2" opacity="0.45" />

        {/* NECK / VERTEBRAE */}
        <path d="M306 420L334 420L342 506L300 506Z" fill="url(#mnp-bone-shadow)" stroke="#0B0A09" strokeWidth="3" />
        {[0, 1, 2, 3].map((index) => (
          <path key={`vert-${index}`} d={`M304 ${438 + index * 18}C316 ${432 + index * 18} 328 ${432 + index * 18} 340 ${438 + index * 18}`} fill="none" stroke="#0B0A09" strokeWidth="3" opacity="0.6" />
        ))}

        {/* COAT */}
        <path d="M80 548C140 508 220 492 320 492C420 492 500 508 560 548L590 800H50Z" fill="url(#mnp-coat)" stroke="#070707" strokeWidth="4" />
        <path d="M80 548C140 508 220 492 320 492C420 492 500 508 560 548" fill="none" stroke="#35E0F0" strokeWidth="2" opacity="0.35" />
        <path d="M214 510L320 620L426 510L392 492H248Z" fill="url(#mnp-shirt)" stroke="#0B0A09" strokeWidth="3" />
        {[0, 1, 2].map((index) => (
          <path key={`stripe-${index}`} d={`M252 ${522 + index * 28}L320 ${590 + index * 20}L388 ${522 + index * 28}`} fill="none" stroke="#1F3BE8" strokeWidth="4" opacity="0.7" />
        ))}
        <path d="M214 510L150 560L240 660L300 600Z" fill="url(#mnp-coat-light)" stroke="#0B0A09" strokeWidth="3" />
        <path d="M426 510L490 560L400 660L340 600Z" fill="url(#mnp-coat-light)" stroke="#0B0A09" strokeWidth="3" />
        <path d="M250 492L214 510L300 620L320 600Z" fill="#0B0C0E" stroke="#0B0A09" strokeWidth="3" />
        <path d="M390 492L426 510L340 620L320 600Z" fill="#0B0C0E" stroke="#0B0A09" strokeWidth="3" />
        <path d="M320 600V760" stroke="url(#mnp-gold)" strokeWidth="4" />
        <path d="M320 600L300 620L320 760L340 620Z" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.6" />
        <path d="M152 570C190 620 210 690 206 780" fill="none" stroke="#35E0F0" strokeWidth="1.5" opacity="0.2" />
        <path d="M488 570C450 620 430 690 434 780" fill="none" stroke="#C8552F" strokeWidth="1.5" opacity="0.2" />
        <path d="M100 580C120 650 120 720 110 790" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.35" />
        <path d="M540 580C520 650 520 720 530 790" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.35" />

        <path d="M248 492C270 520 300 548 320 560C340 548 370 520 392 492" fill="none" stroke="#D9A441" strokeWidth="3" opacity="0.6" />
        <path d="M250 500L300 620L320 600L290 492Z" fill="none" stroke="#D9A441" strokeWidth="2" opacity="0.4" />
        <path d="M390 500L340 620L320 600L350 492Z" fill="none" stroke="#D9A441" strokeWidth="2" opacity="0.4" />
        {[0, 1, 2, 3].map((index) => (
          <circle key={`button-${index}`} cx="320" cy={640 + index * 28} r="4" fill="url(#mnp-gold)" stroke="#0B0A09" strokeWidth="1.5" />
        ))}
        <path d="M180 620H260V700H180Z" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.4" />
        <path d="M188 630H252V646H188Z" fill="#C8552F" opacity="0.7" />
        <path d="M400 580H480V640H400Z" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.35" />
        <text x="440" y="610" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="7" fill="#D9A441" opacity="0.7">NØVIX</text>
        {[0, 1, 2, 3, 4].map((index) => (
          <path key={`pin-${index}`} d={`M${120 + index * 18} 600L${100 + index * 18} 800`} stroke="#35E0F0" strokeWidth="1" opacity="0.12" />
        ))}
        <path d="M100 620C180 640 220 700 220 800M540 620C460 640 420 700 420 800" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.3" />

        <path d="M238 492C260 480 290 476 320 476C350 476 380 480 402 492L420 520L320 560L220 520Z" fill="#0B0C0E" stroke="#D9A441" strokeWidth="2" />
        <path d="M288 500L320 540L352 500L338 492L320 510L302 492Z" fill="#F3EAD8" stroke="#0B0A09" strokeWidth="2" />
        <path d="M320 520L308 540L320 600L332 540Z" fill="#1F3BE8" stroke="#0B0A09" strokeWidth="2" />
        <path d="M160 680H480V706H160Z" fill="#0B0A09" stroke="#D9A441" strokeWidth="2" />
        <rect x="300" y="674" width="40" height="38" fill="none" stroke="url(#mnp-gold)" strokeWidth="4" />
        <path d="M180 640H260V670H180Z" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.45" />
        <path d="M380 640H460V670H380Z" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.45" />
        <path d="M196 626L212 640L196 654L180 640Z" fill="#C8552F" stroke="#0B0A09" strokeWidth="1.5" />
        <rect x="380" y="580" width="70" height="24" fill="#F3EAD8" stroke="#0B0A09" strokeWidth="2" />
        <text x="415" y="596" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="8" fill="#0B0A09" letterSpacing="1">NØVIX</text>
        <path d="M160 720C220 730 280 730 320 720C360 730 420 730 480 720" fill="none" stroke="#35E0F0" strokeWidth="1.5" opacity="0.2" />
        <path d="M160 760C220 770 280 770 320 760C360 770 420 770 480 760" fill="none" stroke="#35E0F0" strokeWidth="1.5" opacity="0.15" />
        {/* CHAIN */}
        <path d="M246 500C270 570 300 610 320 620C340 610 370 570 394 500" fill="none" stroke="url(#mnp-gold)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="320" cy="628" r="17" fill="#0B0A09" stroke="url(#mnp-gold)" strokeWidth="5" />
        <path d="M320 616V640" stroke="url(#mnp-gold)" strokeWidth="4" />
        <circle cx="320" cy="628" r="7" fill="none" stroke="#FFB020" strokeWidth="2" />

        {/* HEADPHONES */}
        <path d="M190 492C190 452 250 426 320 426C390 426 450 452 450 492" fill="none" stroke="#0B0A09" strokeWidth="18" />
        <path d="M190 492C190 452 250 426 320 426C390 426 450 452 450 492" fill="none" stroke="#1F3BE8" strokeWidth="10" />
        <path d="M190 492C190 452 250 426 320 426C390 426 450 452 450 492" fill="none" stroke="#35E0F0" strokeWidth="3" opacity="0.7" />
        <rect x="158" y="484" width="50" height="78" rx="14" fill="#0B0A09" stroke="#D9A441" strokeWidth="3" />
        <rect x="432" y="484" width="50" height="78" rx="14" fill="#0B0A09" stroke="#D9A441" strokeWidth="3" />
        <rect x="168" y="494" width="30" height="58" rx="8" fill="#1F3BE8" />
        <rect x="442" y="494" width="30" height="58" rx="8" fill="#1F3BE8" />
        <text x="183" y="530" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="7" fill="#FFB020">NØ</text>
        <text x="457" y="530" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="7" fill="#FFB020">VX</text>
        <path d="M482 560C520 590 540 630 532 680" fill="none" stroke="#0B0A09" strokeWidth="5" />
        <path d="M482 560C520 590 540 630 532 680" fill="none" stroke="#35E0F0" strokeWidth="1.5" opacity="0.5" />

        {/* HAND + CASSETTE */}
        <g>
          <path d="M470 520L566 574L530 650L438 594Z" fill="url(#mnp-coat)" stroke="#0B0A09" strokeWidth="3" />
          <path d="M470 520L566 574" stroke="url(#mnp-gold)" strokeWidth="3" opacity="0.5" />
          <path d="M482 548L540 586" stroke="#0B0A09" strokeWidth="2" opacity="0.4" />
          <path d="M456 512L470 470M472 518L486 478" stroke="#0B0A09" strokeWidth="12" strokeLinecap="round" />
          <path d="M456 512L470 470M472 518L486 478" stroke="url(#mnp-bone)" strokeWidth="8" strokeLinecap="round" />
          <path d="M436 430C448 410 472 402 492 412C512 422 520 446 510 470C500 492 478 504 458 496C440 488 428 462 436 430Z" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="4" />
          <path d="M444 438C454 424 472 418 488 426" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.3" />
          <path d="M448 456C462 446 480 444 494 452" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.3" />
          {[
            ["M448 424C442 398 444 376 456 360", "M456 360C462 350 470 348 476 354"],
            ["M470 418C470 390 478 368 492 354", "M492 354C500 346 510 346 514 354"],
            ["M492 424C500 398 512 380 526 372", "M526 372C534 366 542 368 544 376"],
            ["M510 440C522 420 534 408 546 404", "M546 404C554 402 558 408 556 414"],
            ["M438 456C422 444 414 428 418 414", "M418 414C420 404 428 400 434 406"],
          ].map(([a, b], index) => (
            <g key={`finger-${index}`}>
              <path d={a} fill="none" stroke="#0B0A09" strokeWidth="14" strokeLinecap="round" />
              <path d={a} fill="none" stroke="url(#mnp-bone)" strokeWidth="10" strokeLinecap="round" />
              <path d={b} fill="none" stroke="#0B0A09" strokeWidth="11" strokeLinecap="round" />
              <path d={b} fill="none" stroke="url(#mnp-bone)" strokeWidth="7" strokeLinecap="round" />
            </g>
          ))}
          {[[456, 360], [492, 354], [526, 372], [546, 404], [418, 414]].map(([cx, cy], index) => (
            <circle key={`joint-${index}`} cx={cx} cy={cy} r="7" fill="url(#mnp-bone)" stroke="#0B0A09" strokeWidth="2.5" />
          ))}
          <path d="M476 354L484 340L488 356Z" fill="#0B0A09" />
          <path d="M514 354L524 342L526 360Z" fill="#0B0A09" />
          <path d="M544 376L556 368L554 382Z" fill="#0B0A09" />
          <path d="M556 414L568 414L560 424Z" fill="#0B0A09" />
          <path d="M434 406L422 398L428 412Z" fill="#0B0A09" />
          <g transform="rotate(-12 490 380)">
            <rect x="440" y="346" width="100" height="64" rx="4" fill="#F3EAD8" stroke="#0B0A09" strokeWidth="3" />
            <rect x="448" y="354" width="84" height="30" rx="2" fill="#1F3BE8" stroke="#0B0A09" strokeWidth="2" />
            <circle cx="466" cy="369" r="10" fill="#0B0A09" stroke="#35E0F0" strokeWidth="2" />
            <circle cx="514" cy="369" r="10" fill="#0B0A09" stroke="#35E0F0" strokeWidth="2" />
            <path d="M466 369L514 369" stroke="#FFB020" strokeWidth="2" />
            <text x="490" y="401" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="8" fill="#0B0A09" letterSpacing="1">NØVIX / SIDE A</text>
            <circle cx="450" cy="356" r="2" fill="#0B0A09" />
            <circle cx="530" cy="356" r="2" fill="#0B0A09" />
          </g>
          <circle cx="500" cy="450" r="5" fill="none" stroke="url(#mnp-gold)" strokeWidth="3" />
        </g>

        {/* HATCHING / TEXTURE */}
        <path d="M100 600C140 660 160 720 158 790M540 600C500 660 480 720 482 790" fill="none" stroke="#0B0A09" strokeWidth="2" opacity="0.3" />
        <rect x="60" y="560" width="520" height="220" fill="url(#mnp-hatch)" opacity="0.35" />
        <path d="M250 240C260 260 270 280 272 300M400 240C392 262 388 282 388 300" fill="none" stroke="#0B0A09" strokeWidth="1.5" opacity="0.3" />

        <rect x="150" y="140" width="360" height="520" fill="url(#mnp-hatch)" opacity="0.22" />
        <rect x="150" y="140" width="360" height="520" fill="url(#mnp-halftone)" opacity="0.3" />
        <path d="M470 250C500 310 500 380 470 440M440 470C450 520 440 570 420 620" stroke="#35E0F0" strokeWidth="2" opacity="0.28" />
        {/* FRAME / TEXT */}
        <path d="M46 690H594" stroke="url(#mnp-gold)" strokeWidth="2" />
        <text x="320" y="754" textAnchor="middle" fontFamily="var(--font-editorial), Georgia, serif" fontWeight="900" fontSize="108" fill="#F3EAD8" letterSpacing="-4">NØVIX</text>
        <text x="320" y="782" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="9" fill="#D9A441" letterSpacing="3">NØVA / CALAVERA · BOGOTÁ D.C. · COLOMBIA</text>
        <g transform="translate(46 724)">
          {Array.from({ length: 26 }).map((_, index) => (
            <rect key={`bar-${index}`} x={index * 4} y={0} width={index % 3 === 0 ? 2 : 1} height={34} fill="#F3EAD8" opacity={index % 4 === 0 ? 0.8 : 0.4} />
          ))}
        </g>
        <g transform="translate(500 716) rotate(-6)">
          <rect x="0" y="0" width="94" height="30" fill="none" stroke="#C8552F" strokeWidth="2" />
          <text x="47" y="19" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="8" fill="#C8552F" letterSpacing="1">SIN CONTRASEÑAS</text>
        </g>
        <rect x="0" y="0" width="640" height="800" fill="url(#mnp-halftone)" opacity="0.35" />
        <rect x="0" y="0" width="640" height="800" fill="url(#mnp-vignette)" />
      </g>
      <rect x="24" y="24" width="592" height="752" fill="none" stroke="#D9A441" strokeOpacity="0.45" strokeWidth="1.5" />
    </svg>
  );
}
