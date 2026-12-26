import type { OrbMood, SketchVariant } from '../types/book';

export function BrassCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer sculpted gilt frame */}
      <path
        d="M4 58V18C4 10.268 10.268 4 18 4H58"
        stroke="#D4A94B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Secondary hairline bevel */}
      <path
        d="M9 48V20C9 13.925 13.925 9 20 9H48"
        stroke="#F0D07D"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.86"
      />
      {/* Filigree fern-curl scroll along inner corner */}
      <path
        d="M14 34C14 25 20 19 29 15C24 22 22 27 21 32"
        stroke="#B9D4A6"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M34 14C25 14 19 20 15 29C22 24 27 22 32 21"
        stroke="#B9D4A6"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      {/* Delicate gold filigree volute curls */}
      <path
        d="M9 38C15 38 17 34 16 30"
        stroke="#E4BE64"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      <path
        d="M38 9C38 15 34 17 30 16"
        stroke="#E4BE64"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      {/* Carved four-point star gem node */}
      <path
        d="M15.5 7.5L17.3 13.7L23.5 15.5L17.3 17.3L15.5 23.5L13.7 17.3L7.5 15.5L13.7 13.7L15.5 7.5Z"
        fill="#F5DA8E"
        fillOpacity="0.92"
        stroke="#8C631E"
        strokeWidth="0.9"
      />
      <circle cx="15.5" cy="15.5" r="2.1" fill="#5D4214" />
      <circle cx="15.5" cy="15.5" r="1.1" fill="#FFF3C8" />
    </svg>
  );
}

export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 26"
      fill="none"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      {/* Tapered antique gold hairline rules */}
      <line x1="8" y1="13" x2="98" y2="13" stroke="#B79248" strokeWidth="1" strokeOpacity="0.72" />
      <line x1="162" y1="13" x2="252" y2="13" stroke="#B79248" strokeWidth="1" strokeOpacity="0.72" />
      <circle cx="8" cy="13" r="1.6" fill="#C9A048" fillOpacity="0.75" />
      <circle cx="252" cy="13" r="1.6" fill="#C9A048" fillOpacity="0.75" />

      {/* Symmetrical fern-vine leaves */}
      <path
        d="M112 13C106 10 100 8 95 9C99 12 105 14 112 13Z"
        fill="#6D8C66"
        fillOpacity="0.58"
      />
      <path
        d="M112 13C106 16 100 18 95 17C99 14 105 12 112 13Z"
        fill="#6D8C66"
        fillOpacity="0.45"
      />
      <path
        d="M148 13C154 10 160 8 165 9C161 12 155 14 148 13Z"
        fill="#6D8C66"
        fillOpacity="0.58"
      />
      <path
        d="M148 13C154 16 160 18 165 17C161 14 155 12 148 13Z"
        fill="#6D8C66"
        fillOpacity="0.45"
      />

      {/* Central Akasha celestial diamond */}
      <path
        d="M130 3L133.2 9.8L140 13L133.2 16.2L130 23L126.8 16.2L120 13L126.8 9.8L130 3Z"
        fill="#F0CB71"
        fillOpacity="0.55"
        stroke="#B88B32"
        strokeWidth="1.05"
      />
      <circle cx="130" cy="13" r="2.8" fill="#C99636" />
      <circle cx="130" cy="13" r="1.1" fill="#FFF7D8" />
    </svg>
  );
}

/**
 * Lightweight inline SVG celestial orbit halo used subtly behind the cover emblem,
 * back-cover crest, and Akasha constellation dialog.
 */
export function AstrolabeHalo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle
        cx="160"
        cy="160"
        r="148"
        stroke="#E4BE64"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeDasharray="3 7"
      />
      <circle cx="160" cy="160" r="134" stroke="#E4BE64" strokeOpacity="0.22" strokeWidth="1.1" />
      <circle cx="160" cy="160" r="112" stroke="#C5E0B4" strokeOpacity="0.18" strokeWidth="0.9" />
      <ellipse
        cx="160"
        cy="160"
        rx="144"
        ry="58"
        transform="rotate(-24 160 160)"
        stroke="#F0D07D"
        strokeOpacity="0.26"
        strokeWidth="1"
      />
      <ellipse
        cx="160"
        cy="160"
        rx="144"
        ry="58"
        transform="rotate(24 160 160)"
        stroke="#E4BE64"
        strokeOpacity="0.2"
        strokeWidth="0.9"
      />
      {/* Four cardinal star ticks */}
      <path d="M160 2L162.4 9.6L170 12L162.4 14.4L160 22L157.6 14.4L150 12L157.6 9.6L160 2Z" fill="#F2D485" fillOpacity="0.72" />
      <path d="M160 298L162.4 305.6L170 308L162.4 310.4L160 318L157.6 310.4L150 308L157.6 305.6L160 298Z" fill="#F2D485" fillOpacity="0.72" />
      <path d="M12 153L13.8 158.2L19 160L13.8 161.8L12 167L10.2 161.8L5 160L10.2 158.2L12 153Z" fill="#F2D485" fillOpacity="0.62" />
      <path d="M308 153L309.8 158.2L315 160L309.8 161.8L308 167L306.2 161.8L301 160L306.2 158.2L308 153Z" fill="#F2D485" fillOpacity="0.62" />
      {/* Subtle orbit nodes */}
      <circle cx="65" cy="65" r="2.2" fill="#EBD085" fillOpacity="0.55" />
      <circle cx="255" cy="65" r="2.2" fill="#EBD085" fillOpacity="0.55" />
      <circle cx="65" cy="255" r="2.2" fill="#EBD085" fillOpacity="0.55" />
      <circle cx="255" cy="255" r="2.2" fill="#EBD085" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Botanical fern/leaf sprig peeking subtly from behind the dark-wood open journal edges (PDF p.3-4).
 */
export function JournalFoliageSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 96C26 68 50 40 94 16"
        stroke="#42613D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M28 74C16 62 12 46 18 32C28 42 32 58 28 74Z"
        fill="#5E8550"
        stroke="#354F31"
        strokeWidth="1.2"
      />
      <path
        d="M36 66C52 68 68 74 78 64C64 56 48 56 36 66Z"
        fill="#4D7344"
        stroke="#2E462B"
        strokeWidth="1.2"
      />
      <path
        d="M46 52C36 40 34 26 42 14C50 26 52 40 46 52Z"
        fill="#6D9759"
        stroke="#395633"
        strokeWidth="1.2"
      />
      <path
        d="M58 42C72 44 86 48 96 38C82 31 68 32 58 42Z"
        fill="#628952"
        stroke="#354E31"
        strokeWidth="1.2"
      />
      <path
        d="M72 28C66 19 68 10 76 4C80 12 79 22 72 28Z"
        fill="#7DA866"
        stroke="#3D5A36"
        strokeWidth="1.1"
      />
      <circle cx="93" cy="17" r="3.5" fill="#E8C268" stroke="#9A7225" strokeWidth="1" />
    </svg>
  );
}

/**
 * Small crisp moss-green and gold checkmark medallion for completed Roman-numeral tabs and quest rows.
 */
export function CheckSealBadge({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#fff2c8]/90 bg-gradient-to-br from-[#89b56c] via-[#5e8e4c] to-[#3f6434] text-[#fffdf4] shadow-[0_1px_4px_rgba(16,28,16,0.45)] ${className}`}
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-[68%] w-[68%]">
        <path
          d="M3.2 8.4L6.4 11.4L12.8 4.8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * Distinct ornamental emblem displayed on each hanging vertical chapter banner (PDF p.2).
 */
export function ChapterCrestIcon({
  mood = 'amber',
  isTemplate = false,
  className = '',
}: {
  mood?: OrbMood;
  isTemplate?: boolean;
  className?: string;
}) {
  const colors: Record<OrbMood, { stroke: string; fill: string }> = {
    moss: { stroke: '#4A6E3E', fill: '#A4C87E' },
    amber: { stroke: '#8E621C', fill: '#F1C967' },
    copper: { stroke: '#844624', fill: '#E39B62' },
    honey: { stroke: '#7A591D', fill: '#EBC369' },
  };
  const c = colors[mood] ?? colors.amber;

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="21" fill="#FBF4E4" stroke={c.stroke} strokeWidth="1.6" />
      <circle cx="24" cy="24" r="17.5" stroke={c.fill} strokeWidth="1" strokeDasharray="2 3" />
      {isTemplate ? (
        <g stroke={c.stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 32L29 14C31 12 34 14 32 17L21 31L16 32Z" fill={c.fill} fillOpacity="0.65" />
          <path d="M16 32L28 32" />
        </g>
      ) : mood === 'moss' ? (
        <g stroke={c.stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 34V16" />
          <path d="M24 28C17 26 14 21 15 15C21 16 24 21 24 28Z" fill={c.fill} fillOpacity="0.8" />
          <path d="M24 24C30 22 33 18 33 12C27 13 24 18 24 24Z" fill={c.fill} fillOpacity="0.65" />
        </g>
      ) : mood === 'amber' ? (
        <g stroke={c.stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 12L26.8 20.2L35 23L26.8 25.8L24 34L21.2 25.8L13 23L21.2 20.2L24 12Z" fill={c.fill} fillOpacity="0.85" />
          <circle cx="24" cy="23" r="3" fill="#FFF8DD" />
        </g>
      ) : mood === 'copper' ? (
        <g stroke={c.stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="24" r="9.5" fill={c.fill} fillOpacity="0.35" />
          <path d="M24 12L26.5 21.5L36 24L26.5 26.5L24 36L21.5 26.5L12 24L21.5 21.5L24 12Z" fill={c.fill} fillOpacity="0.8" />
        </g>
      ) : (
        <g stroke={c.stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 31H30M19 20C19 16.5 21.2 14 24 14C26.8 14 29 16.5 29 20V28H19V20Z" fill={c.fill} fillOpacity="0.8" />
          <path d="M24 10V13" />
        </g>
      )}
    </svg>
  );
}

const ORB_GRADIENT_CLASS: Record<OrbMood, string> = {
  amber: 'from-[#fff7d8] via-[#f0c766] to-[#ad7520]',
  moss: 'from-[#f4f7dc] via-[#ced26e] to-[#687a3d]',
  honey: 'from-[#fff4ce] via-[#e9b658] to-[#9a631f]',
  copper: 'from-[#ffebd2] via-[#dfa25f] to-[#8c4f24]',
};

export function GoldenOrbBadge({
  mood = 'amber',
  size = 'md',
  className = '',
}: {
  mood?: OrbMood;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-12 w-12' : 'h-7 w-7';
  const ringClass =
    size === 'sm' ? 'border' : size === 'lg' ? 'border-2' : 'border-[1.5px]';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${ORB_GRADIENT_CLASS[mood]} ${sizeClass} ${ringClass} border-[#fff2c6]/80 shadow-[0_0_14px_rgba(231,190,99,0.55),inset_0_2px_4px_rgba(255,252,238,0.85)] ${className}`}
    >
      <span className="h-[34%] w-[34%] -translate-x-[18%] -translate-y-[18%] rounded-full bg-[#fffdf2]/80 blur-[0.5px]" />
    </span>
  );
}

/**
 * Hand-drawn watercolor & colored-pencil botanical card artwork used for
 * secondary scrapbook slots and resilient image fallbacks.
 */
export function BotanicalSketchCard({
  variant = 'fern',
  title,
  isPlaceholder = false,
}: {
  variant?: SketchVariant;
  title?: string;
  isPlaceholder?: boolean;
}) {
  const palette: Record<SketchVariant, { bg: string; wash: string; accent: string; line: string }> = {
    fern: { bg: '#EEF2E4', wash: '#D3E0C3', accent: '#C89B3C', line: '#476246' },
    tea: { bg: '#F7EFE0', wash: '#E6D6B7', accent: '#C9963B', line: '#634832' },
    lantern: { bg: '#E6ECE4', wash: '#C8D6C7', accent: '#E0AE49', line: '#39523F' },
    maple: { bg: '#F6EADF', wash: '#E8CBB0', accent: '#B86635', line: '#5D3C2B' },
    cabin: { bg: '#E9EDE8', wash: '#CBD6CE', accent: '#D8A241', line: '#3F4F48' },
    acorn: { bg: '#F3ECDC', wash: '#E0D0B0', accent: '#C7963A', line: '#57412D' },
  };

  const p = palette[variant] ?? palette.fern;

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: p.bg,
        backgroundImage: `radial-gradient(ellipse at 30% 25%, ${p.wash} 0%, transparent 62%), radial-gradient(ellipse at 78% 82%, rgba(229, 190, 103, 0.25) 0%, transparent 55%)`,
      }}
    >
      <svg
        viewBox="0 0 240 180"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Subtle watercolor paper border wash */}
        <rect
          x="10"
          y="10"
          width="220"
          height="160"
          rx="4"
          stroke={p.line}
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray={isPlaceholder ? '5 5' : undefined}
        />

        {/* Soft floating golden dust dots */}
        <circle cx="52" cy="46" r="2.2" fill={p.accent} fillOpacity="0.55" />
        <circle cx="192" cy="54" r="3" fill={p.accent} fillOpacity="0.48" />
        <circle cx="176" cy="132" r="2" fill={p.accent} fillOpacity="0.52" />
        <circle cx="64" cy="128" r="2.6" fill={p.accent} fillOpacity="0.42" />

        {variant === 'fern' && (
          <g stroke={p.line} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M120 152C116 122 119 86 126 32" />
            <path d="M119 130C102 126 90 118 82 108C96 108 109 114 119 124" fill="#9BB388" fillOpacity="0.55" />
            <path d="M119 120C136 116 148 109 156 98C142 99 129 106 119 116" fill="#9BB388" fillOpacity="0.55" />
            <path d="M120 102C102 96 90 88 84 77C98 79 110 86 120 97" fill="#88A575" fillOpacity="0.58" />
            <path d="M121 93C137 87 150 79 157 68C143 70 131 78 121 89" fill="#88A575" fillOpacity="0.58" />
            <path d="M122 74C108 69 98 61 93 52C104 54 114 61 122 71" fill="#A6BC94" fillOpacity="0.55" />
            <path d="M123 66C136 60 146 53 151 44C140 47 131 54 123 63" fill="#A6BC94" fillOpacity="0.55" />
            <circle cx="126" cy="30" r="6" fill={p.accent} fillOpacity="0.6" stroke="#A67927" strokeWidth="1.2" />
          </g>
        )}

        {variant === 'lantern' && (
          <g stroke={p.line} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M62 28C92 48 108 48 120 48C132 48 148 48 178 28" strokeOpacity="0.55" />
            <line x1="120" y1="48" x2="120" y2="62" />
            <path d="M104 62H136" strokeWidth="2.2" />
            <circle cx="120" cy="96" r="34" fill="#F6D57E" fillOpacity="0.28" stroke="none" />
            <circle cx="120" cy="96" r="24" fill="#F7DC8C" fillOpacity="0.72" stroke="#A87A2A" />
            <circle cx="112" cy="88" r="6" fill="#FFF8DD" fillOpacity="0.8" stroke="none" />
            <path d="M106 120H134L129 132H111L106 120Z" fill="#7D6244" fillOpacity="0.45" />
            <path d="M84 148C94 134 106 130 120 132C134 130 146 134 156 148" stroke="#5A7757" strokeOpacity="0.6" />
          </g>
        )}

        {variant === 'maple' && (
          <g stroke={p.line} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M120 146V122M120 122L88 126L98 110L74 96L98 92L94 74L112 86L120 46L128 86L146 74L142 92L166 96L142 110L152 126L120 122Z"
              fill="#D4844A"
              fillOpacity="0.58"
            />
            <path d="M120 122V68" strokeOpacity="0.55" />
            <path d="M120 108L98 96M120 108L142 96" strokeOpacity="0.5" />
            <circle cx="164" cy="56" r="8" fill={p.accent} fillOpacity="0.35" stroke="none" />
          </g>
        )}

        {variant === 'acorn' && (
          <g stroke={p.line} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M122 68C122 54 132 45 144 42" />
            <path
              d="M90 88C90 71 103 60 120 60C137 60 150 71 150 88C136 93 104 93 90 88Z"
              fill="#7A5B3E"
              fillOpacity="0.62"
            />
            <path
              d="M96 90C96 118 106 136 120 145C134 136 144 118 144 90"
              fill="#C89B54"
              fillOpacity="0.55"
            />
            <path d="M104 72L116 84M118 68L130 82M132 70L140 80" strokeOpacity="0.35" />
            <path d="M84 128C68 122 62 110 66 96C80 100 88 112 88 126" fill="#7D966D" fillOpacity="0.52" />
            <path d="M156 128C172 122 178 110 174 96C160 100 152 112 152 126" fill="#7D966D" fillOpacity="0.52" />
          </g>
        )}

        {(variant === 'tea' || variant === 'cabin') && (
          <g stroke={p.line} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="120" cy="118" rx="46" ry="12" fill={p.wash} fillOpacity="0.8" />
            <path d="M90 84H146V102C146 116 135 122 118 122C101 122 90 116 90 102V84Z" fill="#FAF4E6" />
            <path d="M146 90H154C160 90 162 96 160 102C158 108 152 110 146 108" />
            <path d="M106 72C102 64 110 58 106 50" strokeOpacity="0.5" />
            <path d="M124 70C120 62 128 56 124 48" strokeOpacity="0.5" />
          </g>
        )}
      </svg>

      {isPlaceholder && (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 text-center">
          <p className="text-[11px] font-medium tracking-wide text-[#4e4332]">
            {title || '點開上傳照片'}
          </p>
        </div>
      )}
    </div>
  );
}
