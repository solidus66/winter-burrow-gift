import { useId } from 'react';

type Scene = 'lights' | 'tracks' | 'wish';
type Props = { scene: Scene };

function Pine({ x, y, scale = 1, fill }: { x: number; y: number; scale?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 L-7 130 L7 130Z" fill="#382f29" />
      <path d="M0 -118 C-17 -88 -25 -67 -42 -43 C-27 -48 -23 -40 -56 -6 C-34 -12 -24 -8 -68 34 C-42 28 -24 34 -78 72 C-40 68 -19 78 0 84 C19 78 40 68 78 72 C24 34 42 28 68 34 C24 -8 34 -12 56 -6 C23 -40 27 -48 42 -43 C25 -67 17 -88 0 -118Z" fill={`url(#${fill})`} />
      <path d="M-39 -42Q-10 -52 0 -91Q9 -52 40 -42M-55 1Q-14 -7 0 -47Q14 -7 55 1M-64 42Q-20 34 0 -5Q20 34 64 42" fill="none" stroke="#82968a" strokeOpacity=".38" strokeWidth="5" strokeLinecap="round" />
      <path d="M-42 -43Q-20 -51 0 -89Q18 -53 42 -43" fill="none" stroke="#e0e6dc" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

function Ground({ snow }: { snow: string }) {
  return (
    <g className="activity-art-ground">
      <path d="M0 350Q120 285 250 328T520 305T900 342V520H0Z" fill="#a9bdba" opacity=".22" />
      <path d="M0 390Q160 315 320 365T620 348T900 374V520H0Z" fill={`url(#${snow})`} />
      <path d="M0 403Q170 338 320 380T650 365T900 395" fill="none" stroke="#eef0e4" strokeOpacity=".58" strokeWidth="5" />
      <path d="M0 430Q170 378 330 412T650 395T900 430" fill="none" stroke="#d7e1d8" strokeOpacity=".45" strokeWidth="2" />
    </g>
  );
}

function Cabin({ x, y, scale, wood, glow, blur, shadow }: { x: number; y: number; scale: number; wood: string; glow: string; blur: string; shadow: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} filter={`url(#${shadow})`}>
      <ellipse cx="0" cy="158" rx="150" ry="25" fill="#09171d" opacity=".45" />
      <path d="M-112 6L0 -76L112 6V142H-112Z" fill={`url(#${wood})`} stroke="#b18a62" strokeOpacity=".4" strokeWidth="4" />
      <path d="M-135 7L0 -98L135 7L115 19L0 -65L-115 19Z" fill="#273c3e" stroke="#a9b8ad" strokeWidth="5" />
      <path d="M-114 9L0 -77L114 9" fill="none" stroke="#e1e6d9" strokeWidth="7" strokeLinecap="round" />
      <path d="M-77 25V139M-38 0V142M40 0V142M79 25V139" stroke="#3f332d" strokeOpacity=".34" strokeWidth="3" />
      <rect x="-82" y="36" width="43" height="51" rx="3" fill="#f3ce8d" stroke="#49382e" strokeWidth="8" />
      <path d="M-60 39V84M-80 61H-42" stroke="#74533b" strokeWidth="4" />
      <rect x="39" y="36" width="43" height="51" rx="3" fill="#f3ce8d" stroke="#49382e" strokeWidth="8" />
      <path d="M60 39V84M41 61H80" stroke="#74533b" strokeWidth="4" />
      <path d="M-19 142V72Q0 44 19 72V142Z" fill="#342a27" stroke="#48372e" strokeWidth="7" />
      <circle cx="10" cy="105" r="3" fill="#e4b66f" />
      <ellipse cx="0" cy="52" rx="175" ry="140" fill={`url(#${glow})`} opacity=".35" filter={`url(#${blur})`} />
    </g>
  );
}

function ArtDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id + '-sky'} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#263d49"/><stop offset=".62" stopColor="#1a3038"/><stop offset="1" stopColor="#101e26"/></linearGradient>
      <linearGradient id={id + '-snow'} x1="0" y1="0" x2=".2" y2="1"><stop stopColor="#e0e6dc"/><stop offset="1" stopColor="#8fa9ac"/></linearGradient>
      <linearGradient id={id + '-pine'} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#49615a"/><stop offset=".48" stopColor="#29443f"/><stop offset="1" stopColor="#172e32"/></linearGradient>
      <linearGradient id={id + '-wood'} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#987257"/><stop offset="1" stopColor="#4d3b32"/></linearGradient>
      <radialGradient id={id + '-glow'}><stop stopColor="#ffe7ad" stopOpacity=".95"/><stop offset=".28" stopColor="#e8b66f" stopOpacity=".4"/><stop offset="1" stopColor="#e8b66f" stopOpacity="0"/></radialGradient>
      <filter id={id + '-blur'} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="13"/></filter>
      <filter id={id + '-shadow'} x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feOffset dy="7"/><feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
  );
}

function Lights({ id }: { id: string }) {
  const pine = id + '-pine', snow = id + '-snow', glow = id + '-glow', blur = id + '-blur';
  return (
    <>
      <g className="activity-art-back">
        <circle cx="730" cy="86" r="43" fill="#d9e1d5" opacity=".65"/><circle cx="730" cy="86" r="74" fill="#d9e1d5" opacity=".08"/>
        <Pine x={80} y={285} scale={1.5} fill={pine}/><Pine x={225} y={260} scale={1.15} fill={pine}/><Pine x={800} y={265} scale={1.42} fill={pine}/><Pine x={690} y={280} scale={.9} fill={pine}/>
      </g>
      <g className="activity-art-mid">
        <path d="M0 320Q190 250 350 315T680 300T900 315V520H0Z" fill="#1a3438" opacity=".7"/>
        <Pine x={0} y={325} scale={1.05} fill={pine}/><Pine x={900} y={315} scale={1.1} fill={pine}/>
        <path d="M120 405Q270 342 405 380T700 390" fill="none" stroke="#e2e8dd" strokeOpacity=".28" strokeWidth="3" strokeDasharray="3 13"/>
      </g>
      <g className="activity-art-lantern" transform="translate(445 240)">
        <circle r="100" fill={`url(#${glow})`} filter={`url(#${blur})`}/>
        <path d="M-16 -23Q-16 -49 0 -49Q16 -49 16 -23" fill="none" stroke="#c49a60" strokeWidth="6"/>
        <rect x="-27" y="-25" width="54" height="83" rx="9" fill="#26353a" stroke="#bd965e" strokeWidth="7"/>
        <rect x="-14" y="-9" width="28" height="50" rx="5" fill="#ffe1a0"/>
        <path d="M-30 -17H30M-20 60H20" stroke="#bd965e" strokeWidth="6" strokeLinecap="round"/>
      </g>
      <g className="activity-art-fireflies">
        {[[160,180],[300,115],[570,130],[680,220],[760,155],[350,300],[520,345],[110,300]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="23" fill={`url(#${glow})`}/><circle cx={x} cy={y} r="3.5" fill="#ffe6aa"/></g>)}
      </g>
      <Ground snow={snow}/>
    </>
  );
}

function Tracks({ id }: { id: string }) {
  const pine = id + '-pine', snow = id + '-snow', glow = id + '-glow', blur = id + '-blur', wood = id + '-wood', shadow = id + '-shadow';
  const trails = [
    'M110 520 C95 465 150 430 185 390 S155 330 105 300',
    'M270 520 C230 455 325 430 345 370 S280 315 315 265',
    'M420 520 C500 465 360 425 445 370 S555 310 505 265',
    'M575 520 C625 455 500 425 555 365 S505 310 460 270',
    'M790 520 C760 455 650 435 690 385 S780 330 820 290',
  ];
  const footprints: [number, number, number][] = [
    [108,475,-18],[132,440,24],[175,405,-20],[166,365,25],[128,330,-18],
    [270,475,-20],[280,440,20],[330,405,-22],[348,365,24],[318,320,-18],[315,280,18],
    [425,480,-22],[465,445,22],[405,410,-18],[430,375,20],[485,335,-22],[510,290,18],
    [575,475,-18],[605,440,22],[560,405,-22],[550,370,20],[535,330,-18],[495,290,20],
    [790,475,-20],[755,440,20],[690,410,-18],[705,375,22],[765,335,-20],[815,300,18],
  ];
  return (
    <>
      <g className="activity-art-back">
        <Pine x={90} y={285} scale={1.45} fill={pine}/><Pine x={810} y={275} scale={1.5} fill={pine}/><Pine x={235} y={270} scale={.95} fill={pine}/><Pine x={700} y={275} scale={.9} fill={pine}/>
        <Cabin x={460} y={185} scale={.78} wood={wood} glow={glow} blur={blur} shadow={shadow}/>
      </g>
      <Ground snow={snow}/>
      <g className="activity-art-glow"><ellipse cx="460" cy="270" rx="120" ry="95" fill={`url(#${glow})`} filter={`url(#${blur})`}/></g>
      <g className="activity-art-tracks">
        {trails.map((d, i) => (
          <path key={i} d={d} className={i === 3 ? 'activity-trail activity-trail--hint' : 'activity-trail'} />
        ))}
        {footprints.map(([x,y,angle], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`} opacity=".82">
            <ellipse cx="-5" cy="0" rx="4.5" ry="7.5" fill="#f3f1e7"/>
            <ellipse cx="5" cy="0" rx="4.5" ry="7.5" fill="#f3f1e7"/>
          </g>
        ))}
      </g>
    </>
  );
}

function Wish({ id }: { id: string }) {
  const glow = id + '-glow', blur = id + '-blur';
  return (
    <>
      <g className="activity-art-room">
        <path d="M0 0H900V520H0Z" fill="#17272c"/><path d="M0 0H900V70Q680 115 450 78T0 90Z" fill="#293d3b" opacity=".55"/>
        <path d="M65 70H315V295H65Z" fill="#46372e" stroke="#987657" strokeWidth="12"/><path d="M85 90H295V275H85Z" fill="#e7b66f"/>
        <path d="M190 90V275M85 182H295" stroke="#604635" strokeWidth="12"/>
        <ellipse cx="190" cy="180" rx="145" ry="150" fill={`url(#${glow})`} opacity=".45" filter={`url(#${blur})`}/>
        <path d="M610 305V205Q610 125 690 125Q770 125 770 205V305Z" fill="#312a27" stroke="#614a3b" strokeWidth="18"/>
        <path d="M657 300Q640 250 690 205Q742 250 725 300Z" fill="#db8143"/><path d="M678 300Q670 258 690 235Q712 262 704 300Z" fill="#ffe0a0"/>
        <path d="M550 310H825" stroke="#8e6d50" strokeWidth="15" strokeLinecap="round"/>
      </g>
      <g className="activity-art-note">
        <ellipse cx="455" cy="365" rx="105" ry="24" fill="#09171d" opacity=".45"/>
        <g transform="translate(455 300) rotate(-7)">
          <rect x="-62" y="-86" width="124" height="166" rx="4" fill="#bba98a" opacity=".35" transform="translate(7 9)"/>
          <rect x="-62" y="-86" width="124" height="166" rx="4" fill="#e8dfc9" stroke="#c7b99d" strokeWidth="3"/>
          <path d="M-35 -45H35M-35 -22H25M-35 2H31" stroke="#9d8666" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/>
          <path d="M0 29C-22 8 -40 37 0 55C40 37 22 8 0 29Z" fill="#b77b64" opacity=".75"/>
        </g>
      </g>
      <g className="activity-art-dust">{[[400,90],[515,145],[360,235],[550,70],[810,105]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2.5" fill="#f3dcae" opacity=".6"/>)}</g>
      <g className="activity-art-floor"><path d="M0 355Q220 320 450 355T900 350V520H0Z" fill="#765641"/><path d="M0 365Q220 330 450 365T900 360" fill="none" stroke="#b18a69" strokeOpacity=".55" strokeWidth="6"/><path d="M0 420H900M0 470H900" stroke="#3d302a" strokeOpacity=".28" strokeWidth="3"/><ellipse cx="455" cy="360" rx="260" ry="70" fill={`url(#${glow})`} opacity=".14" filter={`url(#${blur})`}/></g>
    </>
  );
}

export default function ActivityArt({ scene }: Props) {
  const id = 'activity-' + scene + '-' + useId().replace(/:/g, '');
  const labels: Record<Scene, string> = {
    lights: 'Зимняя поляна с фонарём и светлячками',
    tracks: 'Заснеженная поляна с тремя цепочками следов и домиком',
    wish: 'Уютная зимняя комната с камином и запиской',
  };
  return (
    <svg className={`activity-art-svg activity-art-svg--${scene}`} viewBox="0 0 900 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label={labels[scene]}>
      <ArtDefs id={id}/>
      <rect width="900" height="520" fill={`url(#${id}-sky)`}/>
      {scene === 'lights' ? <Lights id={id}/> : scene === 'tracks' ? <Tracks id={id}/> : <Wish id={id}/>}
    </svg>
  );
}
