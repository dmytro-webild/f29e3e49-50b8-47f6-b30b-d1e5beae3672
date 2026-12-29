import { useId } from "react";
import Media from "@/components/kit/Media";
import { SAMPLE_FAMILY_MEMBERS, type SampleMember } from "@/data/sampleTree";

type UmbrellaThornArtworkProps = {
  familyTitle?: string;
  sampleLabel?: string;
  interactive?: boolean;
  selectedId?: string;
  onSelectMember?: (member: SampleMember) => void;
  showQrCorner?: boolean;
  compact?: boolean;
  className?: string;
};

const CANOPY_LAYERS = [
  { cx: 500, cy: 132, rx: 332, ry: 48, fill: "#2a4536", op: 0.2 },
  { cx: 295, cy: 158, rx: 198, ry: 34, fill: "#1f392c", op: 0.25 },
  { cx: 705, cy: 158, rx: 198, ry: 34, fill: "#1f392c", op: 0.25 },
  { cx: 500, cy: 118, rx: 226, ry: 32, fill: "#365643", op: 0.22 },
  { cx: 185, cy: 235, rx: 124, ry: 28, fill: "#234031", op: 0.22 },
  { cx: 815, cy: 232, rx: 126, ry: 28, fill: "#234031", op: 0.22 },
  { cx: 365, cy: 230, rx: 148, ry: 26, fill: "#2c4a39", op: 0.19 },
  { cx: 635, cy: 228, rx: 148, ry: 26, fill: "#2c4a39", op: 0.19 },
  { cx: 500, cy: 205, rx: 185, ry: 26, fill: "#1c362a", op: 0.21 },
];

const FOLIAGE_TUFTS = [
  [160, 165], [208, 140], [262, 122], [322, 108], [385, 98], [448, 92],
  [512, 90], [575, 94], [638, 100], [698, 112], [755, 128], [810, 148],
  [850, 174], [122, 198], [138, 224], [192, 214], [250, 198], [312, 186],
  [378, 182], [442, 175], [506, 172], [570, 174], [634, 180], [698, 188],
  [758, 200], [818, 212], [872, 226], [108, 248], [156, 260], [248, 250],
  [412, 240], [588, 240], [748, 252], [852, 254], [892, 246],
];

function MiniQrCode() {
  return (
    <g aria-hidden="true">
      <rect x="862" y="546" width="58" height="58" rx="4" fill="#faf7f1" stroke="#b38f48" strokeWidth="1.2" />
      <rect x="870" y="554" width="14" height="14" fill="none" stroke="#123b2d" strokeWidth="2.4" />
      <rect x="874" y="558" width="6" height="6" fill="#123b2d" />
      <rect x="898" y="554" width="14" height="14" fill="none" stroke="#123b2d" strokeWidth="2.4" />
      <rect x="902" y="558" width="6" height="6" fill="#123b2d" />
      <rect x="870" y="582" width="14" height="14" fill="none" stroke="#123b2d" strokeWidth="2.4" />
      <rect x="874" y="586" width="6" height="6" fill="#123b2d" />
      <rect x="890" y="556" width="4" height="4" fill="#123b2d" />
      <rect x="890" y="564" width="4" height="4" fill="#123b2d" />
      <rect x="872" y="573" width="6" height="4" fill="#123b2d" />
      <rect x="883" y="572" width="8" height="4" fill="#123b2d" />
      <rect x="895" y="573" width="5" height="6" fill="#123b2d" />
      <rect x="904" y="573" width="8" height="4" fill="#123b2d" />
      <rect x="891" y="583" width="4" height="6" fill="#123b2d" />
      <rect x="899" y="582" width="6" height="4" fill="#123b2d" />
      <rect x="907" y="588" width="5" height="8" fill="#123b2d" />
      <rect x="896" y="592" width="6" height="4" fill="#123b2d" />
    </g>
  );
}

export default function UmbrellaThornArtwork({
  familyTitle = "THE MASEKO FAMILY",
  sampleLabel = "EST. IN MEMORY · ILLUSTRATIVE SAMPLE",
  interactive = false,
  selectedId,
  onSelectMember,
  showQrCorner = true,
  compact = false,
  className = "",
}: UmbrellaThornArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const titleId = `tree-title-${uid}`;

  return (
    <div
      style={{ containerType: "inline-size" }}
      className={`ivory-paper relative aspect-[1000/660] w-full overflow-hidden border border-[#d6ccb8] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 z-10 border border-[#c9b892]/60 sm:inset-3.5"
      />

      <svg
        viewBox="0 0 1000 660"
        role="img"
        aria-labelledby={titleId}
        className="block h-full w-full select-none"
      >
        <title id={titleId}>
          Etched umbrella thorn family tree portrait for {familyTitle}
        </title>

        <defs>
          <linearGradient id={`goldBranch-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9f7730" />
            <stop offset="48%" stopColor="#d7b368" />
            <stop offset="100%" stopColor="#8f6928" />
          </linearGradient>
          <linearGradient id={`trunkGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1b352a" />
            <stop offset="42%" stopColor="#2c493a" />
            <stop offset="72%" stopColor="#5a503b" />
            <stop offset="100%" stopColor="#1f382d" />
          </linearGradient>
          <radialGradient id={`halo-${uid}`} cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#e8dac0" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#f6f0e3" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="500" cy="240" rx="430" ry="205" fill={`url(#halo-${uid})`} />

        <g aria-hidden="true">
          {CANOPY_LAYERS.map((layer, idx) => (
            <ellipse
              key={`${layer.cx}-${layer.cy}-${idx}`}
              cx={layer.cx}
              cy={layer.cy}
              rx={layer.rx}
              ry={layer.ry}
              fill={layer.fill}
              fillOpacity={layer.op}
            />
          ))}
        </g>

        <g aria-hidden="true" stroke="#1c382c" strokeLinecap="round" fill="none">
          {FOLIAGE_TUFTS.map(([fx, fy], idx) => (
            <g key={`${fx}-${fy}`} opacity={idx % 2 === 0 ? 0.62 : 0.44}>
              <path
                d={`M${fx - 34} ${fy + 6} Q${fx - 12} ${fy - 10} ${fx} ${fy - 4} Q${fx + 18} ${fy - 12} ${fx + 36} ${fy + 6}`}
                strokeWidth="1.4"
              />
              <path
                d={`M${fx - 26} ${fy + 10} Q${fx} ${fy - 2} ${fx + 26} ${fy + 10}`}
                strokeWidth="1.1"
              />
              <path
                d={`M${fx - 18} ${fy - 2} L${fx - 10} ${fy + 8} M${fx + 4} ${fy - 4} L${fx + 11} ${fy + 7} M${fx + 18} ${fy - 2} L${fx + 23} ${fy + 8}`}
                strokeWidth="0.9"
              />
            </g>
          ))}
        </g>

        {/* Etched deep roots curving above the surname */}
        <g aria-hidden="true" fill="none" strokeLinecap="round">
          <path d="M490 508 C450 520, 390 536, 305 538 C265 539, 232 544, 198 552" stroke={`url(#trunkGrad-${uid})`} strokeWidth="5.5" />
          <path d="M512 508 C552 522, 616 534, 702 537 C744 538, 774 544, 804 553" stroke={`url(#trunkGrad-${uid})`} strokeWidth="5.5" />
          <path d="M475 516 C432 535, 385 548, 326 555 C295 559, 272 562, 245 568" stroke="#253f32" strokeWidth="2.8" />
          <path d="M525 515 C570 534, 618 548, 678 556 C708 560, 734 564, 758 568" stroke="#253f32" strokeWidth="2.8" />
          <path d="M498 518 C484 540, 466 556, 434 568" stroke="#2c493a" strokeWidth="2.2" />
          <path d="M506 518 C524 538, 548 555, 578 567" stroke="#2c493a" strokeWidth="2.2" />
          <path d="M492 509 C446 526, 395 538, 328 543" stroke={`url(#goldBranch-${uid})`} strokeWidth="1.25" opacity="0.85" />
          <path d="M510 509 C558 525, 610 537, 680 543" stroke={`url(#goldBranch-${uid})`} strokeWidth="1.25" opacity="0.85" />
        </g>

        <g aria-hidden="true" stroke="#8a7a5c" strokeWidth="0.9" opacity="0.45">
          <path d="M180 536 Q340 526 500 526 Q660 526 820 536" fill="none" />
          <path d="M260 549 Q400 542 500 542 Q600 542 740 549" fill="none" />
        </g>

        {/* Sculpted Umbrella Thorn Trunk & Primary Spreading Branches */}
        <g aria-hidden="true">
          <path
            d="M468 516 C474 470, 476 420, 468 372 C460 326, 438 296, 384 268 C318 234, 232 228, 165 232
               M532 516 C526 470, 524 420, 532 372 C540 326, 562 296, 616 268 C682 234, 768 228, 835 232"
            fill="none"
            stroke={`url(#trunkGrad-${uid})`}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M471 516 C480 462, 480 400, 476 346 C472 300, 466 258, 498 205 C532 258, 528 300, 524 346 C520 400, 520 462, 529 516 Z"
            fill={`url(#trunkGrad-${uid})`}
          />
          <path d="M486 330 C442 260, 392 204, 326 164 C282 138, 224 134, 178 148" fill="none" stroke={`url(#trunkGrad-${uid})`} strokeWidth="8.5" strokeLinecap="round" />
          <path d="M514 330 C558 260, 608 204, 674 164 C718 138, 776 134, 822 148" fill="none" stroke={`url(#trunkGrad-${uid})`} strokeWidth="8.5" strokeLinecap="round" />
          <path d="M494 275 C476 218, 456 172, 422 128 C398 98, 366 94, 336 106" fill="none" stroke="#243f32" strokeWidth="6" strokeLinecap="round" />
          <path d="M506 275 C524 218, 544 172, 578 128 C602 98, 634 94, 664 106" fill="none" stroke="#243f32" strokeWidth="6" strokeLinecap="round" />
          <path d="M474 446 C426 446, 380 458, 335 476" fill="none" stroke="#274335" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M526 446 C574 446, 620 458, 665 472" fill="none" stroke="#274335" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M448 310 C380 288, 286 290, 190 296" fill="none" stroke="#274335" strokeWidth="5" strokeLinecap="round" />
          <path d="M552 310 C620 288, 714 290, 810 296" fill="none" stroke="#274335" strokeWidth="5" strokeLinecap="round" />
          <path d="M500 220 C500 176, 500 138, 500 100" fill="none" stroke="#243f32" strokeWidth="4.8" strokeLinecap="round" />

          <g stroke="#e6dcc6" strokeWidth="0.9" opacity="0.34" fill="none">
            <path d="M492 496 C495 452, 493 408, 491 364" />
            <path d="M508 498 C506 446, 509 398, 511 352" />
            <path d="M500 472 C502 428, 498 386, 502 340" />
          </g>

          {/* Restrained antique gold gilded inner veins */}
          <g stroke={`url(#goldBranch-${uid})`} strokeWidth="1.65" fill="none" strokeLinecap="round" opacity="0.92">
            <path d="M497 492 C499 428, 496 364, 494 316 C458 242, 408 170, 345 118" />
            <path d="M503 492 C501 428, 504 364, 506 316 C542 242, 592 170, 655 114" />
            <path d="M482 326 C418 300, 308 294, 190 296" />
            <path d="M518 326 C582 300, 692 294, 810 296" />
            <path d="M478 446 C430 448, 382 460, 335 476" />
            <path d="M522 446 C570 448, 618 460, 665 472" />
            <path d="M499 306 C499 242, 499 178, 500 106" />
          </g>
        </g>

        <g aria-hidden="true">
          <path
            d="M342 597 L380 597 M620 597 L658 597"
            stroke="#b58d3f"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <text
            x="500"
            y="603"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="24"
            fontWeight="500"
            letterSpacing="4.5"
            fill="#123b2d"
          >
            {familyTitle}
          </text>
          <text
            x="500"
            y="625"
            textAnchor="middle"
            fontFamily="Inter, Helvetica Neue, sans-serif"
            fontSize="10.5"
            letterSpacing="2.2"
            fill="#7d5b20"
          >
            {sampleLabel}
          </text>
        </g>

        {showQrCorner && <MiniQrCode />}
      </svg>

      {/* Positioned HTML portrait miniatures for crisp rendering, native Media support & accessibility */}
      {SAMPLE_FAMILY_MEMBERS.map((member) => {
        const isSelected = interactive && selectedId === member.id;
        const leftPct = `${(member.x / 1000) * 100}%`;
        const topPct = `${(member.y / 660) * 100}%`;
        const portraitSize = compact ? "8.2cqw" : "9cqw";
        const content = (
          <>
            <span
              className={`relative block shrink-0 overflow-hidden bg-[#e9dfd0] p-[2px] transition-transform duration-200 ${
                isSelected
                  ? "ring-2 ring-[#123b2d] ring-offset-2 ring-offset-[#f6f0e3] scale-[1.06]"
                  : "ring-1 ring-[#b58d3f] ring-offset-1 ring-offset-[#faf7f1] group-hover:scale-[1.04]"
              }`}
              style={{
                width: portraitSize,
                height: portraitSize,
                borderRadius: "50% / 46%",
              }}
            >
              <Media
                src={member.imageSrc}
                alt={member.imageAlt}
                loading="lazy"
                className="h-full w-full rounded-[50%] object-cover object-top"
              />
            </span>
            <span
              className={`inline-flex items-center whitespace-nowrap rounded-full border font-serif font-semibold leading-[1.15] shadow-xs transition-colors ${
                isSelected
                  ? "border-[#123b2d] bg-[#123b2d] text-[#faf7f1]"
                  : "border-[#cbb382] bg-[#faf7f1]/95 text-[#123b2d] group-hover:border-[#123b2d]"
              }`}
              style={
                compact
                  ? {
                      marginTop: "0.4cqw",
                      padding: "0.18cqw 0.85cqw",
                      fontSize: "clamp(6px, 1.6cqw, 10.5px)",
                    }
                  : {
                      marginTop: "0.5cqw",
                      padding: "clamp(1px, 0.3cqw, 3px) clamp(5px, 1.05cqw, 10px)",
                      fontSize: "clamp(8px, 1.85cqw, 12.5px)",
                    }
              }
            >
              {member.shortName}
            </span>
          </>
        );

        if (interactive) {
          return (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelectMember?.(member)}
              aria-pressed={isSelected}
              aria-label={`Read approved story for ${member.name}, ${member.relationship}`}
              style={{ left: leftPct, top: topPct }}
              className="group absolute z-20 flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {content}
            </button>
          );
        }

        return (
          <div
            key={member.id}
            style={{ left: leftPct, top: topPct }}
            className="pointer-events-none absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
