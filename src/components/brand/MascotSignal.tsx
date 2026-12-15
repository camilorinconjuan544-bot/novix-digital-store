type MascotSignalProps = {
  className?: string;
  label?: string;
};

const CREAM = "#EFEDE8";
const INK = "#0B0B0B";
const PINK = "#FF2E8B";
const BLUE = "#1F3BE8";
const CYAN = "#35E0F0";
const ORANGE = "#FFB020";

export function MascotSignal({ className, label }: MascotSignalProps) {
  return (
    <svg
      viewBox="0 0 600 800"
      className={className}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g fill="none" stroke={CYAN} strokeWidth={8} strokeLinecap="round">
        <path d="M510 252C530 266 530 294 510 308" />
        <path d="M525 242C552 260 552 300 525 318" />
        <path d="M540 232C576 254 576 306 540 328" />
        <path d="M455 430C470 438 470 458 455 466" />
        <path d="M465 420C488 432 488 464 465 476" />
      </g>

      <g fill="none" stroke={PINK} strokeWidth={6} strokeLinecap="round">
        <path d="M92 70C82 82 82 98 92 110" />
        <path d="M84 62C68 78 68 102 84 118" />
        <path d="M398 35C408 47 408 63 398 75" />
        <path d="M406 27C422 43 422 67 406 83" />
      </g>

      <path
        d="M235 465C205 505 155 530 105 512C50 493 30 435 65 390C98 350 155 350 190 385C212 408 222 435 242 450Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <path
        d="M92 440C112 395 132 485 152 440C172 395 192 475 215 430"
        fill="none"
        stroke={BLUE}
        strokeWidth={20}
        strokeLinecap="round"
      />
      <path
        d="M104 462C124 417 144 507 164 462C184 417 204 497 227 452"
        fill="none"
        stroke={PINK}
        strokeWidth={14}
        strokeLinecap="round"
      />

      <path
        d="M220 455L170 630L110 650L210 720L260 520Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <path
        d="M260 455L320 630L380 650L280 720L235 520Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={12}
        strokeLinejoin="round"
      />

      <path
        d="M205 330C190 360 198 400 218 445L282 445C302 400 310 360 295 330Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <path
        d="M255 360C295 380 325 400 345 420L330 458C305 438 280 420 248 405Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={12}
        strokeLinejoin="round"
      />

      <g>
        <path
          d="M120 130L220 165L145 230Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth={12}
          strokeLinejoin="round"
        />
        <path
          d="M145 155L195 170L160 205Z"
          fill={PINK}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M370 95L425 205L310 170Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth={12}
          strokeLinejoin="round"
        />
        <path
          d="M372 125L405 185L335 165Z"
          fill={PINK}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />

        <circle cx={235} cy={250} r={88} fill={CREAM} stroke={INK} strokeWidth={12} />
        <path
          d="M310 235L485 280L315 300Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth={12}
          strokeLinejoin="round"
        />
        <path d="M470 265L500 280L470 295Z" fill={INK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />

        <circle cx={315} cy={245} r={24} fill="none" stroke={PINK} strokeWidth={12} />
        <path d="M298 262L332 228" stroke={PINK} strokeWidth={12} strokeLinecap="round" />

        <path d="M185 240H225M185 262H225" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path
          d="M155 305L130 330L170 325Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth={10}
          strokeLinejoin="round"
        />
      </g>

      <g stroke={INK} strokeWidth={5} strokeLinecap="round">
        <path d="M120 130L112 85" />
        <path d="M370 95L378 50" />
      </g>
      <circle cx={112} cy={85} r={7} fill={INK} />
      <circle cx={378} cy={50} r={7} fill={INK} />

      <g transform="rotate(-12 390 420)">
        <rect x={335} y={390} width={110} height={62} rx={8} fill={BLUE} stroke={INK} strokeWidth={10} />
        <rect x={342} y={432} width={96} height={14} fill={PINK} stroke={INK} strokeWidth={5} />
        <circle cx={365} cy={412} r={10} fill={INK} />
        <circle cx={415} cy={412} r={10} fill={INK} />
        <circle cx={365} cy={412} r={4} fill={CREAM} />
        <circle cx={415} cy={412} r={4} fill={CREAM} />
        <circle cx={435} cy={442} r={2.5} fill={INK} />
        <circle cx={444} cy={442} r={2.5} fill={INK} />
        <circle cx={453} cy={442} r={2.5} fill={INK} />
      </g>

      <circle cx={338} cy={448} r={28} fill={CREAM} stroke={INK} strokeWidth={12} />

      <g stroke={ORANGE} strokeWidth={8} strokeLinecap="round">
        <path d="M370 372L378 360" />
        <path d="M390 365L390 352" />
        <path d="M410 372L402 360" />
      </g>
    </svg>
  );
}
