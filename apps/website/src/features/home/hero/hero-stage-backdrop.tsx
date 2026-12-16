import { COIN, STAGE_H, STAGE_W } from "./hero-stage";

const CX = COIN.fx * STAGE_W;
const CY = COIN.fy * STAGE_H;
const CR = COIN.r * STAGE_H;
const COIN_BASE_Y = CY + CR;

/*
 * Geometry measured from the reference frame (fractions -> 1600x1200):
 *   wall edge        x .784                      -> 1254
 *   cube top         L(.677,.417) F(.771,.467) R(.883,.417) B(.784,.365)
 *   cube front edge  F -> F'(.771,.653)
 *   cube base left   L'(.68,.597); base right runs to (1,.556)
 *   floor sheet      upper (0,.83)->(.62,.69), lower (0,.97)->(.53,.775)->(.66,.75)
 */
const L = [1083, 500];
const F = [1234, 560];
const R = [1413, 500];
const B = [1254, 438];
const Lb = [1088, 716];
const Fb = [1234, 784];
const Rb = [1413, 726];
/* horizontal slab: back corner under the coin (.617,.688), front corner (.658,.711) */
const SB = [987, 826];
const SF = [1053, 866];
const pts = (...p: number[][]) => p.map((q) => q.join(",")).join(" ");

/**
 * Lighting + architecture layer under the WebGL coin. Drawn in the
 * reference's 4:3 coordinates and fitted with `meet`; visible overflow lets
 * the wall, floor and atmosphere continue to the screen edges.
 */
export function HeroStageBackdrop() {
  return (
    <svg
      className="absolute inset-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        {/* atmosphere */}
        <radialGradient id="hs-bg-centre" gradientUnits="userSpaceOnUse" cx="760" cy="640" r="860">
          <stop offset="0" stopColor="#2c38e4" />
          <stop offset="0.42" stopColor="#2128c4" />
          <stop offset="0.8" stopColor="#13168a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0b0d56" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hs-bg-tl" gradientUnits="userSpaceOnUse" cx="60" cy="-60" r="900">
          <stop offset="0" stopColor="#05063a" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#0a0c52" stopOpacity="0.65" />
          <stop offset="1" stopColor="#0b0d56" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-bg-top" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="0" y2="400">
          <stop offset="0" stopColor="#06073e" stopOpacity="0.85" />
          <stop offset="1" stopColor="#06073e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hs-bg-bottom" gradientUnits="userSpaceOnUse" x1="0" y1="820" x2="0" y2="1220">
          <stop offset="0" stopColor="#02031a" stopOpacity="0" />
          <stop offset="1" stopColor="#02031a" stopOpacity="0.95" />
        </linearGradient>

        {/* light pouring down left of the wall edge */}
        <linearGradient id="hs-light-x" gradientUnits="userSpaceOnUse" x1="1090" y1="0" x2="1254" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="hs-light-y" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="520">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f4f3ff" />
          <stop offset="1" stopColor="#c7c4ff" />
        </linearGradient>
        <mask id="hs-light-mask" maskUnits="userSpaceOnUse" x="900" y="-900" width="500" height="1500">
          <rect x="900" y="-900" width="500" height="1500" fill="url(#hs-light-x)" />
        </mask>
        <radialGradient id="hs-bloom">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#d9d6ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7c78ff" stopOpacity="0" />
        </radialGradient>

        {/* wall + cube */}
        <linearGradient id="hs-wall" gradientUnits="userSpaceOnUse" x1="1254" y1="0" x2="1720" y2="700">
          <stop offset="0" stopColor="#2a40e0" />
          <stop offset="0.35" stopColor="#1a2bb8" />
          <stop offset="0.7" stopColor="#101b8c" />
          <stop offset="1" stopColor="#080e5c" />
        </linearGradient>
        <linearGradient id="hs-wall-edge" gradientUnits="userSpaceOnUse" x1="1254" y1="0" x2="1330" y2="0">
          <stop offset="0" stopColor="#7f9cff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#4f6bff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hs-cube-top" gradientUnits="userSpaceOnUse" x1="1083" y1="470" x2="1413" y2="470">
          <stop offset="0" stopColor="#9fb4ff" />
          <stop offset="0.3" stopColor="#5f80ff" />
          <stop offset="0.55" stopColor="#2f4ad8" />
          <stop offset="1" stopColor="#1f33bc" />
        </linearGradient>
        <linearGradient id="hs-cube-left" gradientUnits="userSpaceOnUse" x1="0" y1="500" x2="0" y2="784">
          <stop offset="0" stopColor="#2f45d6" />
          <stop offset="0.35" stopColor="#1a2a9e" />
          <stop offset="1" stopColor="#101a78" />
        </linearGradient>
        <linearGradient id="hs-cube-right" gradientUnits="userSpaceOnUse" x1="0" y1="500" x2="0" y2="784">
          <stop offset="0" stopColor="#2236c8" />
          <stop offset="1" stopColor="#0f1a86" />
        </linearGradient>

        {/* floor */}
        <linearGradient id="hs-floor" gradientUnits="userSpaceOnUse" x1="0" y1="620" x2="0" y2="1150">
          <stop offset="0" stopColor="#2430cc" stopOpacity="0.6" />
          <stop offset="0.2" stopColor="#2430c8" />
          <stop offset="0.45" stopColor="#1520a0" />
          <stop offset="1" stopColor="#060a42" />
        </linearGradient>
        <linearGradient id="hs-floor-dark" gradientUnits="userSpaceOnUse" x1="1234" y1="640" x2="1700" y2="1100">
          <stop offset="0" stopColor="#141c98" />
          <stop offset="0.5" stopColor="#0a0f62" />
          <stop offset="1" stopColor="#04062e" />
        </linearGradient>
        <linearGradient id="hs-sheet" gradientUnits="userSpaceOnUse" x1="520" y1="890" x2="600" y2="1080">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.4" stopColor="#eef0ff" stopOpacity="0.95" />
          <stop offset="0.8" stopColor="#c6ccf2" stopOpacity="0.9" />
          <stop offset="1" stopColor="#9aa3e0" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="hs-under" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="1200">
          <stop offset="0" stopColor="#0c1260" />
          <stop offset="1" stopColor="#02031c" />
        </linearGradient>
        <linearGradient id="hs-pillar-front" gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="500">
          <stop offset="0" stopColor="#3a5cf0" />
          <stop offset="0.6" stopColor="#2944d6" />
          <stop offset="1" stopColor="#1f36c2" />
        </linearGradient>
        <linearGradient id="hs-slab-top" gradientUnits="userSpaceOnUse" x1="500" y1="905" x2="560" y2="1050">
          <stop offset="0" stopColor="#f7f8ff" />
          <stop offset="0.5" stopColor="#dfe3fa" />
          <stop offset="1" stopColor="#b9bfe6" />
        </linearGradient>
        <linearGradient id="hs-slab-sheen" gradientUnits="userSpaceOnUse" x1="-600" y1="0" x2="1053" y2="0">
          <stop offset="0" stopColor="#4a55c8" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.85" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="1" stopColor="#8f9cf0" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="hs-slab-side" gradientUnits="userSpaceOnUse" x1="0" y1="860" x2="0" y2="1300">
          <stop offset="0" stopColor="#8e97d4" />
          <stop offset="1" stopColor="#3a43a0" />
        </linearGradient>
        <radialGradient id="hs-cyan">
          <stop offset="0" stopColor="#5fb4ff" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="#3f7cff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#2a40ff" stopOpacity="0" />
        </radialGradient>

        <filter id="hs-blur-xl" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="70" />
        </filter>
        <filter id="hs-blur-lg" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter id="hs-blur-md" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="hs-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* ---------- atmosphere (desktop; mobile uses the section CSS) ---------- */}
      <g className="hidden lg:inline">
        <rect x="-3000" y="-900" width="7600" height="3000" fill="#0b0d56" />
        <rect x="-3000" y="-900" width="7600" height="3000" fill="url(#hs-bg-centre)" />
        <rect x="-3000" y="-900" width="7600" height="3000" fill="url(#hs-bg-tl)" />
        <rect x="-3000" y="-900" width="7600" height="3000" fill="url(#hs-bg-top)" />
      </g>

      {/* ---------- floor behind the sheet ---------- */}
      <polygon
        points={pts([-3000, 1000], [600, 760], Lb, Fb, [1600, 667], [4600, 600], [4600, 2100], [-3000, 2100])}
        fill="url(#hs-floor)"
        filter="url(#hs-blur-lg)"
      />
      <polygon points={pts([900, 740], Lb, Fb, [1600, 667], [4600, 600], [4600, 1100], [900, 1100])} fill="url(#hs-floor-dark)" filter="url(#hs-blur-sm)" />
      {/* right of the cube the floor falls into shadow */}
      <polygon points={pts(Fb, [1600, 667], [4600, 600], [4600, 1400], [1100, 1400])} fill="url(#hs-floor-dark)" filter="url(#hs-blur-md)" />
      {/* perspective tiles */}
      <g stroke="#9fb0ff" strokeOpacity="0.12" strokeWidth="1.4">
        <line x1="700" y1="760" x2="1234" y2="1010" />
        <line x1="520" y1="800" x2="1000" y2="1030" />
        <line x1="900" y1="690" x2="1088" y2="776" />
        <line x1="760" y1="1000" x2="1234" y2="852" />
        <line x1="1234" y1="784" x2="1600" y2="890" />
        <line x1="1300" y1="900" x2="1600" y2="800" />
      </g>

      {/* cyan glow around the coin, behind the architecture */}
      <ellipse cx={CX + 40} cy={CY - 40} rx={CR * 2.6} ry={CR * 2.1} fill="url(#hs-cyan)" />
      {/* ---------- light + bloom ---------- */}
      <ellipse cx="1120" cy="120" rx="380" ry="420" fill="url(#hs-bloom)" filter="url(#hs-blur-xl)" />
      <ellipse cx="1200" cy="300" rx="120" ry="260" fill="#ffffff" opacity="0.45" filter="url(#hs-blur-lg)" />
      <g mask="url(#hs-light-mask)">
        <polygon points={pts([1060, -900], [1254, -900], B, L, [1060, 470])} fill="url(#hs-light-y)" filter="url(#hs-blur-sm)" />
      </g>

      {/* ---------- tall wall (right) ---------- */}
      <polygon points={pts([1254, -900], [4600, -900], [4600, 600], [1600, 667], Rb, R, B)} fill="url(#hs-wall)" />
      {/* pillar front face (x .775 - .882), brighter than its side */}
      <polygon points={pts([1254, -900], [1413, -900], R, B)} fill="url(#hs-pillar-front)" />
      <polygon points={pts([1254, -900], [1330, -900], [1330, 470], B)} fill="url(#hs-wall-edge)" />
      <line x1="1254" y1="-900" x2={B[0]} y2={B[1]} stroke="#c7d0ff" strokeOpacity="0.55" strokeWidth="1.6" />
      <line x1="1413" y1="-900" x2={R[0]} y2={R[1]} stroke="#9aa8ff" strokeOpacity="0.35" strokeWidth="1.6" />
      <line x1={R[0]} y1={R[1]} x2={Rb[0]} y2={Rb[1]} stroke="#9aa8ff" strokeOpacity="0.25" strokeWidth="1.4" />

      {/* ---------- cube step ---------- */}
      <polygon points={pts(L, F, Fb, Lb)} fill="url(#hs-cube-left)" />
      <polygon points={pts(F, R, Rb, Fb)} fill="url(#hs-cube-right)" />
      <polygon points={pts(L, F, R, B)} fill="url(#hs-cube-top)" />
      {/* wall shadow falling across the top */}
      <polygon points={pts(B, [1300, 470], F)} fill="#0f178f" opacity="0.55" filter="url(#hs-blur-sm)" />
      <g fill="none" stroke="#dde3ff" strokeWidth="1.6">
        <polyline points={pts(L, F, R)} strokeOpacity="0.6" />
        <line x1={F[0]} y1={F[1]} x2={Fb[0]} y2={Fb[1]} strokeOpacity="0.35" />
        <polyline points={pts(Lb, Fb, [1600, 667], [4600, 600])} strokeOpacity="0.4" />
        <line x1={B[0]} y1={B[1]} x2={R[0]} y2={R[1]} strokeOpacity="0.25" />
      </g>

      {/* fade to near-black at the bottom */}
      <rect x="-3000" y="-900" width="7600" height="3000" fill="url(#hs-bg-bottom)" />

      {/* lit floor left of the coin, with faint perspective tiles */}
      <polygon points={pts([-3000, 1250], [-200, 860], [700, 720], SB, [-3000, 1367])} fill="#4a86ff" opacity="0.45" filter="url(#hs-blur-lg)" />
      <ellipse cx="520" cy="820" rx="700" ry="170" fill="#3f7cff" opacity="0.45" filter="url(#hs-blur-xl)" />
      <g stroke="#b3c2ff" strokeOpacity="0.1" strokeWidth="1.3">
        <line x1="-400" y1="900" x2="960" y2="780" />
        <line x1="40" y1="760" x2="300" y2="905" />
        <line x1="300" y1="735" x2="560" y2="870" />
        <line x1="560" y1="715" x2="800" y2="845" />
      </g>

      {/* shadow on the floor between the coin and the cube base */}
      <polygon points={pts(SB, Lb, Fb, [1150, 880], SF)} fill="#070b4a" opacity="0.75" filter="url(#hs-blur-md)" />

      {/* ---------- horizontal slab (the bright floor band) ---------- */}
      {/* dark reflective floor in front of the slab */}
      <polygon points={pts([-3000, 1849], [SF[0], SF[1] + 26], [1600, 1250], [1600, 2100], [-3000, 2100])} fill="url(#hs-under)" />
      {/* front side face */}
      <polygon points={pts([-3000, 1823], SF, [SF[0], SF[1] + 26], [-3000, 1849])} fill="url(#hs-slab-side)" />
      {/* top face */}
      <polygon points={pts([-3000, 1367], SB, SF, [-3000, 1823])} fill="url(#hs-slab-top)" />
      <polygon points={pts([-3000, 1367], SB, SF, [-3000, 1823])} fill="url(#hs-slab-sheen)" />
      {/* soft luminous glow along the slab */}
      <polygon points={pts([-3000, 1367], SB, SF, [-3000, 1823])} fill="#ffffff" opacity="0.35" filter="url(#hs-blur-lg)" />
      {/* cross seams */}
      <g stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.4">
        <line x1="720" y1="862" x2="818" y2="922" />
        <line x1="420" y1="903" x2="553" y2="984" />
        <line x1="90" y1="948" x2="263" y2="1052" />
      </g>
      {/* crisp edges */}
      <g fill="none" strokeWidth="1.6">
        <line x1="-3000" y1="1367" x2={SB[0]} y2={SB[1]} stroke="#ffffff" strokeOpacity="0.7" />
        <line x1={SB[0]} y1={SB[1]} x2={SF[0]} y2={SF[1]} stroke="#ffffff" strokeOpacity="0.8" />
        <line x1="-3000" y1="1823" x2={SF[0]} y2={SF[1]} stroke="#eef1ff" strokeOpacity="0.85" />
        <line x1={SF[0]} y1={SF[1]} x2={SF[0]} y2={SF[1] + 26} stroke="#c9d0ff" strokeOpacity="0.5" />
      </g>

      {/* coin: contact shadow, hotspot at the slab end, reflection down the front face */}
      <ellipse cx={CX + 18} cy={COIN_BASE_Y + 6} rx={CR * 0.45} ry={CR * 0.07} fill="#141a66" opacity="0.6" filter="url(#hs-blur-md)" />
      <ellipse cx={SF[0] - 30} cy={SF[1] - 12} rx="34" ry="10" fill="#ffffff" opacity="0.75" filter="url(#hs-blur-sm)" />
      <ellipse cx={CX - 10} cy={SF[1] + 140} rx={CR * 0.32} ry={CR * 0.7} fill="#9fb0ff" opacity="0.16" filter="url(#hs-blur-lg)" />
      <ellipse cx={CX + 30} cy={SF[1] + 120} rx={CR * 0.12} ry={CR * 0.55} fill="#c9d4ff" opacity="0.12" filter="url(#hs-blur-md)" />

    </svg>
  );
}
