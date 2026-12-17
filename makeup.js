function makeup([title, , tone, kind]) {
  const gold = 'url(#gold)', ink = 'url(#ink)', paint = 'url(#paint)';
  const rect = (x,y,w,h,c,r=4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const oval = (x,y,w,h,c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
  const path = (d,c) => `<path d="${d}" fill="${c}"/>`;
  const group = (svg,x=0,y=0,a=0,s=1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${svg}</g>`;
  const star = path('M0 -13 Q1 -1 9 0 Q1 1 0 13 Q-1 1 -9 0 Q-1 -1 0 -13','white');
  const logo = '<text text-anchor="middle" y="51" fill="#fff3cd" font-size="14" font-style="italic">Mimi</text>';
  const lip = path('M-17 0 V-70 Q-17 -90 0 -77 L17 -59 V0Z',paint)
    + oval(0,-68,20,7,'#ffffff40').replace('<ellipse','<ellipse transform="rotate(39 0 -68)"')
    + rect(-21,-26,42,44,gold)+rect(-25,9,50,72,ink)+rect(-25,14,50,6,gold)+logo;
  const brush = rect(-9,-5,18,98,paint,9)+rect(-14,-32,28,47,gold)
    +path('M-13 -29 C-22 -49 -52 -84 0 -88 C52 -84 22 -49 13 -29Z','url(#hair)');
  const palette = rect(-89,-58,178,120,ink,12)+rect(-85,-55,170,112,gold,10)
    +rect(-82,-52,164,106,'#4d2033',8)
    +[tone,'#f6c798','#bd6c78','#ffe2cc','#814252','#502b37'].map((c,i)=>{
      const x=i%3*53-53,y=i<3?-24:25;
      return oval(x,y,22,22,gold)+oval(x,y,20,20,c)+group(star,x-6,y-7,0,.45);
    }).join('');
  const compact = oval(0,-25,67,61,ink)+oval(0,-25,63,58,gold)+oval(0,-25,58,53,'#fbe0df')
    +path('M-53 -9 L9 -76 L28 -70 L-43 5Z M-37 7 L34 -66 L39 -62 L-31 11Z','white')
    +oval(0,36,83,49,ink)+oval(0,29,83,48,gold)+oval(0,29,74,41,'#632b40')
    +oval(0,29,70,38,paint)+rect(-14,74,28,9,gold);
  const wand = rect(-18,-82,36,62,gold)+rect(-4,-20,8,69,'#412034');
  const tube = rect(-16,-36,32,13,gold)+rect(-24,-25,48,105,paint,9)+logo;
  const mascara = group(tube,-29,0,-9)+group(wand+rect(-3,36,6,43,tone)
    +Array.from({length:10},(_,i)=>rect(-10,35+i*4,20,3,tone)).join(''),38,0,12);
  const sponge = path('M0 -72 C-132 103 132 103 0 -72',paint);
  const bottle = rect(-36,-27,72,107,paint,12)+rect(-25,-41,50,16,gold)+logo;
  const designs = {
    lip: group(lip,-23,0,12)+group(rect(-25,-46,50,92,ink)+rect(-25,36,50,7,gold),49,35,-12),
    palette: group(palette,0,0,-10),
    brush: group(brush,0,0,34),
    pair: group(brush,-30,0,-18,.88)+group(brush,32,0,19,.78),
    blush: compact+path('M0 49 Q-53 19 -25 13 Q-10 8 0 21 Q10 8 25 13 Q53 19 0 49','#ffffff54'),
    light: compact+group(star,0,30,0,2)+group(star,30,19),
    bronzer: compact+oval(0,29,55,28,'#79372d55'),
    powder: compact+group(oval(0,0,48,32,'#fff5e6')+rect(-46,-8,92,16,'#eba2ac'),56,47,-24),
    gloss: group(tube,-32,0,-12)+group(wand+rect(-8,42,16,32,paint,8),35,0,17),
    mascara,
    pencil: group(rect(-9,-69,18,154,paint)+path('M-9 -66 L0 -101 L9 -66Z','#ebaf83')
      +path('M-4 -87 L0 -101 L4 -87Z',tone)+rect(-9,63,18,9,gold),0,0,51)
      +group(rect(-11,-26,22,52,ink),60,30,51),
    sponge: group(sponge,-30,0,-16)+group(sponge,42,26,22,.74),
    tint: bottle+rect(-21,-84,42,49,ink)+group(star,0,8),
    base: bottle+rect(-19,-67,38,28,ink)+rect(-16,-79,53,13,gold),
    mist: bottle+rect(-18,-78,36,40,ink)+oval(0,-65,5,5,gold)
      +[0,1,2,3,4].map(i=>oval(35+i*13,-64+Math.sin(i*2)*i*6,3,3,tone)).join(''),
    balm: rect(-58,8,116,59,gold,12)+oval(0,9,58,24,gold)+oval(0,7,51,20,paint)
      +group(rect(-59,-14,118,28,ink)+oval(0,-12,59,16,paint),0,-44,-17)+logo,
    set: group(palette,0,-12,-6,.85)+group(lip,-84,18,-13,.83)+group(brush,88,6,24,.94)
  };
  function gradient(id,colors,vertical=false) {
    return `<linearGradient id="${id}" ${vertical?'x2="0" y2="1"':''}>${colors.map((c,i)=>
      `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  return `<svg viewBox="-180 -105 360 210" role="img" aria-label="${title.replaceAll('<','&lt;')}">
    <defs>
      ${gradient('gold',['#ac633c','#fff2bc','#e6a366','#fff1b8','#ae5e34'])}
      ${gradient('ink',['#2c1223','#70354a','#321426','#170e17'])}
      ${gradient('paint',[tone,'color-mix(in srgb, '+tone+' 60%, white)',tone,tone,'color-mix(in srgb, '+tone+' 72%, black)'])}
      ${gradient('hair',['#ffe7cd','#cc896f','#482132'],true)}
      ${gradient('bg',['#fff3e6','#f2c4c9'],true)}
    </defs>
    ${rect(-180,-105,360,210,'url(#bg)')}
    ${oval(0,0,97,97,'#fff8ee66')+oval(0,86,100,8,'#76314422')}
    ${group(star,-123,-46)+group(star,128,33)+group(star,105,-56,0,.55)+group(star,-109,52,0,.6)}
    ${designs[kind]}
  </svg>`;
}
