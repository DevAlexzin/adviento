// Each illustration uses the day's inner shadow, outer shadow and accent.
function makeup([title, , palette, motif]) {
  const colors = palette.split(' ').map(hex => '#' + hex);
  const [light, dark, accent] = colors;
  const decoration = {
    arc: '<path d="M80 98 Q158 26 261 74 L306 54" stroke-width="4" fill="none"/>',
    double: '<path d="M204 89 Q263 90 316 49 Q290 84 204 89"/>'
  }[motif] || [[291,107,30],[319,85,19],[315,126,12]]
    .slice(0, motif === '♥' ? 2 : 3)
    .map(([x,y,size]) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" stroke="none">${motif}</text>`).join('');
  return `<svg viewBox="0 0 360 200" role="img" aria-label="Diseño de maquillaje de ojos">
    <defs>
      <linearGradient id="skin" x2="0.25" y2="1"><stop stop-color="#f2b89e"/><stop offset="1" stop-color="#ffe4cd"/></linearGradient>
      <linearGradient id="shade"><stop stop-color="${light}"/><stop offset=".8" stop-color="${dark}"/></linearGradient>
      <radialGradient id="iris"><stop stop-color="#2a1218"/><stop offset=".68" stop-color="#ae6b37"/><stop offset="1" stop-color="#32191b"/></radialGradient>
      <filter id="blend" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
      <clipPath id="eye"><path d="M68 119 Q153 49 251 104 Q163 164 68 119"/></clipPath>
    </defs>
    <rect width="360" height="200" fill="url(#skin)"/>
    <path d="M49 62 Q146 4 220 23 Q256 33 303 53 Q250 39 212 36 Q160 31 55 72Z" fill="#512929"/>
    <path d="M53 117 Q120 24 226 58 L305 58 Q222 175 109 134Z" fill="url(#shade)" filter="url(#blend)"/>
    <path d="M65 119 Q143 36 239 78 L291 65 L248 105 Q154 68 65 119" fill="url(#shade)"/>
    <g clip-path="url(#eye)">
      <rect width="360" height="200" fill="#fffaf4"/>
      <circle cx="154" cy="102" r="37" fill="url(#iris)"/>
      <circle cx="154" cy="102" r="20" fill="#1c0e17"/>
      <circle cx="142" cy="93" r="8" fill="white"/>
      <circle cx="170" cy="114" r="4" fill="white"/>
    </g>
    <path d="M68 119 Q153 43 248 95 Q270 92 290 73 Q271 103 238 112 Q151 52 68 119" fill="#21101a"/>
    <path d="M72 120 Q163 164 251 104" fill="none" stroke="#713835" stroke-width="2"/>
    <g fill="#21101a">
      ${Array.from({length: 15}, (_,i) => {
        const x = 122 + i*9;
        const y = 84 + (x-156)**2*.002;
        return `<path d="M${x} ${y} q${i+4} -3 ${i+6} ${-12-i} q0 20 -${i+8} ${15+i}"/>`;
      }).join('')}
    </g>
    <g stroke="${accent}" fill="${accent}" stroke-linecap="round">${decoration}</g>
    ${colors.map((color,i) => `<circle cx="${148+i*32}" cy="173" r="12" fill="${color}" stroke="#fff8ed" stroke-width="2"/>`).join('')}
  </svg>`;
}
