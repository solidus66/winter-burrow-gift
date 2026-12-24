import { useId, type CSSProperties } from 'react';

type Props = { className?: string; style?: CSSProperties };

export default function CabinIllustration({ className = '', style }: Props) {
  const id = `cabin-${useId().replace(/:/g, '')}`;

  return (
    <svg className={className} style={style} viewBox="-185 -180 370 375" role="img" aria-label="Уютный деревянный домик под снегом" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#987257" /><stop offset="1" stopColor="#4d3b32" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor="#ffe7ad" stopOpacity=".95" /><stop offset=".28" stopColor="#e8b66f" stopOpacity=".4" /><stop offset="1" stopColor="#e8b66f" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="13" /></filter>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" /><feOffset dy="7" /><feComponentTransfer><feFuncA type="linear" slope=".35" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        <ellipse cx="0" cy="158" rx="150" ry="25" fill="#09171d" opacity=".45" />
        <path d="M-112 6L0 -76L112 6V142H-112Z" fill={`url(#${id}-wood)`} stroke="#b18a62" strokeOpacity=".4" strokeWidth="4" />
        <path d="M-135 7L0 -98L135 7L115 19L0 -65L-115 19Z" fill="#273c3e" stroke="#a9b8ad" strokeWidth="5" />
        <path d="M-114 9L0 -77L114 9" fill="none" stroke="#e1e6d9" strokeWidth="7" strokeLinecap="round" />
        <path d="M-77 25V139M-38 0V142M40 0V142M79 25V139" stroke="#3f332d" strokeOpacity=".34" strokeWidth="3" />
        <rect x="-82" y="36" width="43" height="51" rx="3" fill="#f3ce8d" stroke="#49382e" strokeWidth="8" />
        <path d="M-60 39V84M-80 61H-42" stroke="#74533b" strokeWidth="4" />
        <rect x="39" y="36" width="43" height="51" rx="3" fill="#f3ce8d" stroke="#49382e" strokeWidth="8" />
        <path d="M60 39V84M41 61H80" stroke="#74533b" strokeWidth="4" />
        <path d="M-19 142V72Q0 44 19 72V142Z" fill="#342a27" stroke="#48372e" strokeWidth="7" />
        <circle cx="10" cy="105" r="3" fill="#e4b66f" />
        <ellipse cx="0" cy="52" rx="175" ry="140" fill={`url(#${id}-glow)`} opacity=".35" filter={`url(#${id}-blur)`} />
      </g>
      <g className="cabin-illustration-chimney">
        <path d="M66 -66V-112H94V-48" fill="#35464a" stroke="#a9b8ad" strokeWidth="3" />
        <path d="M60 -112H100V-105H60Z" fill="#dce4da" />
        <g className="cabin-smoke" fill="none" stroke="#dbe5e1" strokeWidth="4.5" strokeLinecap="round" filter={`url(#${id}-blur)`}>
          <path className="cabin-smoke-puff cabin-smoke-puff--one" d="M76 -116C60 -125 91 -132 77 -143C68 -151 82 -157 88 -164" />
          <path className="cabin-smoke-puff cabin-smoke-puff--two" d="M88 -119C105 -128 78 -137 94 -147C103 -155 91 -161 86 -168" />
          <path className="cabin-smoke-puff cabin-smoke-puff--three" d="M82 -117C70 -126 96 -134 84 -145C76 -153 91 -160 96 -168" />
        </g>
      </g>
    </svg>
  );
}
