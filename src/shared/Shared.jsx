export const WireframeIllustration = ({ size = 180 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="100" rx="95" ry="38" stroke="#0038FF" strokeWidth="1.2" opacity="0.4" transform="rotate(-20 100 100)"/>
    <ellipse cx="100" cy="100" rx="85" ry="30" stroke="#0038FF" strokeWidth="1" opacity="0.3" transform="rotate(40 100 100)"/>
    <circle cx="100" cy="100" r="68" fill="#E0E9FF" stroke="#0038FF" strokeWidth="1"/>
    <ellipse cx="105" cy="108" rx="22" ry="13" stroke="#0038FF" strokeWidth="1.5"/>
    <circle cx="105" cy="108" r="6" stroke="#0038FF" strokeWidth="1.2"/>
    <circle cx="105" cy="108" r="2" fill="#0038FF"/>
    <path d="M88 72 L90 80 L98 82 L90 84 L88 92 L86 84 L78 82 L86 80 Z" stroke="#0038FF" strokeWidth="1.2" fill="none"/>
    <circle cx="76" cy="95" r="2.5" stroke="#0038FF" strokeWidth="1.2"/>
    <path d="M70 90 Q95 75 125 88 Q140 94 138 108" stroke="#0038FF" strokeWidth="1.2" fill="none"/>
    <path d="M72 112 Q100 128 130 118" stroke="#0038FF" strokeWidth="1" fill="none" opacity="0.6"/>
    <path d="M82 128 L82 155 L106 155 L106 136 L95 128 Z" stroke="#0038FF" strokeWidth="1.5" fill="white"/>
    <path d="M95 128 L95 136 L106 136" stroke="#0038FF" strokeWidth="1.2" fill="none"/>
    <circle cx="128" cy="142" r="10" stroke="#0038FF" strokeWidth="1.3" fill="none"/>
    <line x1="124" y1="142" x2="132" y2="142" stroke="#0038FF" strokeWidth="1.3"/>
    <line x1="128" y1="138" x2="128" y2="146" stroke="#0038FF" strokeWidth="1.3"/>
    <path d="M128 52 L148 42 L142 58" stroke="#0038FF" strokeWidth="1.3" fill="none"/>
    <path d="M58 152 L42 165 L56 168" stroke="#0038FF" strokeWidth="1.3" fill="none"/>
    <path d="M104 148 L98 158 L104 156 L100 168" stroke="#0038FF" strokeWidth="1.2" fill="none"/>
  </svg>
);

export const Img = ({ height = 240, borderRadius = 12 }) => (
  <img src="/wireframe.png" alt="" style={{ width: "100%", height, objectFit: "cover", borderRadius, display: "block" }} />
);

export const IllustrationPlaceholder = ({ height = 240, bgColor = "#E0E9FF", borderRadius = 12 }) => (
  <div style={{ background: bgColor, height, width: "100%", borderRadius, overflow: "hidden" }}>
    <Img height={height} borderRadius={0} />
  </div>
);

export const PersonAvatar = ({ size = 80 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: "#E0E9FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <svg width={size * 0.4} height={size * 0.4} fill="none" stroke="#6685FF" strokeWidth="1.2" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  </div>
);

export const LogoBadge = () => (
  <div style={{ border: "1.5px solid #B3C5FF", borderRadius: 6, padding: "6px 10px", fontSize: 11, color: "#B3C5FF", fontWeight: 500 }}>LOGO</div>
);
