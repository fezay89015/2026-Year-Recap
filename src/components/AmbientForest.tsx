import { FOREST_BACKDROP_URL } from '../data/initialBook';

const AMBIENT_MOTES = [
  { top: '18%', left: '9%', size: 8, delay: '0s', drift: false },
  { top: '34%', left: '16%', size: 5, delay: '1.8s', drift: true },
  { top: '72%', left: '11%', size: 6, delay: '0.9s', drift: true },
  { top: '20%', right: '10%', size: 7, delay: '1.2s', drift: true },
  { top: '64%', right: '12%', size: 6, delay: '0.6s', drift: false },
  { top: '80%', right: '20%', size: 5, delay: '2.2s', drift: true },
];

export function AmbientForest() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#e9e4d7]">
      {/* Hand-drawn watercolor forest clearing backdrop */}
      <img
        src={FOREST_BACKDROP_URL}
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center opacity-95"
      />

      {/* Gentle warm sunlit cream paper veil so the book rests calmly on the clearing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(246, 242, 232, 0.22) 0%, rgba(214, 210, 192, 0.14) 58%, rgba(120, 126, 106, 0.2) 100%)',
        }}
      />

      {/* Soft painted warm pollen spores */}
      {AMBIENT_MOTES.map((mote, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className={`absolute rounded-full ${mote.drift ? 'animate-orb-drift' : 'animate-orb-float'}`}
          style={{
            top: mote.top,
            left: mote.left,
            right: mote.right,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
            backgroundColor: '#f5e4aa',
            boxShadow: '0 0 8px rgba(235, 208, 132, 0.55)',
          }}
        />
      ))}
    </div>
  );
}
