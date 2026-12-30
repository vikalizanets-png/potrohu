// Польові квіти, намальовані «мазками». Flower.head(вид) малює квітку навколо (0,0) радіусом близько 20.
const Flower=(()=>{
 const ring=(n,d,fill,more='',off=0)=>Array.from({length:n},(_,i)=>`<path d="${d}" transform="rotate(${off+i*360/n})" fill="${fill}"${more}/>`).join('');
 const dots=(n,r,s,fill)=>Array.from({length:n},(_,i)=>`<circle cx="${(r*Math.cos(i*6.283/n)).toFixed(1)}" cy="${(r*Math.sin(i*6.283/n)).toFixed(1)}" r="${s}" fill="${fill}"/>`).join('');
 const K={
 mak:{n:'мак',c:'#f6b9a4',h:ring(4,'M0 0C-15-3-20-14-11-20C-5-23 5-23 11-20C20-14 15-3 0 0Z','#f4766a')+ring(4,'M-1-4C-8-8-10-14-6-18C-4-13-2-9-1-4ZM2-5C5-9 7-13 9-17C11-12 7-7 2-5Z','#ffab9c')+ring(4,'M0-2C-4-5-3-9 0-11C3-9 4-5 0-2Z','#a43d56')+'<circle r="4" fill="#5a2b48"/>'+dots(9,6.6,.95,'#5a2b48')+'<circle r="1.5" fill="#b9c46a"/>'},
 vol:{n:'волошка',c:'#f7d06b',h:ring(9,'M0-3C-2-9-6-14-7-20L-3.500-17L0-21.500L3.500-17L7-20C6-14 2-9 0-3Z','#6a8df0')+ring(9,'M0-5C-1.500-10-2-13-1-17C1.500-13 1.500-9 0-5Z','#aac3ff')+ring(8,'M0 0C-2-4-1.500-7 0-9C1.500-7 2-4 0 0Z','#7d56c4',"",20)+dots(6,3,.9,'#f3d8ff')},
 rom:{n:'ромашка',c:'#9ecbe6',h:ring(13,'M0-4C-4.500-9-4.200-18 0-21C4.200-18 4.500-9 0-4Z','#ffffff',' stroke="#c3d2ea" stroke-width=".7"')+'<circle r="6.600" fill="#f9ca58"/>'+dots(8,4,.9,'#dc9a35')+dots(4,1.7,.8,'#dc9a35')},
 lon:{n:'льон',c:'#f4c3c9',h:ring(5,'M0 0C-12-5-14-16-6-20C-3-21 3-21 6-20C14-16 12-5 0 0Z','#a5c6fa',' stroke="#7ea6e8" stroke-width=".7"')+ring(5,'M0-3L-4-16M0-3L0-18M0-3L4-16','none',' stroke="#7295d8" stroke-width=".9" stroke-linecap="round"')+'<circle r="3.400" fill="#f7e06a"/>'+dots(5,4.8,1,'#2f4f96')},
 mal:{n:'мальва',c:'#bfd58b',h:ring(5,'M0 0C-13-3-17-14-10-20C-6-22-3-20 0-17C3-20 6-22 10-20C17-14 13-3 0 0Z','#f293bb')+ring(5,'M0-3C-6-8-7-13-5-17C-2-13-1-8 0-3ZM1-3C3-8 5-12 7-16C8-11 5-6 1-3Z','#ffc9dd')+ring(5,'M0 0C-3-4-2-7 0-9C2-7 3-4 0 0Z','#b0558a')+'<circle r="3" fill="#ffe28a"/>'},
 dzv:{n:'дзвоник',c:'#fbe08c',h:'<g transform="translate(0 -3)"><path d="M0-15C-9-14-11-4-12 6C-14 9-17 11-18 14C-12 14-10 13-8 17C-5 14-3 14 0 19C3 14 5 14 8 17C10 13 12 14 18 14C17 11 14 9 12 6C11-4 9-14 0-15Z" fill="#9a86ec"/><path d="M-3-12C-8-6-8 4-9 11C-5 6-3-3-3-12ZM3-12C2-4 4 6 8 11C9 2 8-7 3-12Z" fill="#c9bcfb"/><path d="M0-19C-4-17-6-13-8-12C-3-13 3-13 8-12C6-13 4-17 0-19Z" fill="var(--leaf)"/></g>'},
 son:{n:'соняшник',c:'#a8c3ee',h:ring(14,'M0-6C-5-11-3.500-18 0-22C3.500-18 5-11 0-6Z','#fcc552')+ring(14,'M0-7C-2.500-11-1.500-15 0-18C1.500-15 2.500-11 0-7Z','#ffe291','',12.8)+'<circle r="8.600" fill="#9a6240"/>'+dots(11,6.2,1,'#c58a5c')+dots(6,3,1,'#c58a5c')}};
 const ids=Object.keys(K);
 const leaf=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-7-5-8-15 0-25C8-15 7-5 0 0Z" fill="var(--leaf)"/><path d="M-1-3C-3-9-2-15 0-20C0-14 1-8-1-3Z" fill="var(--leaf2)"/></g>`;
 return{K,ids,head:k=>K[k].h,leaf,
  icon:(k,s=34)=>`<svg viewBox="-23 -23 46 46" width="${s}" height="${s}" aria-hidden="true" class="fl">${K[k].h}</svg>`,
  // ціла рослина: корінь у (0,0), g — наскільки розквітла (0–1)
  plant:(k,h,lean=0,size=1,g=1)=>{const H=h*(.45+.55*g),s=size*(.22+.78*g);return`<path d="M0 6Q${-lean} ${-H*.5} ${lean} ${-H}" stroke="var(--stem)" stroke-width="${3*Math.sqrt(size)}" fill="none" stroke-linecap="round"/>${leaf(-lean*.3,-H*.22,-58,.95*size*(.5+.5*g))}${leaf(-lean*.35,-H*.36,55,.85*size*(.4+.6*g))}${h/size>70?leaf(-lean*.1,-H*.58,-50,.6*size*g):''}<g class="fl" transform="translate(${lean} ${-H}) rotate(${k==='dzv'?lean*.8:lean*1.500}) scale(${s})">${K[k].h}</g>`}};
})();
