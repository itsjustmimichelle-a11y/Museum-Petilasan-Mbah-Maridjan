import React from 'react';

interface Panorama360SceneProps {
  sceneKey: 'pendopo' | 'artefak' | 'masjid' | 'kaliadem' | 'srimanganti';
}

const SceneContent: React.FC<{ sceneKey: Panorama360SceneProps['sceneKey'] }> = ({ sceneKey }) => {
  // Note: 0deg = x:0 (North/Merapi), 90deg = x:600 (East), 180deg = x:1200 (South), 270deg = x:1800 (West), 360deg = x:2400 (North/Merapi)
  // Left edge (x=0) and Right edge (x=2400) share exact ridge heights and horizon y=330 for seamless 360 wrapping!

  const skyPalette =
    sceneKey === 'srimanganti'
      ? { top: '#FCE8D5', bottom: '#FAF3E6', ridge: '#7F9E84', ground: '#D9E2CE' }
      : sceneKey === 'kaliadem'
        ? { top: '#E9EFEF', bottom: '#F7F3EA', ridge: '#8CA191', ground: '#DDD5C7' }
        : { top: '#EDE9DF', bottom: '#FAF7F0', ridge: '#86A38A', ground: '#E2E7D8' };

  return (
    <g>
      {/* Seamless Sky Backdrop */}
      <defs>
        <linearGradient id={`sky-${sceneKey}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyPalette.top} />
          <stop offset="100%" stopColor={skyPalette.bottom} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="2400" height="340" fill={`url(#sky-${sceneKey})`} />

      {/* Seamless Soft Sun & Morning Clouds */}
      <circle cx="520" cy="110" r="38" fill="#F6D594" opacity="0.7" />
      <g fill="#FFFFFF" opacity="0.82">
        <ellipse cx="260" cy="95" rx="68" ry="18" />
        <ellipse cx="920" cy="82" rx="85" ry="20" />
        <ellipse cx="1480" cy="105" rx="72" ry="16" />
        <ellipse cx="2040" cy="88" rx="76" ry="18" />
      </g>

      {/* Distant Mountain Horizon (Matches x=0 and x=2400 at y=280) */}
      <path
        d="M0 280 Q140 245 300 272 T640 268 T980 285 T1360 264 T1720 282 T2080 262 Q2260 250 2400 280 L2400 345 L0 345 Z"
        fill={skyPalette.ridge}
        opacity="0.52"
      />

      {/* Mount Merapi Cone Split Seamlessly at x=0 and x=2400 (center = 0° / 360° North) OR centered at 100px for Pendopo */}
      {/* Placing Merapi centered at x=100 (approx 15° NNE) so full cone is visible cleanly near 0°/360° */}
      <g transform="translate(0, 0)">
        {/* Cute Steam Puffs */}
        <circle cx="112" cy="64" r="16" fill="#FFFFFF" stroke="#8C7E71" strokeWidth="1.4" />
        <circle cx="136" cy="48" r="12" fill="#FFFFFF" stroke="#8C7E71" strokeWidth="1.4" />
        <circle cx="96" cy="46" r="9" fill="#FFFFFF" stroke="#8C7E71" strokeWidth="1.4" />
        {/* Merapi Slope */}
        <path
          d="M-70 330 L78 96 C92 84 124 84 138 96 L290 330 Z"
          fill="#729674"
          stroke="#2D1F18"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M32 168 L78 96 C92 84 124 84 138 96 L184 168 C154 180 128 170 108 182 C88 170 62 180 32 168 Z"
          fill="#A9998A"
          stroke="#2D1F18"
          strokeWidth="1.8"
        />
        {/* Gentle Face */}
        <circle cx="94" cy="204" r="4" fill="#2D1F18" />
        <circle cx="124" cy="204" r="4" fill="#2D1F18" />
        <ellipse cx="83" cy="212" rx="6" ry="3.5" fill="#E88B73" opacity="0.55" />
        <ellipse cx="135" cy="212" rx="6" ry="3.5" fill="#E88B73" opacity="0.55" />
        <path d="M103 213 C107 218 111 218 115 213" stroke="#2D1F18" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Midground Rolling Hills (Seamless at y=330) */}
      <path
        d="M0 330 C190 295 360 325 580 305 C810 285 1030 322 1280 302 C1540 282 1780 322 2040 302 C2220 290 2320 315 2400 330 L2400 560 L0 560 Z"
        fill={skyPalette.ground}
        stroke="#2D1F18"
        strokeWidth="1.8"
      />

      {/* Ground Stone Walkway Band (Seamless y=410..560) */}
      <rect x="0" y="425" width="2400" height="135" fill="#DFD5C3" />
      <path d="M0 425 H2400" stroke="#A69781" strokeWidth="2" />
      {/* Paving Stone Details */}
      {[120, 340, 560, 780, 1020, 1260, 1520, 1740, 1980, 2220].map((px, i) => (
        <g key={i} opacity="0.55">
          <ellipse cx={px} cy={465} rx="28" ry="8" fill="#CFC2AC" stroke="#9B8C75" strokeWidth="1" />
          <ellipse cx={px + 95} cy={505} rx="34" ry="9" fill="#CFC2AC" stroke="#9B8C75" strokeWidth="1" />
        </g>
      ))}

      {/* Pine Groves Distributed Seamlessly */}
      {[340, 385, 510, 1080, 1130, 1680, 1730, 2180, 2240].map((tx, idx) => (
        <g key={idx} transform={`translate(${tx}, 335)`}>
          <path d="M0 0 L18 -56 L36 0 Z" fill="#2D5A43" stroke="#1E3B2C" strokeWidth="1.6" />
          <path d="M4 -28 L18 -72 L32 -28 Z" fill="#3B7256" stroke="#1E3B2C" strokeWidth="1.5" />
          <rect x="15" y="0" width="6" height="14" fill="#5A3921" />
        </g>
      ))}

      {/* SCENE-SPECIFIC 360 ARCHITECTURE & LANDMARKS */}
      {sceneKey === 'pendopo' && (
        <g>
          {/* East (around x=760 / 115deg): Javanese Wooden Joglo Pavilion */}
          <g transform="translate(610, 175)">
            <rect x="30" y="120" width="260" height="130" fill="#EFE7D6" stroke="#2D1F18" strokeWidth="2" />
            {/* Joglo Roof */}
            <path d="M0 125 L80 65 L240 65 L320 125 Z" fill="#B44B24" stroke="#2D1F18" strokeWidth="2.2" />
            <path d="M80 65 L160 10 L240 65 Z" fill="#993D1B" stroke="#2D1F18" strokeWidth="2.2" />
            {/* Teak Pillars (Soko Guru) */}
            <rect x="46" y="125" width="14" height="125" fill="#7D5233" stroke="#2D1F18" strokeWidth="2" />
            <rect x="115" y="125" width="14" height="125" fill="#7D5233" stroke="#2D1F18" strokeWidth="2" />
            <rect x="191" y="125" width="14" height="125" fill="#7D5233" stroke="#2D1F18" strokeWidth="2" />
            <rect x="260" y="125" width="14" height="125" fill="#7D5233" stroke="#2D1F18" strokeWidth="2" />
            {/* Memorial Signboard */}
            <rect x="108" y="138" width="104" height="28" rx="4" fill="#2D1F18" />
            <text x="160" y="156" textAnchor="middle" fill="#FAF7F0" fontSize="11" fontWeight="600" fontFamily="serif">
              PETILASAN KINAHREJO
            </text>
          </g>

          {/* South (around x=1430 / 215deg): Dedication Plaque & Stone Fence */}
          <g transform="translate(1355, 290)">
            <rect x="0" y="30" width="150" height="105" rx="6" fill="#E8DFCE" stroke="#2D1F18" strokeWidth="2" />
            <rect x="18" y="48" width="114" height="58" rx="3" fill="#2D1F18" />
            <path d="M34 68 H116 M34 82 H102" stroke="#D5A664" strokeWidth="2.5" strokeLinecap="round" />
            <text x="75" y="22" textAnchor="middle" fill="#1F1A17" fontSize="12" fontWeight="700" fontFamily="serif">
              PRASASTI 2010
            </text>
          </g>

          {/* West (around x=2020 / 305deg): Edelweiss Garden & Wooden Bench */}
          <g transform="translate(1930, 345)">
            <rect x="40" y="45" width="90" height="14" rx="3" fill="#8C5B38" stroke="#2D1F18" strokeWidth="1.8" />
            <rect x="52" y="59" width="8" height="22" fill="#5A3921" />
            <rect x="110" y="59" width="8" height="22" fill="#5A3921" />
            {/* Edelweiss Bushes */}
            {[0, 22, 145, 168].map((fx, fi) => (
              <g key={fi} transform={`translate(${fx}, 48)`}>
                <path d="M12 28 Q12 10 12 4" stroke="#2D5A43" strokeWidth="2.5" />
                <circle cx="12" cy="4" r="6" fill="#FAF7F0" stroke="#9A6B2F" strokeWidth="1.2" />
                <circle cx="12" cy="4" r="2.2" fill="#E6B24A" />
              </g>
            ))}
          </g>
        </g>
      )}

      {sceneKey === 'artefak' && (
        <g>
          {/* East (x=600 / 90deg): Preserved Melted Motorbikes & Bicycles */}
          <g transform="translate(500, 295)">
            <rect x="0" y="108" width="210" height="22" rx="4" fill="#CFC4B0" stroke="#2D1F18" strokeWidth="2" />
            {/* Bike 1 */}
            <circle cx="52" cy="82" r="24" fill="none" stroke="#4D4742" strokeWidth="6" />
            <circle cx="126" cy="82" r="24" fill="none" stroke="#4D4742" strokeWidth="6" />
            <path d="M52 82 L78 46 H108 L126 82 M78 46 L68 24 H84" stroke="#5A534E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 48 C84 36 102 37 114 50" fill="#7D756F" stroke="#2D1F18" strokeWidth="2" />
          </g>

          {/* South (x=1166 / 175deg): Gamelan Kenong & Kitchenware */}
          <g transform="translate(1070, 305)">
            <rect x="0" y="64" width="190" height="58" rx="4" fill="#9A714C" stroke="#2D1F18" strokeWidth="2" />
            <ellipse cx="48" cy="54" rx="22" ry="11" fill="#B89048" stroke="#2D1F18" strokeWidth="2" />
            <circle cx="48" cy="47" r="7" fill="#D5A664" stroke="#2D1F18" strokeWidth="1.6" />
            <ellipse cx="102" cy="54" rx="22" ry="11" fill="#B89048" stroke="#2D1F18" strokeWidth="2" />
            <circle cx="102" cy="47" r="7" fill="#D5A664" stroke="#2D1F18" strokeWidth="1.6" />
            <path d="M144 62 V34 C144 28 172 28 172 34 V62 Z" fill="#7D756F" stroke="#2D1F18" strokeWidth="2" />
          </g>

          {/* West (x=1800 / 270deg): Volunteer Vehicle Frame */}
          <g transform="translate(1680, 285)">
            <rect x="-15" y="118" width="270" height="22" rx="4" fill="#CFC4B0" stroke="#2D1F18" strokeWidth="2" />
            <path d="M20 100 L35 55 L85 30 H185 L220 68 V100 Z" fill="#8C837A" stroke="#2D1F18" strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="88" y="40" width="42" height="26" rx="2" fill="#4D4742" />
            <rect x="140" y="40" width="44" height="26" rx="2" fill="#4D4742" />
            <circle cx="66" cy="104" r="20" fill="#2D2824" stroke="#181412" strokeWidth="2" />
            <circle cx="182" cy="104" r="20" fill="#2D2824" stroke="#181412" strokeWidth="2" />
          </g>
        </g>
      )}

      {sceneKey === 'masjid' && (
        <g>
          {/* South-East (x=900 / 135deg): Preserved Al-Amin Mosque */}
          <g transform="translate(760, 200)">
            <rect x="20" y="88" width="240" height="135" fill="#EAE3D5" stroke="#2D1F18" strokeWidth="2" />
            <path d="M0 92 L140 24 L280 92 Z" fill="#B44B24" stroke="#2D1F18" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M116 26 C116 6 164 6 164 26" fill="#D5A664" stroke="#2D1F18" strokeWidth="2" />
            <path d="M62 223 V152 C62 134 94 134 94 152 V223" fill="#5A483A" stroke="#2D1F18" strokeWidth="2" />
            <path d="M124 223 V146 C124 128 156 128 156 146 V223" fill="#5A483A" stroke="#2D1F18" strokeWidth="2" />
            <path d="M186 223 V152 C186 134 218 134 218 152 V223" fill="#5A483A" stroke="#2D1F18" strokeWidth="2" />
          </g>

          {/* South-West (x=1500 / 225deg): Historic Bedug Drum Shelter */}
          <g transform="translate(1430, 310)">
            <rect x="12" y="15" width="10" height="100" fill="#7D5233" stroke="#2D1F18" strokeWidth="1.8" />
            <rect x="118" y="15" width="10" height="100" fill="#7D5233" stroke="#2D1F18" strokeWidth="1.8" />
            <path d="M0 18 L70 -10 L140 18 Z" fill="#9A6B2F" stroke="#2D1F18" strokeWidth="2" />
            <ellipse cx="70" cy="70" rx="34" ry="18" fill="#6E4427" stroke="#2D1F18" strokeWidth="2" />
          </g>
        </g>
      )}

      {sceneKey === 'kaliadem' && (
        <g>
          {/* East (x=530 / 80deg): Kaligendol Riverbed & Batu Alien */}
          <g transform="translate(430, 320)">
            <path d="M0 95 C80 65 180 65 260 95 L220 140 L30 140 Z" fill="#BFCAD0" stroke="#7A8E96" strokeWidth="1.6" />
            {/* Giant Batu Alien Boulder */}
            <path d="M90 105 C85 52 130 28 165 44 C196 58 202 95 178 110 Z" fill="#8C847C" stroke="#2D1F18" strokeWidth="2.2" />
            <circle cx="132" cy="72" r="4" fill="#2D1F18" />
            <circle cx="154" cy="72" r="4" fill="#2D1F18" />
            <path d="M138 82 H148" stroke="#2D1F18" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* South (x=1200 / 180deg): Concrete Kaliadem Bunker */}
          <g transform="translate(1050, 275)">
            <path d="M18 148 L52 52 H248 L282 148 Z" fill="#A69F96" stroke="#2D1F18" strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="110" y="88" width="80" height="60" rx="5" fill="#3B3531" stroke="#2D1F18" strokeWidth="2.2" />
            <path d="M58 52 H242" stroke="#787168" strokeWidth="7" strokeLinecap="round" />
          </g>

          {/* West (x=1830 / 275deg): BPPTKG Safety Signpost */}
          <g transform="translate(1790, 285)">
            <rect x="34" y="40" width="8" height="100" fill="#4D4742" />
            <rect x="0" y="10" width="76" height="44" rx="5" fill="#D95D24" stroke="#2D1F18" strokeWidth="2" />
            <path d="M38 20 L50 42 H26 Z" fill="#FFFFFF" />
          </g>
        </g>
      )}

      {sceneKey === 'srimanganti' && (
        <g>
          {/* North-East (x=230 / 35deg): Ceremonial Lanterns & Stone Gate */}
          <g transform="translate(175, 250)">
            <path d="M10 175 L40 40 M150 175 L120 40" stroke="#7D5233" strokeWidth="7" strokeLinecap="round" />
            <path d="M25 65 Q80 95 135 65" fill="none" stroke="#2D1F18" strokeWidth="2" />
            <rect x="44" y="72" width="22" height="30" rx="6" fill="#F6C86E" stroke="#2D1F18" strokeWidth="1.8" />
            <rect x="94" y="72" width="22" height="30" rx="6" fill="#F6C86E" stroke="#2D1F18" strokeWidth="1.8" />
          </g>

          {/* South (x=1300 / 195deg): View Overlooking Distant Green Valley & Merapi Ridge */}
          <g transform="translate(1160, 285)">
            <path d="M0 110 L90 25 L195 110 Z" fill="#6F9073" stroke="#2D1F18" strokeWidth="2" />
            <path d="M135 110 L215 45 L295 110 Z" fill="#84A387" stroke="#2D1F18" strokeWidth="1.8" />
          </g>

          {/* West (x=1930 / 290deg): Labuhan Tumpeng & Floral Offerings */}
          <g transform="translate(1865, 345)">
            <ellipse cx="64" cy="70" rx="52" ry="16" fill="#C9A86A" stroke="#2D1F18" strokeWidth="2" />
            <path d="M36 66 L64 10 L92 66 Z" fill="#F2C85B" stroke="#2D1F18" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="44" cy="64" r="6" fill="#E87A64" stroke="#2D1F18" strokeWidth="1.2" />
            <circle cx="84" cy="64" r="6" fill="#FAF7F0" stroke="#2D1F18" strokeWidth="1.2" />
          </g>
        </g>
      )}
    </g>
  );
};

export const Panorama360Scene: React.FC<Panorama360SceneProps> = ({ sceneKey }) => {
  return (
    <svg
      viewBox="0 0 4800 560"
      preserveAspectRatio="none"
      className="h-full w-full max-w-none block select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Tile 1: 0° -> 360° */}
      <g transform="translate(0, 0)">
        <SceneContent sceneKey={sceneKey} />
      </g>
      {/* Tile 2: 360° -> 720° (seamless wrap) */}
      <g transform="translate(2400, 0)">
        <SceneContent sceneKey={sceneKey} />
      </g>
    </svg>
  );
};
