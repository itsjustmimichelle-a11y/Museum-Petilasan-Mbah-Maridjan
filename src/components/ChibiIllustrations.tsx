import React from 'react';

export const GununganDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-[#E4D9C8]" />
    <svg width="28" height="32" viewBox="0 0 28 32" fill="none" className="text-[#9A6B2F] shrink-0">
      <path
        d="M14 2C14 2 24 11 24 21C24 26 19.5 29 14 29C8.5 29 4 26 4 21C4 11 14 2 14 2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="#F2ECE1"
      />
      <path d="M14 7V26M9 17L14 13L19 17M8 22L14 18L20 22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="14" cy="11" r="1.5" fill="#B44B24" />
    </svg>
    <div className="h-px flex-1 bg-[#E4D9C8]" />
  </div>
);

interface MascotProps {
  mood?: 'greeting' | 'wise' | 'volcano' | 'happy';
  size?: number;
  animated?: boolean;
  className?: string;
}

export const ChibiMbahMaridjanMascot: React.FC<MascotProps> = ({
  mood = 'greeting',
  size = 168,
  animated = true,
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      className={`${animated ? 'transition-transform duration-300' : ''} ${className}`}
      role="img"
      aria-label="Mbah Maridjan mascot"
    >
      {/* Warm Halo Circle */}
      <circle cx="90" cy="94" r="76" fill="#F2ECE1" stroke="#E4D9C8" strokeWidth="2" />
      {/* Mini Background Merapi Silhouette */}
      <path d="M26 138L66 78L94 114L120 72L154 138H26Z" fill="#DCE5DC" opacity="0.7" />
      {mood === 'volcano' && (
        <g>
          <circle cx="122" cy="54" r="8" fill="#FFFFFF" stroke="#6B5E53" strokeWidth="1.2" />
          <circle cx="131" cy="46" r="6" fill="#FFFFFF" stroke="#6B5E53" strokeWidth="1.2" />
          <circle cx="117" cy="44" r="5" fill="#FFFFFF" stroke="#6B5E53" strokeWidth="1.2" />
        </g>
      )}

      {/* Ground shadow */}
      <ellipse cx="90" cy="154" rx="40" ry="7" fill="#D6CEBE" opacity="0.65" />

      {/* Jarik Batik Lower Garment */}
      <path d="M62 118H118L122 149C122 151 119 152 115 152H65C61 152 58 151 58 149L62 118Z" fill="#5A3921" stroke="#2D1F18" strokeWidth="2.2" />
      {/* Batik diamond accents */}
      <path d="M72 125L78 132L72 139L66 132Z M90 125L96 132L90 139L84 132Z M108 125L114 132L108 139L102 132Z" fill="#E8D8BE" opacity="0.85" />
      <path d="M81 138L87 145L81 150L75 145Z M99 138L105 145L99 150L93 145Z" fill="#D5A664" opacity="0.75" />

      {/* Sandals */}
      <ellipse cx="75" cy="152" rx="9" ry="4" fill="#8B5A3C" stroke="#2D1F18" strokeWidth="1.8" />
      <ellipse cx="105" cy="152" rx="9" ry="4" fill="#8B5A3C" stroke="#2D1F18" strokeWidth="1.8" />

      {/* Surjan Lurik Torso */}
      <path d="M59 95C59 87 68 83 90 83C112 83 121 87 121 95L124 123H56L59 95Z" fill="#7D5438" stroke="#2D1F18" strokeWidth="2.2" />
      {/* Lurik Vertical Stripes */}
      <path d="M69 86V122M78 84V122M90 84V122M102 84V122M111 86V122" stroke="#3D2618" strokeWidth="2" />
      <path d="M73.5 85V122M84 84V122M96 84V122M106.5 85V122" stroke="#C59B6D" strokeWidth="1.2" />
      {/* Collar */}
      <path d="M80 84L90 95L100 84" fill="#5B3923" stroke="#2D1F18" strokeWidth="2" strokeLinejoin="round" />

      {/* Left Arm */}
      {mood === 'greeting' || mood === 'happy' ? (
        <g>
          <path d="M59 94C46 88 40 74 44 65C47 60 54 62 55 68C56 75 61 81 65 86" fill="#7D5438" stroke="#2D1F18" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="64" r="7" fill="#F6C8A6" stroke="#2D1F18" strokeWidth="2" />
        </g>
      ) : (
        <g>
          <path d="M59 94C49 102 49 114 54 119" stroke="#2D1F18" strokeWidth="12" strokeLinecap="round" />
          <path d="M59 94C49 102 49 114 54 119" stroke="#7D5438" strokeWidth="8" strokeLinecap="round" />
          <circle cx="54" cy="120" r="6" fill="#F6C8A6" stroke="#2D1F18" strokeWidth="2" />
        </g>
      )}

      {/* Right Arm + Wooden Staff when wise/volcano */}
      <g>
        <path d="M121 94C131 102 132 114 127 120" stroke="#2D1F18" strokeWidth="12" strokeLinecap="round" />
        <path d="M121 94C131 102 132 114 127 120" stroke="#7D5438" strokeWidth="8" strokeLinecap="round" />
        {(mood === 'wise' || mood === 'volcano') && (
          <path d="M134 86C134 82 140 81 141 85V152" stroke="#6E4427" strokeWidth="4" strokeLinecap="round" />
        )}
        <circle cx="127" cy="121" r="6.5" fill="#F6C8A6" stroke="#2D1F18" strokeWidth="2" />
      </g>

      {/* Head & Ears */}
      <circle cx="57" cy="62" r="7" fill="#F6C8A6" stroke="#2D1F18" strokeWidth="2" />
      <circle cx="123" cy="62" r="7" fill="#F6C8A6" stroke="#2D1F18" strokeWidth="2" />
      <rect x="59" y="34" width="62" height="52" rx="26" fill="#F8D2B4" stroke="#2D1F18" strokeWidth="2.3" />

      {/* Gray hair tufts */}
      <path d="M59 54C56 49 58 43 62 43M121 54C124 49 122 43 118 43" stroke="#E8E4DC" strokeWidth="4" strokeLinecap="round" />

      {/* Blangkon Yogyakarta */}
      <path d="M57 49C57 31 71 21 90 21C109 21 123 31 123 49C113 44 102 42 90 42C78 42 67 44 57 49Z" fill="#7D5233" stroke="#2D1F18" strokeWidth="2.2" />
      {/* Blangkon Mondolan (back knot visible slightly on side) */}
      <circle cx="124" cy="44" r="6" fill="#684127" stroke="#2D1F18" strokeWidth="2" />
      {/* Blangkon Fold Lines */}
      <path d="M64 38C73 33 84 31 90 31C96 31 107 33 116 38" stroke="#D5A664" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M70 30C78 26 102 26 110 30" stroke="#472B19" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M74 44L90 38L106 44" stroke="#2D1F18" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Face Expressions */}
      {/* White Elder Eyebrows */}
      <path d="M71 53C74 50 79 50 81 52" stroke="#F4F1EA" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M99 52C101 50 106 50 109 53" stroke="#F4F1EA" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M71 53C74 50 79 50 81 52" stroke="#5A4E46" strokeWidth="1" strokeLinecap="round" />
      <path d="M99 52C101 50 106 50 109 53" stroke="#5A4E46" strokeWidth="1" strokeLinecap="round" />

      {/* Eyes */}
      {mood === 'happy' ? (
        <>
          <path d="M72 61C74 58 78 58 80 61" stroke="#2D1F18" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M100 61C102 58 106 58 108 61" stroke="#2D1F18" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="76" cy="60" r="3.4" fill="#2D1F18" />
          <circle cx="104" cy="60" r="3.4" fill="#2D1F18" />
          <circle cx="77" cy="58.8" r="1.1" fill="#FFFFFF" />
          <circle cx="105" cy="58.8" r="1.1" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="69" cy="67" rx="5" ry="3" fill="#E88B73" opacity="0.55" />
      <ellipse cx="111" cy="67" rx="5" ry="3" fill="#E88B73" opacity="0.55" />

      {/* Cute White Mustache & Smile */}
      <path d="M80 71C84 68 88 68 90 70C92 68 96 68 100 71C97 74 92 74 90 72C88 74 83 74 80 71Z" fill="#F4F1EA" stroke="#6B5E53" strokeWidth="1" />
      <path d="M84 76C87 79 93 79 96 76" stroke="#2D1F18" strokeWidth="2" strokeLinecap="round" />

      {/* Optional Flower Accent for happy mood */}
      {mood === 'happy' && (
        <g transform="translate(38, 102)">
          <circle cx="8" cy="8" r="3.5" fill="#F4A261" stroke="#2D1F18" strokeWidth="1.2" />
          <circle cx="8" cy="2" r="3" fill="#FAF7F0" stroke="#2D1F18" strokeWidth="1" />
          <circle cx="14" cy="8" r="3" fill="#FAF7F0" stroke="#2D1F18" strokeWidth="1" />
          <circle cx="8" cy="14" r="3" fill="#FAF7F0" stroke="#2D1F18" strokeWidth="1" />
          <circle cx="2" cy="8" r="3" fill="#FAF7F0" stroke="#2D1F18" strokeWidth="1" />
        </g>
      )}
    </svg>
  );
};

export const ChibiFigureAvatar: React.FC<{ roleId: 'mbah' | 'sultan' | 'sar' | 'guide' }> = ({ roleId }) => {
  if (roleId === 'mbah') {
    return <ChibiMbahMaridjanMascot mood="wise" size={112} animated={false} />;
  }

  if (roleId === 'sultan') {
    return (
      <svg width="112" height="112" viewBox="0 0 120 120" fill="none" role="img" aria-label="Sultan Hamengkubuwono IX">
        <circle cx="60" cy="60" r="54" fill="#F2ECE1" stroke="#E4D9C8" strokeWidth="1.8" />
        {/* Beskap Royal Black & Gold */}
        <path d="M36 74C36 66 44 62 60 62C76 62 84 66 84 74L87 102H33L36 74Z" fill="#231E1B" stroke="#181412" strokeWidth="2" />
        <path d="M60 63V101M48 70H54M66 70H72M48 79H54M66 79H72" stroke="#D5A664" strokeWidth="1.8" strokeLinecap="round" />
        {/* Keris hilt peek */}
        <path d="M51 94L69 91" stroke="#B6843D" strokeWidth="4" strokeLinecap="round" />
        {/* Head */}
        <rect x="38" y="31" width="44" height="36" rx="18" fill="#F7CFAF" stroke="#231E1B" strokeWidth="2" />
        {/* Kuluk Royal Hat */}
        <path d="M40 36L43 13C49 10 71 10 77 13L80 36H40Z" fill="#231E1B" stroke="#181412" strokeWidth="2" />
        <path d="M40 33H80" stroke="#D5A664" strokeWidth="3.5" />
        <path d="M52 13V32M60 12V32M68 13V32" stroke="#D5A664" strokeWidth="1.4" />
        {/* Eyes & Gentle Smile */}
        <circle cx="51" cy="49" r="2.5" fill="#231E1B" />
        <circle cx="69" cy="49" r="2.5" fill="#231E1B" />
        <ellipse cx="46" cy="54" rx="3.5" ry="2" fill="#E88B73" opacity="0.5" />
        <ellipse cx="74" cy="54" rx="3.5" ry="2" fill="#E88B73" opacity="0.5" />
        <path d="M55 57C58 60 62 60 65 57" stroke="#231E1B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (roleId === 'sar') {
    return (
      <svg width="112" height="112" viewBox="0 0 120 120" fill="none" role="img" aria-label="SAR and Volcanology Team">
        <circle cx="60" cy="60" r="54" fill="#F2ECE1" stroke="#E4D9C8" strokeWidth="1.8" />
        {/* Orange SAR Vest */}
        <path d="M36 74C36 66 44 62 60 62C76 62 84 66 84 74L87 102H33L36 74Z" fill="#D95D24" stroke="#231E1B" strokeWidth="2" />
        <rect x="37" y="80" width="46" height="5" fill="#EDEAE4" />
        <rect x="36" y="90" width="48" height="4" fill="#EDEAE4" />
        {/* Walkie Talkie */}
        <rect x="82" y="69" width="9" height="16" rx="2" fill="#2B2725" stroke="#181412" strokeWidth="1.4" />
        <path d="M86.5 69V61" stroke="#2B2725" strokeWidth="2" strokeLinecap="round" />
        {/* Head */}
        <rect x="38" y="33" width="44" height="35" rx="17" fill="#F7CFAF" stroke="#231E1B" strokeWidth="2" />
        {/* Yellow Safety Helmet */}
        <path d="M35 39C35 23 46 15 60 15C74 15 85 23 85 39H35Z" fill="#F2B830" stroke="#231E1B" strokeWidth="2" />
        <path d="M32 39H88" stroke="#231E1B" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="27" r="5.5" fill="#FFFFFF" stroke="#231E1B" strokeWidth="1.2" />
        <path d="M60 24V30M57 27H63" stroke="#B44B24" strokeWidth="2" strokeLinecap="round" />
        {/* Eyes & Smile */}
        <circle cx="51" cy="50" r="2.5" fill="#231E1B" />
        <circle cx="69" cy="50" r="2.5" fill="#231E1B" />
        <ellipse cx="46" cy="55" rx="3.5" ry="2" fill="#E88B73" opacity="0.55" />
        <ellipse cx="74" cy="55" rx="3.5" ry="2" fill="#E88B73" opacity="0.55" />
        <path d="M55 57C58 61 62 61 65 57" stroke="#231E1B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="112" height="112" viewBox="0 0 120 120" fill="none" role="img" aria-label="Kinahrejo Local Guide">
      <circle cx="60" cy="60" r="54" fill="#F2ECE1" stroke="#E4D9C8" strokeWidth="1.8" />
      {/* Sage Guide Shirt */}
      <path d="M36 74C36 66 44 62 60 62C76 62 84 66 84 74L87 102H33L36 74Z" fill="#3C6B52" stroke="#231E1B" strokeWidth="2" />
      {/* Batik Scarf */}
      <path d="M45 64C52 72 68 72 75 64L70 76L60 72L50 76L45 64Z" fill="#B44B24" stroke="#231E1B" strokeWidth="1.6" />
      {/* Camera */}
      <rect x="48" y="80" width="24" height="16" rx="3.5" fill="#2F2B28" stroke="#181412" strokeWidth="1.5" />
      <circle cx="60" cy="88" r="4.5" fill="#E8E4DC" stroke="#181412" strokeWidth="1.5" />
      {/* Head */}
      <rect x="38" y="33" width="44" height="35" rx="17" fill="#F7CFAF" stroke="#231E1B" strokeWidth="2" />
      {/* Safari Guide Hat */}
      <path d="M40 36C41 22 49 17 60 17C71 17 79 22 80 36H40Z" fill="#D9C5A3" stroke="#231E1B" strokeWidth="2" />
      <path d="M30 37C42 33 78 33 90 37C80 41 40 41 30 37Z" fill="#C4AD88" stroke="#231E1B" strokeWidth="2" />
      {/* Eyes & Smile */}
      <circle cx="51" cy="50" r="2.5" fill="#231E1B" />
      <circle cx="69" cy="50" r="2.5" fill="#231E1B" />
      <ellipse cx="46" cy="55" rx="3.5" ry="2" fill="#E88B73" opacity="0.55" />
      <ellipse cx="74" cy="55" rx="3.5" ry="2" fill="#E88B73" opacity="0.55" />
      <path d="M55 57C58 61 62 61 65 57" stroke="#231E1B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const ChibiMerapiVolcano: React.FC<{ expression: 'calm' | 'curious' | 'alert' | 'erupting' }> = ({
  expression,
}) => {
  const skyColor =
    expression === 'calm'
      ? '#EAF2EC'
      : expression === 'curious'
        ? '#F7F0DF'
        : expression === 'alert'
          ? '#FCEAE1'
          : '#F9DADA';

  return (
    <svg viewBox="0 0 260 185" className="w-full h-auto" role="img" aria-label={`Mount Merapi (${expression})`}>
      <rect x="4" y="4" width="252" height="177" rx="14" fill={skyColor} stroke="#E4D9C8" strokeWidth="1.5" />
      {/* Fluffy Steam / Ash Puffs */}
      {expression === 'calm' && (
        <g>
          <circle cx="130" cy="40" r="10" fill="#FFFFFF" stroke="#A6B4A6" strokeWidth="1.4" />
          <circle cx="142" cy="31" r="8" fill="#FFFFFF" stroke="#A6B4A6" strokeWidth="1.4" />
          <circle cx="122" cy="27" r="6" fill="#FFFFFF" stroke="#A6B4A6" strokeWidth="1.4" />
        </g>
      )}
      {expression === 'curious' && (
        <g>
          <circle cx="130" cy="39" r="12" fill="#F7F2E7" stroke="#9A6B2F" strokeWidth="1.4" />
          <circle cx="145" cy="28" r="9" fill="#F7F2E7" stroke="#9A6B2F" strokeWidth="1.4" />
          <circle cx="118" cy="24" r="7" fill="#F7F2E7" stroke="#9A6B2F" strokeWidth="1.4" />
        </g>
      )}
      {(expression === 'alert' || expression === 'erupting') && (
        <g>
          <path
            d="M115 54C104 38 113 20 130 20C147 20 156 38 145 54"
            fill={expression === 'erupting' ? '#7D6F68' : '#CFC7BE'}
            stroke="#2D1F18"
            strokeWidth="1.6"
          />
          <circle cx="114" cy="24" r="8" fill={expression === 'erupting' ? '#92837B' : '#DCD5CD'} stroke="#2D1F18" strokeWidth="1.4" />
          <circle cx="146" cy="24" r="8" fill={expression === 'erupting' ? '#92837B' : '#DCD5CD'} stroke="#2D1F18" strokeWidth="1.4" />
          {expression === 'erupting' && (
            <path d="M124 54L129 41L135 54" fill="#E05324" />
          )}
        </g>
      )}

      {/* Mountain Body */}
      <path d="M22 158L108 55C113 50 147 50 152 55L238 158H22Z" fill="#729674" stroke="#2D1F18" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Upper rocky slope */}
      <path d="M84 84L108 55C114 50 146 50 152 55L176 84C162 91 147 86 130 92C113 86 98 91 84 84Z" fill="#A9998A" stroke="#2D1F18" strokeWidth="1.8" />

      {/* Lava drip on alert/erupting */}
      {(expression === 'alert' || expression === 'erupting') && (
        <path d="M122 55C122 68 128 73 128 84M138 55C140 65 135 72 137 78" stroke="#D9481E" strokeWidth="4" strokeLinecap="round" />
      )}

      {/* Cute Chibi Face on Merapi */}
      {expression === 'calm' && (
        <g>
          <circle cx="113" cy="112" r="3.8" fill="#2D1F18" />
          <circle cx="147" cy="112" r="3.8" fill="#2D1F18" />
          <ellipse cx="104" cy="119" rx="5" ry="3" fill="#E88B73" opacity="0.65" />
          <ellipse cx="156" cy="119" rx="5" ry="3" fill="#E88B73" opacity="0.65" />
          <path d="M123 118C127 123 133 123 137 118" stroke="#2D1F18" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}
      {expression === 'curious' && (
        <g>
          <circle cx="113" cy="112" r="4.2" fill="#2D1F18" />
          <circle cx="147" cy="112" r="4.2" fill="#2D1F18" />
          <ellipse cx="104" cy="119" rx="5" ry="3" fill="#E88B73" opacity="0.6" />
          <ellipse cx="156" cy="119" rx="5" ry="3" fill="#E88B73" opacity="0.6" />
          <circle cx="130" cy="120" r="3.5" fill="#2D1F18" />
        </g>
      )}
      {expression === 'alert' && (
        <g>
          <path d="M107 104L118 108M153 104L142 108" stroke="#2D1F18" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="113" cy="114" r="3.8" fill="#2D1F18" />
          <circle cx="147" cy="114" r="3.8" fill="#2D1F18" />
          <path d="M123 124C126 120 134 120 137 124" stroke="#2D1F18" strokeWidth="2.3" strokeLinecap="round" />
        </g>
      )}
      {expression === 'erupting' && (
        <g>
          <path d="M107 103L118 109M153 103L142 109" stroke="#2D1F18" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M109 113L117 117L109 120" stroke="#2D1F18" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M151 113L143 117L151 120" stroke="#2D1F18" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="130" cy="125" rx="7" ry="5" fill="#2D1F18" />
        </g>
      )}

      {/* Little Pine Trees at Base */}
      <g fill="#2D5A43" stroke="#1E3B2C" strokeWidth="1.3">
        <path d="M38 158L46 138L54 158Z" />
        <path d="M56 158L63 142L70 158Z" />
        <path d="M192 158L200 140L208 158Z" />
        <path d="M210 158L218 136L226 158Z" />
      </g>
      <path d="M12 158H248" stroke="#2D1F18" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const GallerySvgPlate: React.FC<{ plate: 'artifacts_2010' | 'masjid_alamin' | 'bunker_kaliadem' }> = ({
  plate,
}) => {
  if (plate === 'artifacts_2010') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover bg-[#F4EFE4]" role="img" aria-label="2010 Eruption Relics Illustration">
        <rect width="400" height="300" fill="#F4EFE4" />
        {/* Warm Archival Framing */}
        <path d="M24 248H376" stroke="#CBBFA9" strokeWidth="2" />
        {/* Background Joglo Pillars */}
        <rect x="46" y="34" width="14" height="214" fill="#9A714C" stroke="#2D1F18" strokeWidth="2" />
        <rect x="340" y="34" width="14" height="214" fill="#9A714C" stroke="#2D1F18" strokeWidth="2" />
        <path d="M30 40L200 18L370 40" stroke="#7A5232" strokeWidth="8" strokeLinecap="round" />
        {/* Preserved Motorbike Silhouette */}
        <g transform="translate(80, 128)">
          <rect x="-12" y="102" width="136" height="16" rx="4" fill="#D9CEBA" stroke="#2D1F18" strokeWidth="1.8" />
          <circle cx="24" cy="78" r="24" fill="none" stroke="#4D4742" strokeWidth="6" />
          <circle cx="92" cy="78" r="24" fill="none" stroke="#4D4742" strokeWidth="6" />
          <path d="M24 78L48 44H76L92 78M48 44L38 22H52" stroke="#5A534E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 46C55 34 72 35 82 48" fill="#7D756F" stroke="#2D1F18" strokeWidth="2" />
        </g>
        {/* Preserved Gamelan Kenong & Kettle on Display Table */}
        <g transform="translate(226, 152)">
          <rect x="0" y="54" width="102" height="42" rx="3" fill="#B68B5D" stroke="#2D1F18" strokeWidth="2" />
          <ellipse cx="30" cy="46" rx="18" ry="10" fill="#8C6E42" stroke="#2D1F18" strokeWidth="2" />
          <circle cx="30" cy="40" r="6" fill="#C29B56" stroke="#2D1F18" strokeWidth="1.6" />
          <path d="M62 52V28C62 24 84 24 84 28V52Z" fill="#7F7873" stroke="#2D1F18" strokeWidth="2" />
          <path d="M84 36H94V44H84" stroke="#2D1F18" strokeWidth="2" fill="none" />
        </g>
        {/* Cute archival plaque */}
        <rect x="148" y="68" width="104" height="36" rx="4" fill="#FAF7F0" stroke="#9A6B2F" strokeWidth="1.8" />
        <text x="200" y="90" textAnchor="middle" fill="#2D1F18" fontSize="11" fontWeight="600" fontFamily="serif">
          KOLEKSI 2010
        </text>
      </svg>
    );
  }

  if (plate === 'masjid_alamin') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover bg-[#EAF0EA]" role="img" aria-label="Masjid Al-Amin Kinahrejo Illustration">
        <rect width="400" height="300" fill="#EDF1EB" />
        {/* Merapi Distant Cone */}
        <path d="M210 210L300 84L390 210H210Z" fill="#9BB39E" stroke="#2D1F18" strokeWidth="1.8" />
        <circle cx="306" cy="64" r="10" fill="#FFFFFF" opacity="0.9" />
        {/* Ground */}
        <rect x="0" y="210" width="400" height="90" fill="#DCE2D5" />
        <path d="M0 210H400" stroke="#2D1F18" strokeWidth="1.8" />
        {/* Preserved Mosque Structure */}
        <g transform="translate(68, 92)">
          <rect x="12" y="54" width="156" height="64" fill="#E8E1D3" stroke="#2D1F18" strokeWidth="2" />
          <path d="M0 56L90 12L180 56H0Z" fill="#B44B24" stroke="#2D1F18" strokeWidth="2" strokeLinejoin="round" />
          <path d="M74 14C74 2 106 2 106 14" fill="#C9A86A" stroke="#2D1F18" strokeWidth="1.8" />
          <path d="M90 -2V6" stroke="#2D1F18" strokeWidth="2" strokeLinecap="round" />
          {/* Arch Doorways */}
          <path d="M40 118V82C40 72 60 72 60 82V118" fill="#5A483A" stroke="#2D1F18" strokeWidth="1.8" />
          <path d="M80 118V78C80 68 100 68 100 78V118" fill="#5A483A" stroke="#2D1F18" strokeWidth="1.8" />
          <path d="M120 118V82C120 72 140 72 140 82V118" fill="#5A483A" stroke="#2D1F18" strokeWidth="1.8" />
        </g>
        {/* Bedug under shelter */}
        <g transform="translate(260, 178)">
          <ellipse cx="22" cy="18" rx="18" ry="11" fill="#7D5233" stroke="#2D1F18" strokeWidth="1.8" />
          <path d="M10 28L6 40M34 28L38 40" stroke="#2D1F18" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover bg-[#F2ECE1]" role="img" aria-label="Bunker Kaliadem Illustration">
      <rect width="400" height="300" fill="#F2ECE1" />
      {/* Merapi Summit behind Bunker */}
      <path d="M90 205L200 48L310 205H90Z" fill="#7F9C82" stroke="#2D1F18" strokeWidth="2" />
      <circle cx="200" cy="34" r="10" fill="#FFFFFF" stroke="#6B5E53" strokeWidth="1.4" />
      <circle cx="215" cy="24" r="7" fill="#FFFFFF" stroke="#6B5E53" strokeWidth="1.4" />
      {/* Volcanic Sand & Rocks */}
      <path d="M0 205H400V300H0Z" fill="#D8CFC0" />
      <path d="M0 205H400" stroke="#2D1F18" strokeWidth="1.8" />
      {/* Concrete Kaliadem Bunker */}
      <path d="M84 228L108 164H292L316 228H84Z" fill="#A8A198" stroke="#2D1F18" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="166" y="182" width="68" height="46" rx="4" fill="#3D3834" stroke="#2D1F18" strokeWidth="2" />
      <path d="M114 164H286" stroke="#7A746C" strokeWidth="5" />
      {/* Safety Signpost */}
      <rect x="330" y="168" width="4" height="58" fill="#4D4742" />
      <rect x="314" y="150" width="36" height="22" rx="3" fill="#D95D24" stroke="#2D1F18" strokeWidth="1.6" />
      <path d="M332 155L339 166H325Z" fill="#FFFFFF" />
    </svg>
  );
};
