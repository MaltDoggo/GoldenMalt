// Malt (GoldenMalt): ilustración original en SVG, dibujada a mano para este sitio.
type Props = { className?: string; title?: string };

const INK = "#1c1a17";
const FUR = "#d9a441";
const FUR_SHADE = "#b9842c";
const EAR = "#7a4a22";
const CREAM = "#f6e7c8";
const COAT = "#fbfaf6";
const COAT_SHADE = "#e3e0d6";
const NOTE = "#203a5c";

export function Malt({ className, title = "Ilustración de Malt, golden retriever con bata de laboratorio y cuaderno" }: Props) {
  return (
    <svg viewBox="0 0 240 280" className={className} role="img" aria-label={title} strokeLinecap="round" strokeLinejoin="round">
      <title>{title}</title>
      {/* Cuerpo con bata */}
      <path d="M52 272 C50 222 66 192 120 188 C174 192 190 222 188 272 Z" fill={COAT} stroke={INK} strokeWidth="3.4" />
      <path d="M120 190 L104 236 L120 272" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M120 190 L136 236 L120 272" fill="none" stroke={INK} strokeWidth="2.6" />
      <path d="M92 196 C98 214 108 222 120 222 C132 222 142 214 148 196" fill={FUR} stroke={INK} strokeWidth="2.4" />
      <path d="M100 200 C108 212 132 212 140 200" fill={CREAM} stroke="none" />
      <path d="M150 236 L170 236" stroke={INK} strokeWidth="1.8" />
      <rect x="152" y="228" width="12" height="16" rx="2" fill={COAT_SHADE} stroke={INK} strokeWidth="1.6" />
      <path d="M156 224 L156 232" stroke={NOTE} strokeWidth="2.6" />
      {/* Cuaderno y brazo */}
      <g transform="rotate(-8 84 240)">
        <rect x="58" y="214" width="52" height="44" rx="4" fill={NOTE} stroke={INK} strokeWidth="3" />
        <path d="M64 214 L64 258" stroke={CREAM} strokeWidth="1.6" strokeDasharray="3 4" />
        <path d="M72 228 L102 228 M72 236 L98 236 M72 244 L100 244" stroke={CREAM} strokeWidth="1.4" opacity="0.7" />
      </g>
      <path d="M64 254 C70 246 86 244 96 252 C100 258 92 266 82 266 C72 266 62 262 64 254 Z" fill={FUR} stroke={INK} strokeWidth="2.6" />
      {/* Cabeza */}
      <path d="M62 112 C58 70 86 44 120 44 C154 44 182 70 178 112 C176 150 152 178 120 178 C88 178 64 150 62 112 Z" fill={FUR} stroke={INK} strokeWidth="3.6" />
      <path d="M78 74 C90 60 104 54 120 54" fill="none" stroke={FUR_SHADE} strokeWidth="4" opacity="0.6" />
      {/* Orejas caídas */}
      <path d="M72 70 C46 70 36 104 40 138 C42 156 58 160 66 146 C74 130 76 100 82 80 Z" fill={EAR} stroke={INK} strokeWidth="3.2" />
      <path d="M168 70 C194 70 204 104 200 138 C198 156 182 160 174 146 C166 130 164 100 158 80 Z" fill={EAR} stroke={INK} strokeWidth="2.6" />
      {/* Hocico */}
      <path d="M90 134 C90 114 104 106 120 106 C136 106 150 114 150 134 C150 156 136 166 120 166 C104 166 90 156 90 134 Z" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      <path d="M110 122 C110 116 130 116 130 122 C130 130 124 134 120 134 C116 134 110 130 110 122 Z" fill={INK} />
      <path d="M114 121 C116 119 119 119 120 120" stroke={COAT} strokeWidth="1.6" fill="none" />
      <path d="M120 134 L120 142 C116 150 106 150 102 144 M120 142 C124 150 134 150 138 144" fill="none" stroke={INK} strokeWidth="2.2" />
      <path d="M112 148 C114 156 126 156 128 148" fill="#d86a5a" stroke={INK} strokeWidth="1.6" />
      {/* Ojos */}
      <ellipse cx="98" cy="100" rx="5" ry="6.5" fill={INK} />
      <ellipse cx="142" cy="100" rx="5" ry="6.5" fill={INK} />
      <circle cx="100" cy="97.5" r="1.6" fill={COAT} />
      <circle cx="144" cy="97.5" r="1.6" fill={COAT} />
      <path d="M88 86 C93 82 100 82 105 85" fill="none" stroke={INK} strokeWidth="2.6" />
      <path d="M135 85 C140 82 147 82 152 86" fill="none" stroke={INK} strokeWidth="2" />
      {/* Mechón */}
      <path d="M110 46 C112 36 120 34 122 44 C126 36 134 38 132 48" fill={FUR} stroke={INK} strokeWidth="2.4" />
    </svg>
  );
}