'use strict';
/* 台灣道 — 角色造型
   全部原創程序化繪製、台灣在地題材。每個人有自己的穿著：上衣、外套背心、褲裙、鞋子分件畫，
   肩、肘、膝與腳的位置依照動作調整，道具握在手上；靠服裝輪廓、帽子與道具一眼辨識身分。 */

let FIG_UID = 0;
const figGrad = (id,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${tint(c,.22)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,.2)}"/></linearGradient>`;
function figFabric(kind, robe){
  const lt=tint(robe,.55), dk=shade(robe,.22); let s='';
  if(kind==='floral'){ for(let y=27;y<56;y+=7.6) for(let x=28+((y/7.6)%2)*3.6;x<53;x+=7.6)
    s+=`<g opacity=".5"><circle cx="${x}" cy="${y}" r=".9" fill="${lt}"/><circle cx="${x}" cy="${y}" r=".42" fill="${dk}"/><ellipse cx="${x+1.7}" cy="${y+1.5}" rx=".9" ry=".42" fill="${lt}" transform="rotate(35 ${x+1.7} ${y+1.5})"/></g>`; }
  else if(kind==='plaid'){ for(let x=28;x<54;x+=6.2) s+=`<path d="M${x} 20V58" stroke="${lt}" stroke-width="1.5" opacity=".28"/>`;
    for(let y=26;y<57;y+=6.2) s+=`<path d="M24 ${y}H56" stroke="${dk}" stroke-width="1.1" opacity=".2"/>`; }
  else if(kind==='stripe'){ for(let x=28;x<54;x+=4.4) s+=`<path d="M${x} 20Q${x-1} 39 ${x-1.6} 58" stroke="${lt}" stroke-width=".85" fill="none" opacity=".38"/>`; }
  else if(kind==='diamond'){ for(let y=28;y<56;y+=7.8) for(let x=30+((y*10)%16<8?0:3.8);x<52;x+=7.8)
    s+=`<path d="M${x} ${y-2.1}L${x+1.9} ${y}L${x} ${y+2.1}L${x-1.9} ${y}Z" fill="none" stroke="${lt}" stroke-width=".75" opacity=".55"/><circle cx="${x}" cy="${y}" r=".45" fill="${lt}" opacity=".6"/>`; }
  else if(kind==='dots'){ for(let y=27;y<56;y+=6.6) for(let x=28+((y/6.6)%2)*3.2;x<53;x+=6.6)
    s+=`<circle cx="${x}" cy="${y}" r=".95" fill="${lt}" opacity=".45"/>`; }
  else if(kind==='wave'){ for(let y=28;y<57;y+=5.6) for(let x=25;x<55;x+=7.4)
    s+=`<path d="M${x} ${y}a3.7 3.7 0 0 1 7.4 0" fill="none" stroke="${lt}" stroke-width=".7" opacity=".4"/>`; }
  return s;
}
// 頭髮在肩膀的前後各有一層。髮際線和帽簷都留出眉眼的位置。
function figHairBack({style,hc:c}){
  if(!c) return '';
  const dark=shade(c,.25), light=tint(c,.21);
  switch(style){
    case 'long': return `<path d="M33.8 12Q33.6 3 40 3.4Q46.5 3 46.4 13Q46 23 50.7 27C45 31 35 31 30 28Q34.6 24 33.8 12" fill="${dark}"/>
      <path d="M35 12Q36 22 33 26M45 13Q44 23 48 26" fill="none" stroke="${light}" stroke-width=".6" opacity=".55"/>`;
    case 'bob': return `<path d="M32.9 13Q32.6 3.2 40 3.4Q47.4 3.2 47.1 13Q47 18 48 19Q45 21 40 19Q35 21 32 19Q33 18 32.9 13" fill="${dark}"/>`;
    case 'ponytail': return `<path d="M43 7C48 -1 53 4 52 10Q51 17 55 18Q47 21 47 12Q47 8 43 7" fill="${c}"/>
      <path d="M46 5Q50 3 50 9Q49 13 51 16" fill="none" stroke="${light}" stroke-width=".75"/><path d="M44 4.7l2.4 3" stroke="#c7443e" stroke-width="2"/>`;
    case 'bun': return `<ellipse cx="40" cy="4.2" rx="3.7" ry="3.1" fill="${dark}"/><path d="M37.4 4.2q1.4-3 4.3-1.7" stroke="${light}" fill="none" stroke-width=".8"/><path d="M36.6 5.4h7" stroke="#b85146" stroke-width="1.4"/>`;
    case 'curly': return `<path d="M34 17Q30 17 31.6 12Q29 8 33.4 6Q34 1 38 2.8Q42-.4 44.6 4Q50 4.5 48 9Q51 13 47 15Q47 19 43 19H34Z" fill="${dark}"/>`;
    default: return '';
  }
}
function figHair({style,hc:c}){
  if(!c || style==='none') return '';
  const cuts={
    messy:'M34.4 13L32.6 8L34.5 8.3L32.8 4.2L37 5.2L39 1.8L41 4.3L45.4 2.1L45.1 5.2L48 4.7Q47.5 9 45.5 13L44.3 8L41.7 9.2L41.8 7.4Q39.4 9.2 36.1 9.5Z',
    short:'M34.4 13Q30.8 4 39 3.8Q43.2 1.5 47 6L45.6 6Q47 7 45.6 13L43.8 8.8L42.8 7.1Q40 9.7 35.9 9Z',
    buzz:'M34.3 12Q32.9 3.8 40 3.8Q47.1 3.8 45.7 12L44 8Q40 7.3 36 8Z',
    quiff:'M34.4 13Q32 5 36 5.2Q35 4.2 35 2Q39 4 43 2Q47.5 2.3 46 7L45.6 13L44 7.4Q40 9 36 8Z',
    bald:'M34.6 14Q32.1 9 35.7 7L35.6 13ZM45.4 14Q47.9 9 44.3 7L44.4 13Z',
    bob:'M33.4 18C31.5 7 34 3.2 40 3.4C47.6 3 47.8 11 46.5 19L44.7 17L44.5 9.6L43 8L43 9.8L38.4 9.3L38 7.5L37.4 9.4L35.4 9.7L35 17Z',
    long:'M34.9 18Q31 9.4 35.1 5.3Q38 2 42 3.9Q48 5.4 45.5 16L44.3 11Q42 9 41 6.8Q40 10 35.6 10.5Z',
    ponytail:'M34.5 14Q31 5 38 3.5Q47 1 46 12L42 7Q40 9.7 35.9 9.3Z',
    bun:'M34.7 14Q31.5 3.8 40 4.1Q48.5 3.8 45.3 14L44 9.6Q40 7 36 9.6Z',
    curly:'M34.6 13Q30.2 9.4 34.6 7Q32.8 4 37.4 4Q40 1 42.9 4Q48 4 46.3 8Q49 10 45.5 13L44.6 9Q43 10 41 8.4Q39 10 37 8.9Q35.7 9 34.6 13'
  };
  const shine={
    messy:'M35 6l2.3 1 1.5-2.4M41.6 6.2l2-1.5', short:'M35.6 7.7Q40 7 42 4.7M37 5.4l-1.3 1',
    quiff:'M36 5Q39 6 43.7 3.7M39 6.8l4-1.5', bob:'M34.7 8Q36 4.4 40 4.6M35.7 8.4l1-1.8M44.6 7l.6 1.3',
    long:'M35 9Q35.9 5.4 39.8 5M36 9l2-2M43 6q2 1 2.3 4',
    ponytail:'M35 7Q37 4.4 42 4.6M36.4 8Q40 7.4 41 5.8',
    curly:'M34 7q.3-2 2.7-1M38 5q1.8-2 3.4 0', bun:'M35 8q1-2.8 4.6-2.6M36.4 8l1.2-1.3'
  };
  return `<path d="${cuts[style]}" fill="${c}"/>`+(shine[style]?`<path d="${shine[style]}" stroke="${tint(c,.29)}" stroke-width=".67" fill="none" opacity=".79"/>`:'');
}
function figHat(hat,c){
  const dk=shade(c,.23), lt=tint(c,.38);
  switch(hat){
    case 'cap': return `<path d="M33.8 10Q33.7 3.5 40 3.2Q46.3 3.5 46.2 10Z" fill="${c}"/><path d="M35 8Q36 4.3 39 4M41 4q2 1 2.2 5" stroke="${lt}" stroke-width=".64" fill="none"/><circle cx="40" cy="3.3" r=".8" fill="${dk}"/><path d="M33.6 9.1Q40 8.3 46.4 9.1L47.7 10.7Q46.4 11.7 42 10.8Q37.4 10 33.6 10.6Z" fill="${dk}"/><path d="M38 6l2 1L42 6" stroke="#fff3c9" stroke-width=".87" fill="none"/>`;
    case 'helmet': return `<path d="M34 10L36.7 17M46 10L43 17" stroke="#4a3840" stroke-width=".8"/><path d="M33 10Q33 3 40 2.6Q47 3 47 10L45 11Q40 9 35 11Z" fill="${c}"/><path d="M38 3Q35 6 36 10M42 3Q45 6 44 10" stroke="#324652" stroke-width="1.45" fill="none"/><path d="M40 3V8.3M34 9l1-3M46 9l-1-3" stroke="#fff2d8" stroke-width=".91"/>`;
    case 'straw': return `<path d="M27 10L40 2L53 10Q40 12 27 10Z" fill="#e9c785" stroke="#b78949" stroke-width=".48"/><path d="M31 9L40 2.6 49 9M36 9L40 2.6 44 9" fill="none" stroke="#bf8a47" stroke-width=".5"/><path d="M34 7.5Q40 9 46 7.5" fill="none" stroke="#c64533" stroke-width="1.15"/>`;
    case 'bucket': return `<path d="M33.8 9L34.8 4Q40 2.2 45.2 4L46.2 9Z" fill="${c}"/><path d="M34 6.9Q40 7.9 46 6.9V9H34Z" fill="${dk}"/><path d="M34 8.1Q40 9 46 8.1L49 11.4Q40 9.7 31 11.4Z" fill="${c}" stroke="${dk}" stroke-width=".45"/><path d="M37 4.9l-.5 1M38.5 5l-.3 1" stroke="${lt}" stroke-width=".67"/>`;
    case 'beret': return `<path d="M33.7 8Q29 5.8 34.3 3.4Q40 .9 45.2 3.4Q48 4.6 45 6.8Z" fill="${c}"/><path d="M34 8Q39 6.4 45 6.8" fill="none" stroke="${dk}" stroke-width="1.25"/><path d="M38 2.8l-.8-1.5" stroke="${dk}" stroke-width="1.2"/><path d="M33 5.9Q34 4 37 3.8" stroke="${lt}" stroke-width=".7" fill="none"/><circle cx="44.5" cy="5.2" r="1" fill="#f3ca67"/>`;
    case 'band': return `<path d="M34 8.4Q40 6.3 46 8.4L45.8 10.2Q40 8.3 34.2 10.2Z" fill="${c}"/><path d="M37.6 7.9l.9.9-.9.9-.9-.9zM42.4 7.9l.9.9-.9.9-.9-.9z" fill="#fbf6ea"/>`;
    case 'sunhat': return `<ellipse cx="40" cy="9.2" rx="11.6" ry="1.9" fill="${dk}"/><path d="M33.5 9.4Q33.6 3 40 3Q46.4 3 46.5 9.4Z" fill="${c}"/><path d="M34 7.6Q40 9 46 7.6" stroke="#c85856" stroke-width="1.6" fill="none"/><path d="M28.4 9Q40 10.5 51.6 9" stroke="${c}" stroke-width="1.4" fill="none"/>`;
    case 'hardhat': return `<path d="M33.4 9.4Q33.8 3 40 3Q46.2 3 46.6 9.4Z" fill="${c}"/><rect x="38.7" y="2.7" width="2.6" height="5.9" rx=".9" fill="${lt}"/><path d="M35.2 7.9l1.2-2.2" stroke="#fff2ce" stroke-width=".82"/><path d="M32.4 9.4Q40 9 47.6 9.4L47.5 10.55H32.5Z" fill="${c}" stroke="${dk}" stroke-width=".52"/>`;
    default: return '';
  }
}
const FIG_ACC = {
  camera:`<path d="M32 24H36L37 21.8H43L44 24H48Q49 24 49 25V33Q49 34 48 34H32Q31 34 31 33V25Q31 24 32 24Z" fill="#2d3039" stroke="#202437" stroke-width=".5"/>
      <path d="M32 25H48M32 32.8H47" stroke="#646578" stroke-width="1.2"/><path d="M32 23.2H35" stroke="#454756" stroke-width="1.3"/><path d="M38.4 23.4H41.6" stroke="#d1c8b2" stroke-width=".84"/>
      <circle cx="40" cy="29" r="5.3" fill="#292936" stroke="#1d2331" stroke-width=".54"/><circle cx="40" cy="29" r="4" fill="#416688" stroke="#adb6bd" stroke-width=".56"/><circle cx="40" cy="29" r="2.5" fill="#222f4a"/><path d="M37.4 28.6Q38 26.4 40 26" stroke="#cef5ff" stroke-width=".85" fill="none"/><circle cx="41.7" cy="30.2" r=".8" fill="#7393ae"/><circle cx="46.5" cy="26" r=".8" fill="#f0684e"/>`,
  phone:`<g transform="translate(52 37) rotate(-10)"><rect x="-3.65" y="-6.45" width="7.3" height="13.4" rx="1.45" fill="#2d2d3d"/><rect x="-2.95" y="-5.38" width="5.9" height="10.5" rx=".8" fill="#d0e4da"/><path d="M-2.7-4.8l5 5M-2.7.6l4.6 4" stroke="#fff8d7" stroke-width="1.4"/><path d="M0 2Q-3-1 0-2Q3-1 0 2" fill="#cc493a"/><circle cy="-.5" r=".56" fill="#fff"/><circle cy="6" r=".55" fill="#cac7b8"/></g>`,
  megaphone:`<g transform="translate(49 25) rotate(-18)"><path d="M-1 1v6h2V1" fill="#543c38"/><path d="M0-2.7L11-6.9V6.9L0 2.7Z" fill="#fff3d8" stroke="#d54a39" stroke-width=".82"/><ellipse cx="11" rx="1.6" ry="6.9" fill="#d54a39"/><rect x="-4" y="-2.7" width="5.6" height="5.4" rx="1" fill="#bb3e35"/><path d="M15-3l2-2M15.7 0h3M15 3l2 2" stroke="#df7448" stroke-width="1.3"/></g>`,
  cup:`<g transform="translate(52.3 37)"><path d="M-3.7-4H3.7L2.7 5H-2.7Z" fill="#fff5dc" stroke="#a57746" stroke-width=".54"/><path d="M-3.6-2H3.6L3 2.7H-3Z" fill="#955536"/><path d="M-4.3-4h8.6" stroke="#51332a" stroke-width="1.43"/><path d="M1-6q1.8-2 0-4M-1.4-6.6q1-2-.5-4.5" stroke="#b89071" stroke-width=".68" fill="none"/></g>`,
  book:`<g transform="rotate(-6 40 32)"><path d="M30 26Q35 25 40 27Q45 25 50 26V37Q45 36 40 38Q35 36 30 37Z" fill="#376382"/><path d="M31 25Q35 24 40 26Q45 24 49 25V35Q45 34 40 36Q35 34 31 35Z" fill="#ffefca" stroke="#ac8861" stroke-width=".4"/><path d="M40 26V36M33 27l5 .7M33 29l4 .6M34 31l4 .65M42 28l5-.7M42 30l4-.5M42 32l3-.4" stroke="#b5a07a" stroke-width=".58"/><path d="M43 35l.4 4 1-.85 1 .48-.4-3.9Z" fill="#c34039"/></g>`,
  incense:`<path d="M39.5 32L38.4 21M40.5 32L42.2 21M40 32V20" stroke="#a33f32" stroke-width=".68"/><path d="M38.4 21v-.4M40 20v-.4M42.2 21v-.4" stroke="#ef9c2e" stroke-width="1.28"/><path d="M44 20Q52 19 50 14T54 8" stroke="#a596b5" stroke-width=".62" fill="none"/>`,
  guitar:`<g transform="translate(35,36) rotate(-24)">
      <path d="M-3-7.5C1-6 2-7.3 5-6.5C11-5.4 11 5 5 6.5C1 7 1 6-3 7.5C-16 12-16-12-3-7.5" fill="#a75731" stroke="#713620" stroke-width=".84"/>
      <path d="M-3-7.6C1-6 3-7.5 6-6.2C10-4 10 4 6 5.4C2.5 6.5 1 5-3 6.6C-15 10-15-11-3-7.6" fill="#e5a14f" stroke="#f6ca75" stroke-width=".55"/>
      <circle cx="2" cy="-.5" r="3.25" fill="#532e28" stroke="#ffe49b" stroke-width=".75"/><path d="M5-2H20V1H5Z" fill="#6a3825"/><path d="M18.9-2.6L24-3V2L18.9 1.6Z" fill="#964a29"/>
      <path d="M-4-3v5" stroke="#7d4326" stroke-width="1.6"/><path d="M-4-1.1H21M-4 .25H21" stroke="#ffe3a4" stroke-width=".37"/><path d="M21-3v-.84M23-3v-.84M21 2v.8M23 2v.8" stroke="#604032" stroke-width="1.26"/></g>`,
  briefcase:`<g transform="translate(53,44)"><rect x="-6.4" y="-4" width="12.8" height="8.6" rx="1.4" fill="#8a5a33"/><path d="M-2.6 -4v-1.8h5.2V-4" stroke="#5a3a1a" stroke-width="1.1" fill="none"/><rect x="-1.1" y="-.6" width="2.2" height="1.7" fill="#e2b84a"/></g>`,
  map:`<path d="M30 29L37 27L43 29L50 27V40L43 42L37 40L30 42Z" fill="#fff1ca" stroke="#b69763" stroke-width=".6"/><path d="M37 27L43 29V42L37 40Z" fill="#e4d3ab"/><path d="M30.5 39L34 34L36.8 38.8L39 35.7L43 40.7L37 39.2L30.5 41Z" fill="#9ab48b"/><path d="M33 33Q34 29 39 33T46 31" fill="none" stroke="#d75641" stroke-width="1" stroke-dasharray="1.25 1.4"/><path d="M44 37l5-3v5l-5 1.2Z" fill="#7fbbc0"/><circle cx="46" cy="31" r="1.4" fill="#d75641"/>`,
  staff:`<path d="M53.5 16L50.5 56" stroke="#7a5a36" stroke-width="1.7" stroke-linecap="round"/><circle cx="53.7" cy="15" r="1.5" fill="#5a4030"/>`,
  fish:`<g transform="translate(40,38) rotate(-8)"><path d="M-11 0Q-5 -5.4 3.6 -3L10.4 -6.6L8.8 0L10.4 6.6L3.6 3Q-5 5.4 -11 0Z" fill="#8fb8d4"/><circle cx="-7.4" cy="-1" r=".9" fill="#2b2420"/><path d="M-3.6 -2.4q1.6 2.4 0 4.8" stroke="#6f9cbd" stroke-width=".7" fill="none"/></g>`,
  wheat:`<g transform="translate(52,40) rotate(12)"><path d="M-1.6 12V-6M0 12V-8.6M1.6 12V-6" stroke="#c9a43a" stroke-width=".9"/>${[[-1.6,-6],[0,-8.6],[1.6,-6],[0,-4.6]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1" ry="1.9" fill="#d9b04a"/>`).join('')}<rect x="-3" y="5" width="6" height="1.8" fill="#8a6a3a"/></g>`,
  bag:`<g transform="translate(52.5,42)"><path d="M-5.4 -4.6h10.8l-1 10.4h-8.8z" fill="#fbfaf6"/><path d="M-5.2 -1.6h10.4M-5 1.8h10" stroke="#d6403a" stroke-width="1.5"/><path d="M-3.4 -4.6q0 -4 2.4 -4M3.4 -4.6q0 -4 -2.4 -4" stroke="#ece6da" stroke-width="1.3" fill="none"/></g>`,
  envelope:`<g transform="translate(52,38) rotate(9)"><rect x="-4.4" y="-6.4" width="8.8" height="12.8" rx=".8" fill="#d6403a"/><circle cy=".4" r="2.3" fill="#f2c14e"/></g>`,
  lantern:`<g transform="translate(52.5,40)"><circle r="7.6" fill="#f2b33d" opacity=".22"/><path d="M-3.2 -5h6.4l1.3 2.4v5.2L3.2 5h-6.4l-1.3 -2.4V-2.6z" fill="#f2b33d"/><path d="M-4.5 -2.6h9M-4.5 2.6h9" stroke="#c8453a" stroke-width=".9"/><path d="M0 -5v-3.4" stroke="#7a4a26" stroke-width=".7"/></g>`,
  drink:`<g transform="translate(52.5,38)"><path d="M-3.4 -5.4h6.8l-1 10.8h-4.8z" fill="#fbfaf6" opacity=".75" stroke="#ddd5c6" stroke-width=".5"/><path d="M-3 -2.6h6l-.7 7.4h-4.6z" fill="#d6b48a"/><circle cx="-1.2" cy="3.6" r="1" fill="#2d2522"/><circle cx="1.2" cy="3.9" r="1" fill="#2d2522"/><rect x=".8" y="-11" width="1.7" height="9" rx=".8" fill="#e86f7e" transform="rotate(10 1.6 -6.5)"/></g>`,
  banner:`<path d="M54 6V56" stroke="#7a4a26" stroke-width="1.3"/><rect x="54.8" y="7" width="8.6" height="24" fill="#f4efe4" stroke="#c8453a" stroke-width=".7"/>${['鐵','口','直','斷'].map((c,i)=>`<text x="59.1" y="${12.6+i*5.4}" text-anchor="middle" font-size="4.3" font-weight="900" font-family="serif" fill="#3b2a1a">${c}</text>`).join('')}`,
  spoon:`<g transform="translate(52,36) rotate(16)"><path d="M0 12V-3" stroke="#d9b47a" stroke-width="1.1"/><ellipse cy="-5.6" rx="2.5" ry="3.2" fill="#c98a3a"/><ellipse cx="-.6" cy="-6.4" rx="1" ry="1.6" fill="#e8b06a"/></g>`,
  flag:`<path d="M53 8V56" stroke="#7a4a26" stroke-width="1.3"/><path d="M53.6 8.6L66 13.4L53.6 18.6Z" fill="#c8453a"/><path d="M53.6 8.6L66 13.4L53.6 18.6" fill="none" stroke="#f2c14e" stroke-width=".9"/>`,
  bird:`<g transform="translate(51 22)"><path d="M0 2V5M2 2V5" stroke="#8a5536" stroke-width=".68"/><path d="M1 0L10 4L9.4 5.5L1 3Z" fill="#533d35"/><path d="M-4-1C-3-5 0-4 2-2L6 1C1 6-4 4-4-1" fill="#937958"/><path d="M-.5 0Q0 4 4 2Q-2 7-4 0" fill="#f4e7c9"/><circle cx="-3" cy="-1" r="2.8" fill="#57606a"/><path d="M-5.5-1l-2 1h2.1Z" fill="#995d31"/><circle cx="-3.7" cy="-1.2" r="1.05" fill="#fffbdf"/><circle cx="-3.7" cy="-1.2" r=".64" fill="#1f2636"/><path d="M0-1l4 2" stroke="#5c4938" stroke-width=".8"/></g>`,
  photo:`<g transform="translate(52,38) rotate(7)"><rect x="-4.6" y="-6" width="9.2" height="12" rx=".8" fill="#fbfaf6" stroke="#d6cfbf" stroke-width=".6"/><circle cy="-2" r="2.2" fill="#e8c39c"/><path d="M-3.4 4.6Q0 .6 3.4 4.6Z" fill="#7a8a9a"/></g>`,
  card:`<g transform="translate(52,38) rotate(8)"><rect x="-4.6" y="-6.4" width="9.2" height="12.8" rx=".8" fill="#fbf6ea" stroke="#c9a43a" stroke-width=".7"/><path d="M0 -3.6l2.2 3h-1.4l1.8 2.6H-2.6l1.8 -2.6h-1.4z" fill="#c9a43a"/></g>`,
  bottle:`<g transform="translate(52.5,38)"><rect x="-3" y="-6" width="6" height="11.6" rx="1.4" fill="#f2a65a"/><rect x="-1.6" y="-8.4" width="3.2" height="2.8" rx=".8" fill="#d65a4e"/><rect x="-3" y="-1.6" width="6" height="3.6" fill="#fbfaf6"/></g>`,
  clipboard:`<g transform="translate(52,38) rotate(5)"><rect x="-4.8" y="-6.6" width="9.6" height="13.2" rx="1" fill="#c9a876"/><rect x="-3.9" y="-5.2" width="7.8" height="10.8" fill="#fbfaf6"/><rect x="-1.8" y="-7.6" width="3.6" height="2.2" rx=".8" fill="#8a8a8a"/><path d="M-2.6 -2.4l1.2 1.2l2.2 -2.4M-2.6 1.2l1.2 1.2l2.2 -2.4" stroke="#5aa04a" stroke-width=".8" fill="none"/><path d="M1.8 -2.2h1.6M1.8 1.4h1.6" stroke="#c9bfa9" stroke-width=".7"/></g>`,
  selfie:`<path d="M51 40L63 15" stroke="#3b3b3b" stroke-width="1.3" stroke-linecap="round"/><rect x="59.4" y="6.4" width="7" height="10" rx="1.4" fill="#f3c6d2" stroke="#3b3b3b" stroke-width=".7" transform="rotate(14 62.9 11.4)"/>`,
  bowl:`<g transform="translate(40,38)"><path d="M-6.4 -2.6h12.8q-.8 6 -6.4 6q-5.6 0 -6.4 -6z" fill="#4a3a2e"/><ellipse cy="-2.6" rx="6.4" ry="1.7" fill="#6b5540"/><circle cx="2.4" cy="-3.4" r="1.1" fill="#e2b84a"/></g>`,
  binoculars:`<path d="M34 25L36 20M46 25L44 20" stroke="#443929" stroke-width="1.1"/><path d="M34 26h12v4H34Z" fill="#282831"/><path d="M32 30l1.5-8h4L39 30ZM41 30l1.5-8h4L48 30Z" fill="#424047" stroke="#2b2834" stroke-width=".6"/><path d="M33 23h5M42 23h5" stroke="#a59e76" stroke-width="1.3"/><g fill="#557e96" stroke="#252833" stroke-width="1.5"><circle cx="35.5" cy="30" r="3.5"/><circle cx="44.5" cy="30" r="3.5"/></g><path d="M34 29.7l1.3-1.2M43 29.7l1.3-1.2" stroke="#c7f2f4" stroke-width=".8"/>`,
  tablet:`<g transform="translate(52,38) rotate(-7)"><rect x="-4.8" y="-6.6" width="9.6" height="13.2" rx="1.2" fill="#2b2b33"/><rect x="-3.9" y="-5.6" width="7.8" height="11.2" rx=".7" fill="#eaf4f6"/><path d="M-3 .6h1.8l1 -2.6l1.4 4.6l1 -2h1.8" stroke="#d65a4e" stroke-width=".85" fill="none"/></g>`,
  hourglass:`<path d="M49 32Q49 36 52 38.8Q49 41 49 45H56Q56 41 53 38.8Q56 36 56 32Z" fill="#fdf5dc" stroke="#bb8146" stroke-width=".64"/><path d="M50.3 34.5H54.7L52.5 38.8ZM50 44L52.5 41L55 44Z" fill="#e1a343"/><path d="M48.8 32V45M56.2 32V45" stroke="#ad7036" stroke-width=".75"/><path d="M48 32H57M48 45H57" stroke="#e0a53e" stroke-width="1.68"/>`,
  steering:`<g transform="translate(38.5 36) rotate(5)" fill="none" stroke="#414351"><circle r="8" stroke-width="2"/><path d="M-7-2L0 0L7-2M0 0V7" stroke-width="2"/><circle r="2.6" fill="#575e64"/><circle r="1.4" fill="#ffc553" stroke="none"/></g>`,
};
/* 配件第二層細節：構造線、反光、材質紋理（疊在 FIG_ACC 基礎形上） */
const FIG_ACC_DETAIL = {
  briefcase:`<path d="M47.2 42.4h11.6M47.2 45.6h11.6" stroke="#6e4423" stroke-width=".55" stroke-dasharray="1.3 .8"/><rect x="48.4" y="40.8" width="1.6" height="1.6" fill="#e2b84a"/><rect x="56" y="40.8" width="1.6" height="1.6" fill="#e2b84a"/>`,
  staff:`<path d="M52.6 24l1.4 .8M52 33l1.4 .8M51.4 42l1.4 .8" stroke="#5a4030" stroke-width=".6"/><path d="M53.2 19.4q2.4 1 2 3.4" stroke="#c8453a" stroke-width=".8" fill="none"/>`,
  fish:`<path d="M33.4 35.6q1.8 2.4 0 4.8M37 34.8q1.8 3.2 0 6.4M40.6 35.2q1.6 2.8 0 5.6" stroke="#6f9cbd" stroke-width=".55" fill="none"/><path d="M38.6 33.6q2.4 -2.6 5.2 -1.6q-1.4 2.2 -5.2 1.6z" fill="#6f9cbd"/><ellipse cx="36" cy="36.2" rx="4.6" ry="1.2" fill="#fff" opacity=".35"/>`,
  wheat:`<path d="M50.2 30.6q-1.8 4 -1 8M53.8 30.6q1.8 4 1 8" stroke="#c9a43a" stroke-width=".55" fill="none"/>`,
  bag:`<path d="M48.4 38.6v8.4M52.5 38.6v8.4M56.6 38.6v8.4" stroke="#e3d9c9" stroke-width=".5"/><path d="M47.6 44.6h9.8" stroke="#3d6a8a" stroke-width="1.1"/>`,
  envelope:`<path d="M48.8 33.4h6.4M48.8 42.6h6.4" stroke="#f2c14e" stroke-width=".6" opacity=".85"/><path d="M52 35.8l.8 1.6l1.8 .3l-1.3 1.2l.3 1.8l-1.6 -.9l-1.6 .9l.3 -1.8l-1.3 -1.2l1.8 -.3z" fill="#f2c14e"/>`,
  lantern:`<path d="M49.4 35.4q-1.2 4.6 0 9.2M55.6 35.4q1.2 4.6 0 9.2M52.5 34.6v10.8" stroke="#d98a2e" stroke-width=".55" fill="none"/><path d="M52.5 45.6v3.4M50.9 45.6v2.8M54.1 45.6v2.8" stroke="#c8453a" stroke-width=".7"/>`,
  drink:`<circle cx="50.6" cy="41.8" r=".85" fill="#2d2522"/><circle cx="54.4" cy="42" r=".85" fill="#2d2522"/><rect x="49.6" y="35.8" width="2.2" height="2.2" rx=".5" fill="#fff" opacity=".55" transform="rotate(18 50.7 36.9)"/><path d="M49.4 33.8h6.2" stroke="#e86f7e" stroke-width=".8"/>`,
  banner:`<path d="M57 31.4v3M59.4 31.4v3.6M61.8 31.4v3" stroke="#c8453a" stroke-width=".7"/>`,
  spoon:`<ellipse cx="51.2" cy="29.6" rx="1" ry="1.7" fill="#f6dcae" opacity=".8"/>`,
  flag:`<path d="M53.6 11.4Q59.4 10.4 64.6 13.2Q59 15.8 53.6 15.6Z" fill="#a8322a" opacity=".55"/><circle cx="57.4" cy="13.4" r="1.7" fill="#f2c14e"/>`,
  photo:`<path d="M49.2 41.4h5.6" stroke="#d6cfbf" stroke-width=".55"/>`,
  card:`<path d="M48.8 33.4h6.4" stroke="#e8d6a8" stroke-width=".6"/>`,
  bottle:`<path d="M50.4 34.6q2.1 -1 4.2 0" stroke="#fff" stroke-width=".8" fill="none" opacity=".7"/><path d="M50.8 38.4h3.4" stroke="#d65a4e" stroke-width=".6"/>`,
  clipboard:`<path d="M49.4 35.8h5.2" stroke="#c9bfa9" stroke-width=".6"/>`,
  selfie:`<circle cx="62.9" cy="9.6" r="1" fill="#3b3b3b"/><path d="M60.8 13.4h4.2" stroke="#fff" stroke-width=".6" opacity=".8"/>`,
  bowl:`<path d="M34.6 38.4q5.4 2 10.8 0" stroke="#c9a876" stroke-width=".65" fill="none"/><circle cx="37" cy="36.8" r=".8" fill="#f2c14e"/>`,
  tablet:`<path d="M49.4 34.6h5.2M49.4 42.6h3.4" stroke="#b9d2da" stroke-width=".6"/>`,

};
/* 身形與姿勢。肩、腰、腳用同一個 80 × 60 畫布，頭和四肢各有自己的旋轉中心。 */
const BUILD = { m:{ws:8.1,ww:6.5,hw:7.1}, f:{ws:7.2,ww:5.3,hw:6.6}, big:{ws:9.4,ww:8.8,hw:8.6}, slim:{ws:7.1,ww:5.1,hw:5.9} };
const SHO_Y=23.4, WAIST_Y=34.6, ARM_A=9.7, ARM_B=9.5;
const r1 = v => Math.round(v*100)/100;
function ik(S, H, a=ARM_A, b=ARM_B){
  const dx=H[0]-S[0], dy=H[1]-S[1], d=Math.hypot(dx,dy)||.01, ux=dx/d, uy=dy/d;
  if(d>=a+b-.05){ const k=a/(a+b); return {E:[S[0]+dx*k, S[1]+dy*k], H:[S[0]+ux*(a+b), S[1]+uy*(a+b)]}; }
  // 手移到胸前時，前臂會朝觀者伸出，在畫面上的長度較短。
  const scale=Math.min(1, .66+d*.021); a*=scale; b*=scale;
  const ang=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))));
  const el=s=>[S[0]+a*(ux*Math.cos(s*ang)-uy*Math.sin(s*ang)), S[1]+a*(ux*Math.sin(s*ang)+uy*Math.cos(s*ang))];
  const e1=el(1), e2=el(-1);
  return {E: Math.abs(e1[0]-40)>Math.abs(e2[0]-40) ? e1 : e2, H};       // 手肘往外彎
}
function torsoPath(b, hemY, hemW, flare=0){
  const {ws,ww}=b;
  return `M38.2 20.3L${r1(40-ws+1.7)} 20.8Q${r1(40-ws)} 21.1 ${r1(40-ws)} 23.1Q${r1(40-ws+.3)} 29 ${r1(40-ww)} ${WAIST_Y}`
   + `Q${r1(40-ww-.3-flare)} ${r1((WAIST_Y+hemY)/2+flare*1.4)} ${r1(40-hemW)} ${hemY}Q40 ${r1(hemY+.9)} ${r1(40+hemW)} ${hemY}`
   + `Q${r1(40+ww+.3+flare)} ${r1((WAIST_Y+hemY)/2+flare*1.4)} ${r1(40+ww)} ${WAIST_Y}Q${r1(40+ws-.3)} 29 ${r1(40+ws)} 23.1Q${r1(40+ws)} 21.1 ${r1(40+ws-1.7)} 20.8L41.8 20.3Z`;
}
// 布面明暗：右側陰影、左側高光、兩三道衣褶
function figShade(b, hemY, folds=true){
  const {ws,ww}=b;
  let s=`<path d="M41.2 19Q${r1(40+ws*.62)} 29 ${r1(40+ww*.5)} 40Q${r1(40+ww*.6)} 50 ${r1(40+ww*.7)} 60H62V19Z" fill="#000" opacity=".11"/>`;
  s+=`<path d="M${r1(40-ws+1.3)} 23.4Q${r1(40-ws+1.7)} 29.4 ${r1(40-ww+1.1)} ${WAIST_Y+.4}" stroke="#fff" stroke-width="1.1" fill="none" opacity=".2" stroke-linecap="round"/>`;
  if(folds) s+=`<path d="M${r1(40-ww+1.6)} ${WAIST_Y+1.6}Q${r1(40-ww+1.2)} ${r1((WAIST_Y+hemY)/2)} ${r1(40-ww+.4)} ${r1(hemY-.6)}M${r1(40+ww-1.8)} ${WAIST_Y+2}Q${r1(40+ww-1.3)} ${r1((WAIST_Y+hemY)/2+1)} ${r1(40+ww-.8)} ${r1(hemY-.4)}" stroke="#000" stroke-width=".5" fill="none" opacity=".16"/>`;
  return s;
}
// 雙腳位置與膝蓋分開指定，鞋頭向外，腳跟銜接褲管。
function figLeg(side,hip,knee,ankle,width,mid,end,c,cuff){
  const x=(v,w)=>r1(v+side*w);
  const edge=shade(c,.28);
  const d=`M${x(hip,width)} 37Q${x(hip,width+.4)} 42 ${x(knee,mid)} 48Q${x(knee,mid+.23)} 49.4 ${x(ankle,end)} 56.7h${r1(-side*end*2)}L${x(knee,-mid)} 48.7L${x(hip,-width)} 38Z`;
  return `<path d="${d}" fill="${c}" stroke="${edge}" stroke-opacity=".5" stroke-width=".34"/>
    <path d="M${x(knee,-mid)} 48.7L${x(ankle,-end)} 56.7h${r1(side*end*.78)}L${knee} 49.8L${x(knee,mid*.72)} 47.3Z" fill="#392e38" opacity=".15"/>
    <path d="M${x(hip,width*.68)} 41L${x(knee,mid*.58)} 46.8l${r1(-side*mid*.78)} .64" fill="none" stroke="#fff7dd" stroke-width=".56" opacity=".31"/>
    ${cuff?`<path d="M${r1(ankle-end)} 55.52h${2*end}" stroke="${cuff}" stroke-width="1.35"/>`:''}`;
}
function shoeSVG(ax,dir,kind,c,sk){
  const boot=kind==='boot', sport=kind==='sneaker', light=kind==='bare'||kind==='slipper';
  const base=light?sk:c, edge=shade(base,.38);
  let s=boot?`<path d="M-2.45-5.8H2.45L2 0H-2Z" fill="${c}" stroke="${edge}" stroke-width=".36"/><path d="M-2.4-5.4H2.4" stroke="${edge}" stroke-width="1.1"/><path d="M1.2-4.3v2.8" stroke="#fffdf0" stroke-width=".55" opacity=".38"/>`:'';
  s+=`<path d="M-2 1.88L-1.86-1.08L1.66-1.16Q2.1-.05 3.8.06Q5.24.31 5.13 1.85Q2.75 2.66-2 1.88" fill="${base}" stroke="${edge}" stroke-width=".4"/>`;
  if(sport) s+=`<path d="M-1.7-.28L-.24.9L2-.35L3.35.14L2.08 1.8H-1.7Z" fill="#fff7e6"/><path d="M1-.74l.66.47M2-.55l.5.4" stroke="#fff" stroke-width=".5"/>`;
  if(kind==='slipper') s+=`<path d="M-.6 1.6Q.3-.75 2-.2L3 1" fill="none" stroke="#30629c" stroke-width="1.46"/>`;
  if(kind==='pot') s+=`<path d="M0 1.6h2.6l-.38 1.34H.25Z" fill="#f8dca0" stroke="#875368" stroke-width=".28"/>`;
  if(kind!=='bare') s+=`<path d="M-2 1.87Q2 2.27 5.08 1.83" stroke="${sport?'#b4ab9b':kind==='cloth'||light?'#fffaf0':edge}" fill="none" stroke-width=".78"/>`;
  return `<g transform="translate(${ax} 56.75) scale(${dir} 1)">${s}</g>`;
}
// 每一節用局部座標，袖管從肩到肘收窄，腕口跟著前臂轉。
function figSegment(a,b,top,end,c,trim,roll=false){
  const dx=b[0]-a[0], dy=b[1]-a[1], h=r1(Math.hypot(dx,dy));
  const rot=r1(Math.atan2(-dx,dy)*180/Math.PI), dark=shade(c,.26);
  const cuff=trim ? `<path d="M-${end} ${r1(h-1.55)}q${end} .44 ${2*end} 0v1.5q-${end} .72 -${2*end} 0Z" fill="${trim}"/>
    <path d="M-${end} ${r1(h-1.55)}q${end} .44 ${2*end} 0" stroke="${dark}" stroke-width=".36" opacity=".5" fill="none"/>`:'';
  return `<g transform="translate(${r1(a[0])} ${r1(a[1])}) rotate(${rot})">
    <path d="M-${top} 0C-${top} -${r1(top*1.3)} ${top} -${r1(top*1.3)} ${top} 0Q${r1(top+.32)} ${r1(h*.6)} ${end} ${h}Q0 ${r1(h+.74)} -${end} ${h}Z" fill="${c}" stroke="${dark}" stroke-opacity=".56" stroke-width=".32"/>
    <path d="M${top} 0L${end} ${h}h-${r1(end*.68)}Z" fill="#703b26" opacity=".13"/>
    ${roll?`<path d="M-${r1(top*.63)} .5l${top} 1.1M-${r1(top*.58)} 1.7l${r1(top*.63)} .86" stroke="${dark}" stroke-width=".43" opacity=".65"/>`:''}${cuff}</g>`;
}
function armSVG(S,E,H,sl,c,sk,trim){
  const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const bare=sl==='none', wide=sl==='wide', short=sl==='short', roll=sl==='rolled';
  if(bare||short||roll){
    let s=figSegment(S,E,1.96,1.56,sk)+figSegment(E,H,1.65,1.18,sk);
    if(!bare) s+=figSegment(S,mid(S,E,roll?1:.64),2.55,roll?2.35:2.64,c,trim||(roll?tint(c,.28):shade(c,.13)));
    return s;
  }
  const cuff=trim||shade(c,.17);
  return figSegment(S,E,wide?3:2.57,wide?2.94:2.2,c)+figSegment(E,mid(E,H,.91),wide?3:2.28,wide?4:1.89,c,cuff,true);
}
// 拇指與彎曲的指節疊在物件前面，兩手用相反的方向。
function figHand([x,y],c,side,gesture){
  const dark=shade(c,.32), grip=gesture==='grip';
  const palm=grip?'M-1.85-.6Q-1.5-2.2 0-1.8L1.7-2.36Q2.8-2 1.88-1L.96-.54Q2.63-.65 2.34.5L1.92 1.6Q1.44 2.34-.3 2Q-2.5 1.82-1.85-.6':
    gesture==='wave'?'M-1.4 1L-2-1.5Q-2-3-1-2L-.6-3Q0-4 1-2.8L1-.7Q3-2.1 2 .2L.6 1.8Z':
    'M-1.54-1L.94-1.4Q2.4-.9 1.95.6L1.66 1.7Q1 3-.8 2.2Q-2 1.8-1.54-1';
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${side} 1)"><path d="${palm}" fill="${c}" stroke="${dark}" stroke-width=".32"/><path d="${grip?'M.95-.54l-1 .18M2 .8L.4 1':'M.65-.7Q.2.34.82.9'}" stroke="${dark}" fill="none" stroke-width=".36"/></g>`;
}
// 上衣領口、門襟等細節
function topDetail(t, b, sk){
  const c=t.c, dk=shade(c,.22), lt=tint(c,.45);
  switch(t.k){
    case 'tee': case 'tank': return `<path d="M37.6 20.4Q40 23.4 42.4 20.4" fill="${sk}" stroke="${dk}" stroke-width=".7"/>`;
    case 'sweater': return `<path d="M37.4 20.4Q40 23.6 42.6 20.4" fill="${sk}" stroke="${shade(c,.15)}" stroke-width="1.2"/><path d="M${r1(40-b.ww-.6)} ${t.hem-1.1}Q40 ${t.hem}  ${r1(40+b.ww+.6)} ${t.hem-1.1}" stroke="${shade(c,.15)}" stroke-width="1.5" fill="none"/>`;
    case 'shirt': case 'polo': return `<path d="M40 21.6V${t.hem}" stroke="${dk}" stroke-width=".5" opacity=".6"/>${(t.k==='polo'?[24.4,27]:[24.4,28.6,32.8,37]).map(y=>`<circle cx="40.7" cy="${y}" r=".48" fill="${t.btn||dk}"/>`).join('')}<path d="M37.4 20.2L39.8 23.4L38.6 24.6L36.2 21.4ZM42.6 20.2L40.2 23.4L41.4 24.6L43.8 21.4Z" fill="${t.collar||tint(c,.3)}" stroke="${dk}" stroke-width=".35"/><path d="M38.2 20.4L40 23L41.8 20.4" fill="${sk}"/>`;
    case 'blouse': return `<path d="M37.4 20.4Q40 24 42.6 20.4" fill="${sk}"/><path d="M36.6 20.4Q38.4 24.4 40 23.2Q41.6 24.4 43.4 20.4" stroke="${t.collar||'#fbfaf6'}" stroke-width="1.3" fill="none" stroke-linejoin="round"/>`;
    case 'hoodie': return `<path d="M35.4 20.6Q40 25.4 44.6 20.6Q44 18.8 40 18.8Q36 18.8 35.4 20.6Z" fill="${shade(c,.12)}"/><path d="M38.8 22.6v4.4M41.2 22.6v4.4" stroke="${lt}" stroke-width=".55"/><path d="M35.6 ${t.hem-6}h8.8l-.8 4.4h-7.2z" fill="${shade(c,.08)}"/>`;
    case 'tang': return `<path d="M37.6 20.2Q40 21.4 42.4 20.2L42.6 22.2Q40 23.2 37.4 22.2Z" fill="${t.collar||dk}"/><path d="M40 22.6V${t.hem}" stroke="${dk}" stroke-width=".55"/>${[25.4,28.8,32.2,35.6].map(y=>`<path d="M38.2 ${y}h3.6" stroke="${t.btn||'#f2efe6'}" stroke-width=".85" stroke-linecap="round"/><circle cx="38.1" cy="${y}" r=".45" fill="${t.btn||'#f2efe6'}"/>`).join('')}`;
    case 'jersey': return `<path d="M37.6 20.4Q40 22.6 42.4 20.4" fill="${shade(c,.2)}"/><path d="M40 21.6V${t.hem}" stroke="${tint(c,.3)}" stroke-width=".6"/><path d="M${r1(40-b.ws+.6)} 28.6L${r1(40+b.ws-.6)} 26.2" stroke="${t.c2||'#f2c14e'}" stroke-width="2"/>`;
    case 'dress': return `<path d="M37.2 20.4Q40 24.4 42.8 20.4" fill="${sk}"/><path d="M36.8 20.6Q40 25 43.2 20.6" stroke="${t.collar||shade(c,.15)}" stroke-width=".8" fill="none"/>`;
    case 'track': return `<path d="M37.6 20.2Q40 21.2 42.4 20.2L42.6 22Q40 23 37.4 22Z" fill="${shade(c,.15)}"/><path d="M40 22V${t.hem}" stroke="${shade(c,.25)}" stroke-width=".7"/><rect x="39.6" y="23" width=".9" height="1.6" fill="#c9ced2"/>`;
    case 'robe': return t.collar==='mandarin'
      ? `<path d="M37.6 20.2Q40 21.4 42.4 20.2L42.6 22.4Q40 23.4 37.4 22.4Z" fill="${t.trim||dk}"/><path d="M40 22.8Q43.4 24.2 ${r1(40+b.ws-1)} 27.4" stroke="${t.trim||dk}" stroke-width="1.4" fill="none"/>`
      : `<path d="M37.2 20.2L41.6 29.4L42.8 28.6L39.4 20.2Z" fill="${t.inner||'#f6f3ea'}"/><path d="M42.8 20.2L38.6 30.6L37.4 29.8L40.6 20.2Z" fill="${t.inner||'#f6f3ea'}"/><path d="M42.8 20.4L38 31.4" stroke="${t.trim||dk}" stroke-width="1.1"/>`;
    default: return '';
  }
}
function figure(o){
  const uid=++FIG_UID, b=BUILD[o.build||'m'], sk=o.skin||SK.l;
  const t=Object.assign({k:'tee',c:'#e9e4d6',sl:'short'}, o.top||{});
  if(t.k==='tank') t.sl='none';
  const isRobe=t.k==='robe'||t.k==='dress';
  t.hem = t.hem || (isRobe?55.8:(t.k==='tank'||t.k==='jersey'?38.8:40.2));
  const bt=Object.assign({k:isRobe?'none':'pants', c:'#4a4f5a'}, o.bot||{});
  const shoe=Object.assign({k:'shoe', c:'#4a3a30'}, o.shoe||{});
  const L=o.layer||null;
  // 腳的位置（站姿）
  const [ankL,ankR]=o.feet||[35.9,44.1];
  // 手的位置
  const SL=[40-b.ws+1.4, SHO_Y], SR=[40+b.ws-1.4, SHO_Y];
  const HOLD=FIG_HOLD[o.acc], GRIP=FIG_GRIP[o.acc];
  let hL=[31.2,41.8], hR=[48.8,41.8];
  const pose=o.pose||(HOLD?'front':GRIP?'side':'down');
  if(pose==='front'&&HOLD){ hL=HOLD[0]; hR=HOLD[1]; }
  else if(pose==='side'&&GRIP){ hR=GRIP; }
  else if(pose==='raise'){ hL=[27.6,9.4]; hR=[52.4,9.4]; }
  else if(pose==='wave'){ hR=[52.8,9.8]; }
  else if(pose==='pray'){ hL=[39.2,30.2]; hR=[40.8,30.2]; }
  else if(pose==='point'){ hR=[57.4,20.6]; }
  else if(pose==='hips'){ hL=[34,35.4]; hR=[46,35.4]; }
  if(o.hands){ if(o.hands[0]) hL=o.hands[0]; if(o.hands[1]) hR=o.hands[1]; }
  if(GRIP && pose!=='side' && !(o.hands&&o.hands[1])) hR=GRIP;
  const aL=ik(SL,hL), aR=ik(SR,hR);
  if(o.elbows?.[0]) aL.E=o.elbows[0];
  if(o.elbows?.[1]) aR.E=o.elbows[1];
  let s=`<g stroke-linecap="round" stroke-linejoin="round"><ellipse cx="40" cy="58.6" rx="${b.hw+6}" ry="1.36" fill="#473333" opacity=".13"/>`;
  s+=o.under||'';
  const hip=b.hw*.5, wide=bt.k==='wide', shorts=bt.k==='shorts';
  const skirt=bt.k==='skirt'||bt.k==='longskirt';
  if(!isRobe||t.hem<54){
    const skinLeg=shorts||skirt||isRobe;
    const c=skinLeg?(bt.leg||sk):bt.c;
    const [width,mid,end]=skinLeg?[2,1.53,1.25]:wide?[3.85,3.46,3.2]:[hip+.08,2.56,2.14];
    for(const side of [-1,1]){
      const ankle=side===1?ankR:ankL, hx=40+side*hip;
      const knee=o.knees?.[side===1?1:0]??r1((ankle+hx)/2-side*.36);
      s+=figLeg(side,hx,knee,ankle,width,mid,end,side===1?shade(c,.1):c,bt.cuff);
    }
    if(!skinLeg) s+=`<path d="M${40-b.hw} 35h${2*b.hw}v4L40 42.8L${40-b.hw} 39Z" fill="${bt.c}"/>`;
    if(shorts){
      const l=ankL-3.1,r=ankR+3.1;
      s+=`<path d="M${40-b.hw} 35H${40+b.hw}L${r} 46.6L41.1 47.2L40 42.8L38.9 47.2L${l} 46.6Z" fill="${bt.c}"/>
        <path d="M40 42.8L${r-1.4} 40L${r} 46.6L41.1 47.2Z" fill="#28283a" opacity=".19"/>
        <path d="M${l+.38} 45.4L39.2 46M40.8 46L${r-.4} 45.4" stroke="${tint(bt.c,.37)}" stroke-width=".74"/>`;
    }
  }
  if(skirt){
    const yh=bt.len||(bt.k==='skirt'?47.6:54), sw=bt.k==='skirt'?9.8:10.8;
    s+=`<path d="M${40-b.ww-.4} 34.4H${40+b.ww+.4}Q47 41 ${40+sw} ${yh}Q40 ${yh+2.5} ${40-sw} ${yh}Q33 41 ${40-b.ww-.4} 34.4Z" fill="${bt.c}"/>
      <path d="M37 39L35 ${yh+.8}L33.3 ${yh+.5}ZM41 38L44 ${yh+.95}L41.7 ${yh+1}ZM44.4 38L${39+sw} ${yh}L46 ${yh+.6}Z" fill="#382839" opacity=".21"/>
      <path d="M${40-sw+.6} ${yh-1.15}Q40 ${yh+.9} ${40+sw-.6} ${yh-1.15}" fill="none" stroke="${tint(bt.c,.36)}" stroke-width=".5"/>`;
    if(bt.pat) s+=bt.pat;
  }
  // 鞋
  s+=shoeSVG(ankL,-1,shoe.k,shoe.c,sk)+shoeSVG(ankR,1,shoe.k,shoe.c,sk);
  // 腰部是上身支點。高髮髻、頭飾要在卡面頂緣內。
  const head=figHeadTransform(o);
  s+=`<g transform="rotate(${o.lean||0} 40 37)">${o.back||''}<g transform="${head}">${figHairBack(o)}</g>`;
  // 脖子
  s+=`<path d="M38.5 15.6H41.5L41.8 21.2Q40 22.2 38.2 21.2Z" fill="${shade(sk,.12)}"/>`;
  // 上衣
  const tp=t.k==='tank'?torsoPath({ws:b.ws-1.6,ww:b.ww},t.hem,b.hw+.2):torsoPath(b,t.hem,isRobe?(t.hemw||b.hw+5):(t.k==='jacket'?b.hw+.8:b.hw+.3),isRobe?1.6:0);
  const cid='fc'+uid;
  s+=`<defs><clipPath id="${cid}"><path d="${tp}"/></clipPath>${figGrad('fg'+uid,t.c)}</defs>`;
  if(t.k==='tank') s+=`<path d="M${r1(40-b.ws+.6)} 21.6Q40 19.8 ${r1(40+b.ws-.6)} 21.6L${r1(40+b.ws-1.2)} 26H${r1(40-b.ws+1.2)}Z" fill="${sk}"/>`;
  s+=`<path d="${tp}" fill="url(#fg${uid})"/><g clip-path="url(#${cid})">`;
  if(t.pat) s+=figFabric(t.pat,t.c);
  if(t.k==='robe'&&t.band) s+=`<path d="M20 ${r1(t.hem-2.6)}H60V60H20Z" fill="${t.band}"/>`;
  s+=figShade(b,t.hem,!['tank','jersey'].includes(t.k));
  s+=topDetail(t,b,sk);
  if(o.tdetail) s+=o.tdetail;
  s+=`</g>`;
  if(t.k==='tank') s+=`<path d="M37.4 20.6Q40 24.6 42.6 20.6" fill="${sk}"/><path d="M${r1(40-b.ws+1.7)} 21.4L37.4 20.6M${r1(40+b.ws-1.7)} 21.4L42.6 20.6" stroke="${t.c}" stroke-width="1.4"/>`;
  // 外層：背心 / 外套 / 圍裙 / 長罩衫
  if(L){
    const lc=L.c, ld=shade(lc,.14), hemL=L.hem||(L.k==='tunic'?50:L.k==='coat'?47:41);
    if(L.k==='vest'||L.k==='jacket'||L.k==='suit'||L.k==='tunic'||L.k==='coat'||L.k==='cardigan'){
      const g=L.k==='suit'||L.k==='jacket'||L.k==='coat'?1.6:1.2;
      const panel=(sd)=>{ const xo=40+sd*g, xs=40+sd*(b.ws-(L.k==='vest'||L.k==='tunic'?1.2:0)), xw=40+sd*(b.ww+.4), xh=40+sd*(b.hw+(L.k==='tunic'||L.k==='coat'?1.8:1));
        return `M${r1(40+sd*1.6)} 20.4L${r1(xs-sd*1.6)} 20.8Q${r1(xs)} 21.2 ${r1(xs)} 23.2Q${r1(xs-sd*.3)} 29 ${r1(xw)} ${WAIST_Y}Q${r1(xw+sd*.4)} ${r1((WAIST_Y+hemL)/2)} ${r1(xh)} ${hemL}L${r1(xo)} ${hemL}L${r1(xo)} ${L.v||27}Z`; };
      s+=`<path d="${panel(-1)}" fill="${lc}"/><path d="${panel(1)}" fill="${ld}"/>`;
      if(L.k==='suit'||L.k==='jacket'||L.k==='coat') s+=`<path d="M38.2 20.6L${r1(40-g)} ${L.v||27}L35.8 24.6L36.6 22.6ZM41.8 20.6L${r1(40+g)} ${L.v||27}L44.2 24.6L43.4 22.6Z" fill="${shade(lc,.24)}"/>`;
      if(L.k==='cardigan') s+=[29,33,37].map(y=>`<circle cx="${r1(40-g-.2)}" cy="${y}" r=".5" fill="${shade(lc,.35)}"/>`).join('');
      if(L.reflect) s+=`<path d="M${r1(40-b.ws+1.6)} 30.4H${r1(40-g)}M${r1(40+g)} 30.4H${r1(40+b.ws-1.6)}M${r1(40-b.ww-.2)} 36.6H${r1(40-g)}M${r1(40+g)} 36.6H${r1(40+b.ww+.2)}" stroke="${L.reflect}" stroke-width="1.5"/>`;
      if(L.pockets) s+=`<path d="M${r1(40-b.ww+.4)} 30.6h3.4v2.8h-3.4zM${r1(40+b.ww-3.8)} 30.6h3.4v2.8h-3.4zM${r1(40-b.ww+.2)} 36.4h3.6v3h-3.6zM${r1(40+b.ww-3.8)} 36.4h3.6v3h-3.6z" fill="${shade(lc,.1)}" stroke="${shade(lc,.3)}" stroke-width=".35"/>`;
      if(L.pat) s+=L.pat;
    } else if(L.k==='apron'){
      s+=`<path d="M37 ${L.bib||27}H43L43.4 ${WAIST_Y}L${r1(40+b.hw+1)} ${L.hem||52}Q40 ${r1((L.hem||52)+1)} ${r1(40-b.hw-1)} ${L.hem||52}L36.6 ${WAIST_Y}Z" fill="${lc}"/><path d="M37 ${L.bib||27}L35.4 20.8M43 ${L.bib||27}L44.6 20.8" stroke="${lc}" stroke-width=".9"/><path d="M${r1(40-b.ww-.2)} ${WAIST_Y+.4}H${r1(40+b.ww+.2)}" stroke="${shade(lc,.2)}" stroke-width=".9"/><path d="M41 ${WAIST_Y+.4}L${r1(40+b.hw+1)} ${L.hem||52}H44Z" fill="#000" opacity=".06"/>`;
      if(L.pocket) s+=`<rect x="37.4" y="${WAIST_Y+4}" width="5.2" height="3.4" rx=".6" fill="${shade(lc,.06)}" stroke="${shade(lc,.25)}" stroke-width=".35"/>`;
    }
  }
  if(o.sash) s+=`<path d="M${r1(40-b.ws+1.2)} 21.2L${r1(40+b.ww+1)} ${WAIST_Y+1.2}L${r1(40+b.ww)} ${WAIST_Y+3.6}L${r1(40-b.ws+.2)} 23.8Z" fill="${o.sash}"/><path d="M${r1(40-b.ws+1.2)} 21.2L${r1(40+b.ww+1)} ${WAIST_Y+1.2}" stroke="#fff" stroke-width=".4" opacity=".4"/>`;
  if(o.belt) s+=`<path d="M${r1(40-b.ww-.3)} ${WAIST_Y-.7}Q40 ${WAIST_Y+.2} ${r1(40+b.ww+.3)} ${WAIST_Y-.7}V${WAIST_Y+1.1}Q40 ${WAIST_Y+2} ${r1(40-b.ww-.3)} ${WAIST_Y+1.1}Z" fill="${o.belt}"/><rect x="39" y="${WAIST_Y-.6}" width="2" height="1.7" rx=".3" fill="none" stroke="${o.buckle||'#e2c98a'}" stroke-width=".5"/>`;
  s+=o.bx||'';
  // 先畫袖子與手臂，握道具的手指留到最後。
  const jacket=L&&['jacket','suit','coat','cardigan'].includes(L.k);
  const slc=jacket?L.c:t.c, slk=jacket?(L.sl||'long'):t.sl, palm=o.glove||sk;
  s+=armSVG(SL,aL.E,aL.H,slk,slc,sk,t.cuff||o.trim);
  s+=armSVG(SR,aR.E,aR.H,slk,shade(slc,.07),sk,t.cuff||o.trim);
  s+=`<g transform="${head}">${headSVG(o,sk)}</g>`;
  const hand=(a,side,grips)=>figHand(a.H,palm,side,grips?'grip':pose==='raise'||pose==='wave'?'wave':'rest');
  const leftGrip=HOLD||o.leftGrip, rightGrip=HOLD||GRIP||o.rightGrip;
  if(!leftGrip) s+=hand(aL,1,false);
  if(!rightGrip) s+=hand(aR,-1,false);
  if(o.acc&&FIG_ACC[o.acc]){
    const delta=GRIP?[aR.H[0]-GRIP[0],aR.H[1]-GRIP[1]]:[0,0];
    s+=`<g transform="translate(${r1(delta[0])} ${r1(delta[1])})">${FIG_ACC[o.acc]}${FIG_ACC_DETAIL[o.acc]||''}</g>`;
  }
  s+=o.front||'';
  if(leftGrip) s+=hand(aL,1,true);
  if(rightGrip) s+=hand(aR,-1,true);
  return s+'</g></g>';
}
function headSVG(o, sk){
  const c=o.browc||o.hc||'#4d3427', line=shade(sk,.31), ink='#382926';
  const round=o.build==='big'||o.round, jaw=round?3.8:o.build==='f'?2.85:3.15;
  const brow=o.focus?'M36 10.2l2.6.8M44 10.2l-2.6.8':o.eyes==='happy'?'M36 11q1.1-1.3 2.4-.6M44 11q-1.1-1.3-2.4-.6':'M36 10.9q1.1-.9 2.5-.6M44 10.9q-1.1-.9-2.5-.6';
  const eye=(x,closed)=>closed
    ? `<path d="M${x-1.2} 13.3q1.2-1.65 2.4 0" fill="none" stroke="${ink}" stroke-width=".78"/>`
    : `<g class="eye"><ellipse cx="${x}" cy="12.9" rx=".84" ry="${o.focus?1:1.19}" fill="${ink}"/><circle cx="${x-.19}" cy="12.46" r=".29" fill="#fffdf4"/></g>`;
  let s=`<path d="M35 12C32.5 10 32.5 15.6 35.6 15.3H44.4C47.5 15.6 47.5 10 45 12" fill="${sk}" stroke="${line}" stroke-width=".28"/>
    <path d="M34.1 12.9l.6 1.1M45.9 12.9l-.6 1.1" stroke="${line}" stroke-width=".45"/>
    <path d="M34.45 11Q34.6 4.4 40 4.4Q45.4 4.4 45.55 11Q46 16.4 ${40+jaw} 18Q40 ${round?20.9:20.6} ${40-jaw} 18Q34 16.4 34.45 11" fill="${sk}" stroke="${line}" stroke-width=".28"/>
    <path d="M42 6Q46.8 9 44.8 16Q43 20 38 18.8Q45 18.8 43.5 11L35 10.5L36 6" fill="#a04632" opacity=".12"/>
    <path d="M35.6 7.9q.7-1.7 2.7-2.1" stroke="#fff" opacity=".4" fill="none" stroke-width=".72"/>
    <path d="M36.3 15.1h.65M43.05 15.1h.65" stroke="#e97062" stroke-width="1.55" opacity=".42"/>
    ${figHair(o)}`;
  if(o.hat) s+=figHat(o.hat,o.hatc||'#8a6a4a');
  if(o.sunglasses) s+=`<path d="M34.5 11.5Q40 11 45.5 11.5L45 14Q42.4 16 40.9 13.6L40.5 12.6H39.5L39.1 13.6Q37.6 16 35 14Z" fill="#272939"/><path d="M36 13.4l1.3-1.5M41.8 13.4l1.3-1.5" stroke="#a4bfd2" stroke-width=".68"/>`;
  else {
    if(!['cap','straw','bucket','sunhat','hardhat'].includes(o.hat)) s+=`<path d="${brow}" stroke="${shade(c,.12)}" stroke-width="${o.focus ? .89 : .65}" fill="none"/>`;
    s+=eye(37.5,o.eyes==='happy')+eye(42.5,o.eyes==='happy'||o.wink);
  }
  s+=`<path d="M39.95 13.8l-.48 1q.38.37 1.04.08" stroke="${line}" stroke-width=".44" fill="none"/>`;
  if(o.mouth==='open') s+=`<path d="M38.2 16Q40 16.6 41.8 16Q41.3 18.2 40 17.96Q38.7 18.2 38.2 16" fill="#883b36"/><path d="M39.15 17.48q.85-.63 1.7 0q-.9.78-1.7 0" fill="#ff9980"/>`;
  else if(o.mouth==='frown') s+=`<path d="M38.8 17q1.1-1 2.4-.15" stroke="#8b4339" stroke-width=".63" fill="none"/>`;
  else if(o.mouth!=='none') s+=`<path d="${o.focus?'M39 16.6q1.3.5 2.45-.46':'M38.55 16.42q1.45 1.35 2.9 0'}" stroke="#90443a" stroke-width=".63" fill="none"/>`;
  if(o.glasses) s+=`<g fill="#fff" fill-opacity=".09" stroke="${o.glasses}" stroke-width=".57"><circle cx="37.5" cy="12.9" r="2.05"/><circle cx="42.5" cy="12.9" r="2.05"/><path d="M39.55 12.7h.9M35.45 12.4l-1.3-.4M44.55 12.4l1.3-.4"/></g><path d="M36.1 12.5l.9-1M41.1 12.5l.9-1" stroke="#fff" stroke-width=".46" opacity=".88"/>`;
  if(o.style==='bald'||o.elder) s+=`<path d="M35.6 14.6l-.6.4M44.4 14.6l.6.4M37.6 15.8l-.58.9M42.4 15.8l.58.9" stroke="${line}" stroke-width=".38" opacity=".8"/>`;
  if(o.mustache) s+=`<path d="M37.5 15.88Q38.5 14.55 40 15.3Q41.5 14.55 42.5 15.88Q41.4 16.43 40 15.9Q38.6 16.43 37.5 15.88" fill="${o.mustache}"/>`;
  if(o.beard) s+=`<path d="M35.6 15.4Q37 18.4 40 18.5Q43 18.4 44.4 15.4Q44.6 19.8 40 21.9Q35.4 19.8 35.6 15.4" fill="${o.beard}"/><path d="M37 17.9l1 1.5M39 19.3l.6 1.35" stroke="${tint(o.beard,.35)}" stroke-width=".52"/>`;
  if(o.freckles) s+=`<path d="M36.3 14.7h.1m1 .3h.1m1-.47h.1M43.7 14.7h-.1m-1 .3h-.1m-1-.47h-.1" stroke="#b37649" stroke-width=".56"/>`;
  return s+(o.hx||'');
}
/* 道具握持：側拿（右手）的手位置，以及雙手捧在身前的手位置 */
const FIG_GRIP = {phone:[49.6,41],megaphone:[49,28.4],cup:[49.2,38.6],guitar:[49.5,29.45],
  briefcase:[53,38.3],staff:[51.6,34],wheat:[51,44],bag:[49.4,40],envelope:[49.4,38],lantern:[52.5,32],
  drink:[49.8,40.4],banner:[54,34],spoon:[51,40],flag:[53,32],photo:[49.2,40],card:[49.2,40],
  bottle:[50.4,40.4],clipboard:[49.2,40],selfie:[51.4,39.4],tablet:[49.4,40],hourglass:[50.2,42.4],bird:[51.5,27.7]};
const FIG_HOLD = {camera:[[33.2,28.9],[46.8,29.6]], book:[[32.6,33],[47.4,33]], map:[[31.6,35.6],[48.4,35.6]],
  bowl:[[34,38.8],[46,38.8]], binoculars:[[33.7,28],[46.3,28]], steering:[[30.6,34.4],[46.2,35.4]], fish:[[30,38.6],[50,37]], incense:[[39.2,33.4],[40.8,33.4]]};

/* ---------- 每位角色：身形、服裝分件、姿勢、道具 ----------
   feet / knees 是左右腳踝與膝蓋的 x，hands / elbows 是左右手與手肘的 [x,y]。
   lean 繞腰轉，tilt 繞頸轉。under 固定在地面，back 與 front 隨上身移動。
   extent 標示含道具的左右界線，供與其他插畫共用卡面時取景。 */
const FGOLD='#e2b84a';
const redEnv=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-3.2" y="-4.6" width="6.4" height="9.2" rx=".7" fill="#d6403a"/><circle cy=".4" r="1.7" fill="#f2c14e"/><path d="M-3.2 -2.6L0 -.8L3.2 -2.6" stroke="#a82e28" stroke-width=".5" fill="none"/></g>`;
const FIG = {
  /* ---- 旅人 ---- */
  photo:{lean:-4,tilt:9,focus:true,feet:[31,46],knees:[31.4,45],elbows:[[26.2,31],[53.5,30]],trim:'#9f6438',back:`<path d="M37 21Q28 20 23 25L25 22L21 21Q27 17 37 21" fill="#b76432"/>`,
    skin:SK.l,hc:'#2b2420',style:'messy',top:{k:'tee',c:'#ece6d6'},layer:{k:'vest',c:'#71804c',hem:41.4,pockets:1},
    bot:{k:'pants',c:'#8a7f63'},shoe:{k:'sneaker',c:'#71804c'},belt:'#5a4a36',acc:'camera',
    under:`<path d="M22.6 31L17 57.6M22.6 31L28.2 57.6M22.6 31V57.6" stroke="#3b3b40" stroke-width="1.2" stroke-linecap="round"/><rect x="19.8" y="28.4" width="5.6" height="3" rx=".8" fill="#3b3b40"/>`,
    bx:`<path d="M36 20.6L34 26M44 20.6L46 26" stroke="#3b3b40" stroke-width=".7" fill="none"/>`,
    front:`<path d="M57 9l1.4 2.8l3 .4l-2.2 2.1l.6 3l-2.8-1.5l-2.7 1.5l.5-3l-2.2-2.1l3.1-.4z" fill="#f2c14e"/>`},
  courier:{lean:6,tilt:-10,feet:[31,46],knees:[37,48],hands:[[26.4,27],[51,33]],elbows:[[29.4,32.3],[54,32]],round:true,tdetail:`<path d="M32 34l16-3M32 36l16-3" stroke="#f8edbf" stroke-width="1.15"/><path d="M34 38l2-2M46 38l-2-2" stroke="#693925" stroke-width=".8"/>`,
    build:'big',skin:SK.l,hc:'#2b2420',style:'short',hat:'cap',hatc:'#f08a3e',mouth:'open',top:{k:'track',c:'#f08a3e',sl:'long',cuff:'#c96a26'},
    bot:{k:'pants',c:'#3a3f47'},shoe:{k:'sneaker',c:'#f08a3e'},acc:'phone',
    under:`<rect x="27.4" y="12.4" width="25.2" height="23" rx="2.4" fill="#2f8f88"/><rect x="27.4" y="12.4" width="25.2" height="4.6" rx="2" fill="#24736d"/><path d="M29.6 14.7h20.8" stroke="#bfe6df" stroke-width=".8" stroke-dasharray="2.4 1.4"/><path d="M27.4 24h2.4M50.2 24h2.4" stroke="#24736d" stroke-width="1.2"/>`,
    bx:`<path d="M34.4 21.2L33.6 33.4M45.6 21.2L46.4 33.4" stroke="#24736d" stroke-width="1.7"/><rect x="42.4" y="25" width="4" height="2.6" rx=".5" fill="#fbfaf6"/><path d="M43 26.3h2.8" stroke="#d97a2f" stroke-width=".5"/>`},
  foodie:{lean:-4,tilt:-6,wink:true,feet:[37.6,45.6],knees:[36,42.1],leftGrip:true,elbows:[[26,31.6],[52,32.6]],
    build:'f',skin:SK.l,hc:'#5a3826',style:'long',mouth:'open',hx:`<path d="M34 8l1.6-1.9M35 8.6l1.4-1.7" stroke="#ffca68" stroke-width=".84"/>`,top:{k:'blouse',c:'#f6c8d4',sl:'short',pat:'dots'},
    bot:{k:'skirt',c:'#d65a7e'},shoe:{k:'shoe',c:'#c45a78'},acc:'phone',hands:[[30.4,35],[51,30]],
    front:`<g transform="translate(28 33)">
      <path d="M-7-2H7Q6.5 3 2.5 4v1H-2.5V4Q-6.4 3-7-2Z" fill="#ca4437" stroke="#9a3528" stroke-width=".42"/>
      <path d="M-6 .6Q0 3 6 .6" stroke="#ffe8b2" stroke-width="1.15" fill="none"/>
      <ellipse cy="-2" rx="7" ry="2.46" fill="#ffdf8e" stroke="#fff3c8" stroke-width=".76"/>
      <path d="M-5-2q1-2 2 .1t2 0t2 0t2 0" stroke="#c4862b" stroke-width=".8" fill="none"/>
      <ellipse cx="-2.4" cy="-3.4" rx="2.5" ry="1.75" fill="#fffbeb"/><circle cx="-2.4" cy="-3.6" r="1.18" fill="#f09236"/>
      <path d="M1-3l1-2M3-2l2-2" stroke="#658943" stroke-width="1.58"/><path d="M1.6-2.4L6-11.4M3.2-2.2L7.7-10.4" stroke="#824727" stroke-width=".94"/>
      <path d="M-5-5q-2-1.8 0-4M-2-6q-2-2 0-4" stroke="#c6a795" stroke-width=".65" fill="none"/></g>
      <path d="M58 15C61 10 66 15 58 20C50 15 55 10 58 15" fill="#d6607a"/>`},
  chief:{extent:[24,73],lean:3,tilt:4,round:true,feet:[34,46],leftGrip:true,elbows:[null,[53.8,33]],
    skin:SK.m,hc:'#9a948a',style:'bald',glasses:'#5a4a3a',mouth:'open',top:{k:'shirt',c:'#f2ede0',sl:'short'},sash:'#c8453a',
    bot:{k:'pants',c:'#4a4a55'},shoe:{k:'shoe',c:'#2b2b33'},belt:'#3b2a1a',acc:'megaphone',hands:[[32.4,37.4],[52,27.5]],
    bx:`<text x="36" y="25.4" font-size="3.3" font-weight="900" fill="#ffedbc" transform="rotate(48 36 25.4)" font-family="serif">里長</text><path d="M43 35l2 5 1.4-1.6 2.5.2-2-5.5Z" fill="#aa3328"/><circle cx="45" cy="34.8" r="2" fill="#dd9743"/><circle cx="45" cy="34.8" r="1" fill="#fff1ae"/>`,
    front:`<g transform="translate(29.2,38.4) rotate(-10)"><rect x="-4.2" y="-5.6" width="8.4" height="11.2" rx=".8" fill="#c9a876"/><rect x="-3.4" y="-4.4" width="6.8" height="9" fill="#fbfaf6"/><rect x="-1.6" y="-6.4" width="3.2" height="1.8" rx=".5" fill="#8a8a8a"/><path d="M-2.4 -2h4.8M-2.4 0h4.8M-2.4 2h3.2" stroke="#c9bfa9" stroke-width=".5"/></g>`},
  grandpa:{extent:[9,56],lean:-3,tilt:7,round:true,feet:[36,45],
    skin:SK.m,hc:'#efefe9',browc:'#c9c4bc',style:'bald',glasses:'#7a6a4a',eyes:'happy',mustache:'#efefe9',
    top:{k:'shirt',c:'#f4efe4',sl:'long'},layer:{k:'cardigan',c:'#b89f74',hem:41.8,v:29},bot:{k:'pants',c:'#6a5f52'},shoe:{k:'shoe',c:'#5a4030'},acc:'book',
    under:`<g stroke="#915b35" stroke-width="1.58"><path d="M16 33L12 56M23 33l4 23M14 49h12" fill="none"/><rect x="10.6" y="14" width="18" height="23" rx="1" fill="#3b6454"/></g>
      <path d="M14 30L18 23L21 27L25 20M14 19V31H25M17 34H20" fill="none" stroke="#eeedcf" stroke-width=".84"/><circle cx="21" cy="19" r="1.5" fill="#e6bc6c"/>`},
  hipster:{lean:4,tilt:-10,feet:[34.5,43],knees:[39,43],hands:[[31.3,40.6],[50,31]],elbows:[null,[53,31.5]],tdetail:`<path d="M34 27l3 2 3-2 3 2 3-2M34 30l3 2 3-2 3 2 3-2" stroke="#fae59b" stroke-width=".85" fill="none"/>`,
    build:'f',skin:SK.l,hc:'#3b2a1a',style:'bob',hat:'beret',hatc:'#8d5a4a',glasses:'#3b2a1a',top:{k:'sweater',c:'#d9b54a',sl:'long'},
    bot:{k:'longskirt',c:'#5f6e5a'},shoe:{k:'boot',c:'#6a4030'},acc:'cup',
    bx:`<path d="M34 21Q26 29 25 36L32 36" stroke="#9e774d" stroke-width="1.4" fill="none"/><path d="M23 34H33L32 46H24Z" fill="#f2e4cc" stroke="#bb9868" stroke-width=".53"/><circle cx="28.1" cy="39.6" r="3.25" fill="#343449"/><circle cx="28.1" cy="39.6" r="1.15" fill="#dfad4b"/><path d="M26 39l1-1" stroke="#b2a397" stroke-width=".62"/>`},
  devotee:{extent:[9,54],tilt:3,feet:[36.8,43.2],high:true,elbows:[[29.2,32.5],[50.8,32.5]],belt:'#805397',tdetail:`<path d="M39 35L36 55M42 35L45 55" stroke="#e5c6e2" stroke-width=".88" fill="none"/><path d="M29 53Q40 55 51 53" stroke="#705082" stroke-width="1.15" fill="none"/>`,
    build:'f',skin:SK.m,hc:'#2b2420',style:'bun',eyes:'happy',top:{k:'robe',c:'#a793c9',sl:'wide',inner:'#efe9f6',hemw:10.4,pat:'wave'},
    shoe:{k:'cloth',c:'#4a3a52'},pose:'pray',hands:[[38.3,32.4],[41.7,32.4]],acc:'incense',
    bx:`<g fill="#7a4a26">${[0,1,2,3,4,5,6,7,8].map(i=>{const a=(-60+i*15)*Math.PI/180;return `<circle cx="${(40+Math.sin(a)*4.2).toFixed(2)}" cy="${(22.4+Math.cos(a)*3.4).toFixed(2)}" r=".62"/>`}).join('')}</g>`,
    front:`<g transform="translate(20 52)"><path d="M0 4Q-8 0-9-7Q-2-7 0 0Q2-7 9-7Q8 0 0 4" fill="#ce6677"/><path d="M0 4Q-7-3 0-11Q7-3 0 4" fill="#e897a4"/><path d="M-7 5Q0 2 7 5" stroke="#7c9757" stroke-width="2.3"/></g>`},
  busker:{extent:[14,60],lean:-7,tilt:-5,eyes:'happy',feet:[32,48],knees:[31,43],leftGrip:true,elbows:[[25.6,32.7],[53.5,33.3]],hx:`<path d="M34.1 8.2Q28 6.6 26 12L34.5 10M34 9.8Q28 12 29 16L34.6 11" fill="#d54735"/>`,
    skin:SK.m,hc:'#1f1a17',style:'long',hat:'band',hatc:'#d65a4e',mouth:'open',top:{k:'tee',c:'#4f7fa8'},
    bot:{k:'pants',c:'#3b4f6e'},shoe:{k:'sneaker',c:'#d65a4e'},acc:'guitar',hands:[[34,36.6],[49.5,29.45]],
    bx:`<path d="M34 21.4L45 32" stroke="#8a5a2a" stroke-width="1.5"/>`,
    under:`<path d="M15 57.6q7-4 14 0l-1.6 1.4H16.6z" fill="#8a5a33"/><circle cx="20" cy="56.6" r="1.4" fill="#f2c14e"/><circle cx="24" cy="57" r="1.2" fill="#e2b84a"/><text x="56" y="16" font-size="9" fill="#4f6f9a">♪</text>`},
  tycoon:{lean:3,tilt:-5,focus:true,feet:[34,46],knees:[35,43],hands:[[27,39],[52,41]],leftGrip:true,round:true,
    skin:SK.m,hc:'#1f1a17',style:'short',top:{k:'shirt',c:'#fbfaf6',sl:'long'},layer:{k:'suit',c:'#2f3a55',hem:42.6,v:30.6},
    bot:{k:'pants',c:'#2f3a55'},shoe:{k:'shoe',c:'#1f1a17'},acc:'briefcase',
    tdetail:`<path d="M39.3 21.6h1.4l.5 1.3l-.5 6.6l-.7 1.1l-.7 -1.1l-.5 -6.6z" fill="#c8453a"/>`,
    bx:`<path d="M43.6 33.2l3.4 -.4l-.4 1.8h-2.8z" fill="#e58aa0"/>`,
    under:`<g transform="translate(24.6,48.1)"><rect x="-6.6" y="-9" width="13.2" height="17.4" rx="2" fill="#34507a"/><path d="M-2.8 -9v-1.6h5.6V-9" stroke="#5a6a7a" stroke-width="1.4" fill="none"/><rect x="-4.6" y="-5.4" width="4" height="3" fill="#f2c14e"/><rect x=".8" y="-.4" width="4" height="3" fill="#e58aa0"/><path d="M-6.6 4h13.2" stroke="#fbfaf6" stroke-width=".7"/><circle cx="-4" cy="9.4" r="1.3" fill="#2b2b33"/><circle cx="4" cy="9.4" r="1.3" fill="#2b2b33"/></g>`},
  student:{lean:5,tilt:7,feet:[33.4,47.2],knees:[35,42.5],
    build:'f',skin:SK.l,hc:'#e8c36a',browc:'#c9a24a',style:'ponytail',freckles:1,top:{k:'tee',c:'#3f9a9c'},
    bot:{k:'shorts',c:'#4f6f9a'},shoe:{k:'sneaker',c:'#d65a4e'},acc:'map',
    under:`<rect x="30.6" y="19.6" width="18.8" height="18" rx="5.2" fill="#d65a4e"/><rect x="32.4" y="18" width="15.2" height="4" rx="2" fill="#b84a42"/>`,
    bx:`<path d="M35.2 21L34.8 31.4M44.8 21L45.2 31.4" stroke="#b84a42" stroke-width="1.4"/><circle cx="42.6" cy="25.2" r="1.3" fill="#f2c14e"/>`},
  /* ---- 偶遇的人 ---- */
  guide_mt:{lean:5,feet:[33,46],hands:[[34,28.4]],
    skin:SK.t,style:'none',hat:'bucket',hatc:'#a3936a',top:{k:'tee',c:'#e9e4d6'},layer:{k:'jacket',c:'#5f8a5c',hem:42,v:25},
    bot:{k:'pants',c:'#6a5a44'},shoe:{k:'boot',c:'#5a4030'},acc:'staff',
    under:`<rect x="28.4" y="16.6" width="23.2" height="24" rx="6" fill="#d9774b"/><rect x="29.6" y="13.4" width="20.8" height="5.4" rx="2.7" fill="#5f8a5c"/><path d="M30.6 16.1h18.8" stroke="#3f6a3c" stroke-width=".6"/>`,
    bx:`<path d="M35.4 21.2L34.8 33M44.6 21.2L45.2 33" stroke="#8a5a3a" stroke-width="1.5"/>`,
    front:`<path d="M54.6 13.6l6.6 2.4l-6.6 2.6z" fill="#c8453a"/>`},
  guide_sea:{tilt:-6,feet:[33,46.6],
    skin:SK.t,style:'none',hat:'cap',hatc:'#34507a',eyes:'happy',mustache:'#8a8a8a',top:{k:'tee',c:'#8aa4b8',sl:'rolled'},
    layer:{k:'vest',c:'#f08a3e',hem:40.4,reflect:'#f2efe6'},bot:{k:'pants',c:'#34507a',cuff:'#2a4466'},shoe:{k:'boot',c:'#e8eef2'},acc:'fish',
    under:`<path d="M21 56L62 8" stroke="#7a5a36" stroke-width="1.2" stroke-linecap="round"/><path d="M62 8q5 10 1.4 18" stroke="#9ab2c4" stroke-width=".6" fill="none"/><circle cx="63.4" cy="26.4" r="1.1" fill="#d6403a"/>`},
  guide_field:{tilt:5,leftGrip:true,feet:[33.5,44],
    skin:SK.t,style:'none',hat:'straw',eyes:'happy',top:{k:'shirt',c:'#4f6f9a',sl:'rolled'},
    bot:{k:'pants',c:'#6a5a44'},shoe:{k:'boot',c:'#3b3b3b'},acc:'wheat',hands:[[31,40.4]],
    front:`<path d="M31 40.4L27.4 47.6" stroke="#8a5a33" stroke-width="1.4" stroke-linecap="round"/><path d="M27.6 47.4Q21.6 48.6 21.2 43.2" stroke="#c9ced2" stroke-width="1.5" fill="none" stroke-linecap="round"/>`},
  grandma:{tilt:-7,high:true,round:true,leftGrip:true,
    build:'f',skin:SK.m,hc:'#c9c4bc',style:'bun',glasses:'#8a6a4a',eyes:'happy',top:{k:'blouse',c:'#d6403a',sl:'short',pat:'floral',collar:'#fbe3e6'},
    bot:{k:'wide',c:'#3d3a4a'},shoe:{k:'cloth',c:'#5a4a3a'},acc:'bag',hands:[[31.4,38.6]],
    front:`<g transform="translate(27.6,38.6)"><ellipse cy="-3.4" rx="6.6" ry="2" fill="#d9b47a"/><path d="M-6.6 -3.4h13.2l-1.2 5.6H-5.4z" fill="#c9a160"/><path d="M-5.6 -1h11.2M-5.2 1.2h10.4" stroke="#a87f3d" stroke-width=".7"/><ellipse cy="-4.4" rx="3.6" ry="1.4" fill="#fbf3e2"/></g>`},
  boss:{tilt:5,leftGrip:true,feet:[32,48],
    build:'big',skin:SK.t,hc:'#1f1a17',style:'buzz',sunglasses:1,mouth:'open',top:{k:'shirt',c:'#2b2b33',sl:'short',pat:'floral',collar:'#3a3a44'},
    bot:{k:'pants',c:'#e6dfcf'},shoe:{k:'shoe',c:'#6a4030'},belt:'#1f1a17',buckle:FGOLD,acc:'envelope',hands:[[31.4,37.4]],
    bx:`<path d="M36.6 21Q40 26.4 43.4 21" stroke="${FGOLD}" stroke-width="1.1" fill="none" stroke-dasharray="1.3 .7"/>`,
    front:`${redEnv(28.6,36.4,-16)}${redEnv(30.8,37,-4)}`},
  keeper:{tilt:-4,high:true,elbows:[null,[55,30]],
    skin:SK.m,hc:'#b5b0a6',style:'buzz',eyes:'happy',beard:'#e9e6df',top:{k:'tang',c:'#34507a',sl:'long',btn:'#e2c98a',hem:42.6},
    bot:{k:'wide',c:'#2b2b33'},shoe:{k:'cloth',c:'#2b2b33'},acc:'lantern',
    under:`<g transform="translate(22,51)"><path d="M-6 -5h12l-1.4 9h-9.2z" fill="#8a5a33"/><ellipse cy="-5" rx="6" ry="1.4" fill="#6a4426"/><path d="M-2.4 -6L-4.4 -16M0 -6V-17M2.4 -6l2 -10" stroke="#d9b47a" stroke-width="1" stroke-linecap="round"/><circle cx="-4.4" cy="-16.4" r=".7" fill="#f2a43a"/><circle cy="-17.4" r=".7" fill="#f2a43a"/><circle cx="4.4" cy="-16.4" r=".7" fill="#f2a43a"/><path d="M-6 -1.6h12" stroke="#c8453a" stroke-width="1.2"/></g>`},
  dance:{lean:-5,tilt:10,feet:[35,48],knees:[34,43],high:true,hands:[[24,13],[52,9]],
    build:'f',skin:SK.t,hc:'#1f1a17',style:'long',eyes:'happy',mouth:'open',pose:'raise',top:{k:'blouse',c:'#c8302a',sl:'long',collar:'#f2c14e'},
    bot:{k:'skirt',c:'#26262e',len:50,leg:'#f6f3ea',pat:`<path d="M32 46.6Q40 48.4 48 46.6M31.6 48.8Q40 50.6 48.4 48.8" stroke="#f2c14e" stroke-width=".8" fill="none"/><path d="M31.8 47.7Q40 49.5 48.2 47.7" stroke="#c8302a" stroke-width=".8" fill="none"/>`},shoe:{k:'bare'},
    hx:`<path d="M34.4 8.8Q40 6.2 45.6 8.8L45.4 11Q40 8.6 34.6 11Z" fill="#f2c14e"/><path d="M35 8.6L33.4 2.4M37.4 7.6L36.8 1M40 7.2V.4M42.6 7.6L43.2 1M45 8.6L46.6 2.4" stroke="#fbfaf6" stroke-width="1.3" stroke-linecap="round"/><g fill="#d6403a"><circle cx="36" cy="8.8" r=".8"/><circle cx="40" cy="7.9" r=".8"/><circle cx="44" cy="8.8" r=".8"/></g>`,
    tdetail:`<path d="M35.2 21.6Q40 28 44.8 21.6L45.4 24.4Q40 31 34.6 24.4Z" fill="#f6f3ea"/><path d="M35 23Q40 29.6 45 23" stroke="#2f8fa0" stroke-width=".8" fill="none" stroke-dasharray="1 .7"/><path d="M35.2 21.6Q40 28 44.8 21.6" stroke="#f2c14e" stroke-width=".9" fill="none"/>`,
    bx:`<path d="M44.6 34.8l4 7.4l-3.6 1.4z" fill="#f6f3ea"/><path d="M45 36.4l2.8 5.2" stroke="#c8302a" stroke-width=".7"/>`},
  taxi:{tilt:5,feet:[33,47],
    skin:SK.m,hc:'#2b2420',style:'short',mouth:'open',top:{k:'shirt',c:'#eef2f5',sl:'short'},bot:{k:'pants',c:'#34507a'},shoe:{k:'shoe',c:'#1f1a17'},belt:'#2b2b33',
    hands:[[30.6,34.4],[46.2,35.4]],acc:'steering',
    under:`<g><path d="M8.6 52.4V45.6Q9 42.2 12.4 41.8L17 41.2L21.4 34.6Q22.6 33 24.8 33H33V52.4Z" fill="#f2c14e"/><path d="M19.6 41L23.2 35.4Q23.8 34.6 25 34.6H31.4V41Z" fill="#cfe2ec"/><path d="M8.6 46.4H33" stroke="#c99a1e" stroke-width=".8"/><circle cx="16" cy="52.6" r="3.4" fill="#2b2b33"/><circle cx="16" cy="52.6" r="1.3" fill="#c9ced2"/><rect x="18.4" y="29.6" width="8.4" height="3.4" rx=".9" fill="#fbfaf6" stroke="#c99a1e" stroke-width=".5"/><text x="22.6" y="32.2" text-anchor="middle" font-size="2.5" font-weight="800" font-family="sans-serif" fill="#3b2a1a">TAXI</text><rect x="9.6" y="43" width="2.4" height="1.4" rx=".4" fill="#fbfaf6"/></g>`,
},
  punk:{lean:-4,tilt:8,focus:true,feet:[32,47],knees:[35.6,46],elbows:[[25.2,30.7],[53,29.8]],tdetail:`<path d="M34 36h12" stroke="#d5c7b0" stroke-width=".54"/><path d="M42 28h3v3l-1.5.9L42 31Z" fill="#dcd4c3"/>`,
    skin:SK.m,hc:'#e0b04a',browc:'#3b2a1a',style:'quiff',top:{k:'tank',c:'#f4f1ea'},bot:{k:'shorts',c:'#3d6a8a'},shoe:{k:'slipper'},
    acc:'drink',pose:'hips',hands:[[34.2,35.6],[52,34]],
    bx:`<path d="M37.2 21.6Q40 25.2 42.8 21.6" stroke="${FGOLD}" stroke-width=".9" fill="none" stroke-dasharray="1.2 .6"/>`,
    front:`<path d="M30.5 26.6l-2 1.8 1.7.5-2 1.7" stroke="#405877" stroke-width="1.19" fill="none"/><path d="M28.2 33.4l2-1.4" stroke="#c34539" stroke-width="1.59"/>`},
  cyclist:{extent:[11,68],tilt:6,feet:[32.2,47.8],knees:[36,45.5],leftGrip:true,rightGrip:true,tdetail:`<path d="M33 32L47 29" stroke="#f8f1d6" stroke-width=".95"/><path d="M33 36H47" stroke="#2b444c" stroke-width="2"/>`,
    skin:SK.t,style:'none',hat:'helmet',hatc:'#e86f4e',sunglasses:1,top:{k:'jersey',c:'#2f8fa0',sl:'short',c2:'#f2c14e'},
    bot:{k:'shorts',c:'#2b2b33'},shoe:{k:'sneaker',c:'#2f8fa0'},glove:'#3b3b40',hands:[[30,39.5],[51.8,38.8]],
    front:`<g fill="none" stroke="#2e3440"><circle cx="21" cy="50" r="8.6" stroke-width="1.66"/><circle cx="58.5" cy="50" r="8.6" stroke-width="1.66"/>
    <path d="M12.6 50h16.8M21 41.6v16.8M15 44l12 12M15 56l12-12M50 50h17M58.5 41.6v16.8M52.5 44l12 12M52.5 56l12-12" stroke="#919899" stroke-width=".43"/>
    <path d="M21 50L31 40.4L38 50L51.6 40.4L58.5 50M31 40.4H51.6M21 50H38" stroke="#197283" stroke-width="1.8"/>
    <path d="M33.6 41h12.2" stroke="#f5bc4e" stroke-width=".76"/>
    <path d="M51.6 40.4L50 37H55Q58 38 55 40M31 40.4L29.1 38.2M26.7 38H32.4" stroke-width="1.58"/><circle cx="38" cy="50" r="2.3" fill="#566171" stroke-width=".8"/><path d="M35 53h2l1-3 2-3h1.3" stroke-width=".91"/></g>`},
  fortune:{tilt:6,leftGrip:true,elbows:[null,[50,30]],
    skin:SK.m,hc:'#d9d6cc',browc:'#d9d6cc',style:'bald',eyes:'happy',mustache:'#efefe9',beard:'#efefe9',
    top:{k:'robe',c:'#5a4a7a',sl:'wide',inner:'#efe9f6',hemw:10.6,pat:'wave'},shoe:{k:'cloth',c:'#2b2b33'},acc:'banner',hands:[[30.2,39.6]],
    hx:`<path d="M35.4 9.8Q36 4.6 40 4.4Q44 4.6 44.6 9.8Q40 8.4 35.4 9.8Z" fill="#2b2b33"/><circle cx="40" cy="4" r="1.1" fill="#c8453a"/>`,
    front:`<circle cx="25.6" cy="44.6" r="5.6" fill="#b9d2e8" opacity=".92"/><circle cx="23.8" cy="42.6" r="1.5" fill="#fff" opacity=".8"/><path d="M20.4 50.4h10.4l-1.6 2.4h-7.2z" fill="#3f3358"/>`},
  santaizi:{high:true,tilt:-5,
    build:'big',skin:'#fbe3d6',hc:'#2b2420',style:'bun',sunglasses:1,mouth:'open',pose:'raise',
    top:{k:'robe',c:'#c8453a',sl:'wide',collar:'mandarin',trim:'#f2c14e',hemw:11.6,pat:'diamond',band:'#a8322a'},shoe:{k:'cloth',c:'#2b2b33'},
    hx:`<circle cx="33.8" cy="5.4" r="2.6" fill="#2b2420"/><circle cx="46.2" cy="5.4" r="2.6" fill="#2b2420"/><path d="M33.4 2.8V.8M46.6 2.8V.8" stroke="#c8453a" stroke-width="1.3"/><path d="M34.6 9.4Q40 7 45.4 9.4L45 11.2Q40 9.2 35 11.2Z" fill="#f2c14e"/><circle cx="40" cy="8.4" r="1.2" fill="#5aa04a"/>`,
    bx:`<path d="M31.6 22.6Q40 27.6 48.4 22.6L47.6 26Q40 30.6 32.4 26Z" fill="#f2c14e"/><circle cx="40" cy="39.6" r="2.6" fill="#f2c14e"/><path d="M40 37.8v3.6M38.2 39.6h3.6" stroke="#c8453a" stroke-width=".7"/>`,
    under:`<rect x="11.6" y="38" width="9.6" height="17" rx="1.6" fill="#2b2b33"/><circle cx="16.4" cy="43.6" r="2.8" fill="#4a4a52"/><circle cx="16.4" cy="50.4" r="1.9" fill="#4a4a52"/><rect x="58.8" y="38" width="9.6" height="17" rx="1.6" fill="#2b2b33"/><circle cx="63.6" cy="43.6" r="2.8" fill="#4a4a52"/><circle cx="63.6" cy="50.4" r="1.9" fill="#4a4a52"/><text x="13" y="34" font-size="7" fill="#c8453a">♪</text><text x="60" y="32" font-size="7" fill="#3d86b8">♫</text>`},
  backpacker:{tilt:7,lean:-4,feet:[34,46],
    skin:SK.l,hc:'#b5652d',style:'short',hat:'cap',hatc:'#3d86b8',beard:'#b5652d',mustache:'#b5652d',top:{k:'tee',c:'#7a9a5a'},
    bot:{k:'shorts',c:'#a3936a'},shoe:{k:'boot',c:'#6a4a30'},acc:'map',
    under:`<rect x="25.6" y="12.6" width="28.8" height="30" rx="7" fill="#d9774b"/><rect x="28.6" y="9.6" width="22.8" height="5.6" rx="2.8" fill="#4f7fa8"/><path d="M27.6 26h24.8" stroke="#b85a30" stroke-width="1"/>`,
    bx:`<path d="M35.2 21L34.6 33M44.8 21L45.4 33" stroke="#3b3b3b" stroke-width="1.6"/><path d="M34.8 27.4h10.4" stroke="#3b3b3b" stroke-width=".8"/>`},
  auntie:{tilt:6,round:true,feet:[35,46],
    skin:SK.m,hc:'#3b2a1a',style:'curly',hat:'band',hatc:'#d65a4e',eyes:'happy',mouth:'open',top:{k:'blouse',c:'#8d7bb8',sl:'short',pat:'floral'},
    layer:{k:'apron',c:'#fbfaf6',bib:26.4,hem:51.4,pocket:1},bot:{k:'pants',c:'#4a4a55'},shoe:{k:'slipper'},acc:'spoon',pose:'hips',
    under:`<path d="M12 4.4q4.6 -3.4 9.4 0q4.6 -3.4 9.4 0q4.6 -3.4 9.2 0q4.6 -3.4 9.4 0q4.6 -3.4 9.4 0q4.6 -3.4 9.2 0V9H12Z" fill="#d6403a"/><path d="M12 4.4q4.6 -3.4 9.4 0V9H12ZM30.8 4.4q4.6 -3.4 9.2 0V9h-9.2ZM49.4 4.4q4.6 -3.4 9.4 0V9h-9.4Z" fill="#fbfaf6"/>`},
  teafarmer:{tilt:-6,rightGrip:true,
    build:'f',skin:SK.t,style:'none',hat:'straw',eyes:'happy',top:{k:'shirt',c:'#5f9472',sl:'long',cuff:'#fbfaf6'},
    bot:{k:'pants',c:'#4a4a55'},shoe:{k:'boot',c:'#3b3b3b'},hands:[[34.4,30.4],[47.6,38]],
    hx:`<path d="M33.4 10.4Q31.8 20 34.6 25.4L36.6 23.6Q34.8 18 35.6 11.4Z" fill="#e58aa0"/><path d="M46.6 10.4Q48.2 20 45.4 25.4L43.4 23.6Q45.2 18 44.4 11.4Z" fill="#d9607a"/><g fill="#fbfaf6" opacity=".8"><circle cx="34.4" cy="16" r=".6"/><circle cx="35" cy="21" r=".6"/><circle cx="45.6" cy="16" r=".6"/><circle cx="45" cy="21" r=".6"/></g>`,
    front:`<g transform="translate(51.6,40.6)"><path d="M-5.4 -3.6h10.8l-1.6 9.4h-7.6z" fill="#d9b47a"/><path d="M-5 -.4h10M-4.4 2.6h8.8" stroke="#b8935a" stroke-width=".7"/><path d="M-3 -3.6q1.4 -4.4 3.8 -3q.8 -3 3 -1.6" fill="#6aa35a"/></g><path d="M47.6 38L43.6 22" stroke="#b8935a" stroke-width=".8"/><path d="M34.4 30.4q-1.6 -2.8 .6 -4.6q1.8 2.4 -.6 4.6z" fill="#6aa35a"/>`},
  mazu:{tilt:6,feet:[33,45],elbows:[null,[51,32]],
    skin:SK.m,hc:'#2b2420',style:'short',hat:'cap',hatc:'#f2c14e',mouth:'open',top:{k:'tee',c:'#f6f3ea'},
    layer:{k:'vest',c:'#f2c14e',hem:41.6,pat:`<path d="M34.6 22.6L36 39.6M45.4 22.6L44 39.6" stroke="#c8453a" stroke-width=".8"/>`},bot:{k:'pants',c:'#3a3a46'},shoe:{k:'sneaker',c:'#c8453a'},acc:'flag',
    bx:`<text x="35.6" y="27.6" font-size="2.6" font-weight="900" fill="#c8453a" font-family="serif" text-anchor="middle">進</text><text x="35.6" y="30.6" font-size="2.6" font-weight="900" fill="#c8453a" font-family="serif" text-anchor="middle">香</text><path d="M43.2 27.6l2.4 0l.4 3.6l-1.6 1l-1.6 -1z" fill="#c8453a"/>`},
  migrant:{lean:-4,tilt:9,feet:[34,47],hands:[[24.8,31.5],[50.7,36]],leftGrip:true,elbows:[[29,32.6],[54,32.1]],
    skin:SK.t,hc:'#2b2420',style:'short',hat:'hardhat',hatc:'#f2c14e',top:{k:'shirt',c:'#4a5866',sl:'long'},
    layer:{k:'vest',c:'#e2d24a',hem:41.2,reflect:'#f2efe6'},bot:{k:'pants',c:'#5a5040'},shoe:{k:'boot',c:'#3b3028'},acc:'phone',
    front:`<path d="M26.6 19L22 51" stroke="#734a30" stroke-width="2"/><path d="M24 16l5.8.8q-1 7.8-5.8-.8" stroke="#496373" stroke-width="1.38" fill="none"/><path d="M18 48l8 1-1 5-4.4 4-3.2-5Z" fill="#758493"/><path d="M22 48l-1 7-3-3 .6-3.8Z" fill="#b6c0c3"/><path d="M24.4 35.4l-1 7.4" stroke="#ee9f40" stroke-width="2.2"/>`,
    bx:`<path d="M${40-5.9} 36.2H${40+5.9}" stroke="#7a5a36" stroke-width="2"/><rect x="34" y="36.4" width="3.2" height="3.6" rx=".5" fill="#6a4a30"/><rect x="43" y="36.4" width="3" height="4.2" rx=".5" fill="#6a4a30"/>`},
  atayal:{extent:[16,66],tilt:7,feet:[33,45],leftGrip:true,elbows:[[30,32],[53,32]],
    skin:SK.t,hc:'#2b2420',style:'short',top:{k:'tee',c:'#efe8da'},
    layer:{k:'tunic',c:'#c8302a',hem:50.6,v:22,pat:`<g fill="#fbf6ea">${[26,31,36,41,46].map(y=>`<path d="M35.4 ${y}l1.3 1.3l-1.3 1.3l-1.3 -1.3zM44.6 ${y}l1.3 1.3l-1.3 1.3l-1.3 -1.3z"/>`).join('')}</g><path d="M33.2 49.4H38.4M41.6 49.4H46.8" stroke="#2b2420" stroke-width="1"/>`},
    bot:{k:'pants',c:'#efe8da',cuff:'#c8302a'},shoe:{k:'bare'},acc:'bird',hands:[[25,36],[55,25.4]],
    hx:`<path d="M34.7 8.8Q40 6.6 45.3 8.8L45.2 11Q40 9 34.8 11Z" fill="#c8302a"/><path d="M37.4 8.2l1.1 1.1l-1.1 1.1l-1.1 -1.1zM42.6 8.2l1.1 1.1l-1.1 1.1l-1.1 -1.1z" fill="#fbf6ea"/>`,
    front:`<path d="M18.4 17Q32 35.5 18.4 55" stroke="#734328" stroke-width="1.75" fill="none"/><path d="M18.4 17V55" stroke="#ab8a63" stroke-width=".55"/><path d="M24.9 31v9" stroke="#b73e32" stroke-width="2.35"/><path d="M24.1 31h1.6M24.1 40h1.6" stroke="#e4be6f" stroke-width=".94"/><path d="M33.7 24.8v22M46.3 24.8v22" stroke="#3c2c35" stroke-width=".93"/>`},
  w_sister:{tilt:7,leftGrip:true,
    skin:SK.m,hc:'#5a524a',style:'bald',mouth:'open',top:{k:'polo',c:'#7a8a9a',sl:'short'},bot:{k:'pants',c:'#4a4a55'},shoe:{k:'shoe',c:'#3b2a1a'},belt:'#3b2a1a',
    acc:'photo',hands:[[31.6,36.4]],
    front:`<g transform="translate(26.4,36) rotate(-8)"><rect x="-6.4" y="-5.2" width="12.8" height="10.4" rx="1" fill="#7a4a5a"/><rect x="-5.2" y="-4" width="4.8" height="8" fill="#fbfaf6"/><rect x=".4" y="-4" width="4.8" height="8" fill="#fbfaf6"/><circle cx="-2.8" cy="-.8" r="1.4" fill="#e8c39c"/><circle cx="2.8" cy="-.8" r="1.4" fill="#e8c39c"/><path d="M-4.4 3q1.6 -2 3.2 0M1.2 3q1.6 -2 3.2 0" stroke="#7a8a9a" stroke-width=".7" fill="none"/></g><path d="M55.6 17.6l1 -1a.95.95 0 0 1 1.35 1.35L55.6 20.3l-2.35 -2.35A.95.95 0 0 1 54.6 16.6z" fill="#e58aa0"/>`},
  w_tower:{tilt:-5,lean:3,
    skin:SK.l,hc:'#2b2420',style:'short',top:{k:'shirt',c:'#fbfaf6',sl:'long'},layer:{k:'suit',c:'#2b2b33',hem:42.6,v:30.6},
    bot:{k:'pants',c:'#2b2b33'},shoe:{k:'shoe',c:'#1f1a17'},acc:'card',mouth:'open',
    tdetail:`<path d="M39.3 21.6h1.4l.5 1.3l-.5 6.6l-.7 1.1l-.7 -1.1l-.5 -6.6z" fill="#c9a43a"/>`,
    under:`<g transform="translate(21,44)"><path d="M-7 13h14M-5.6 13V-8h11.2V13" fill="#e8e2d4" stroke="#9a8a76" stroke-width=".8"/><path d="M-7.6 -8h15.2l-2.2 -3.8H-5.4z" fill="#8a5a3a"/><path d="M-6.4 -11.8h12.8l-1.8 -3H-4.6z" fill="#8a5a3a"/><path d="M-3.6 -3h2.8v3.6h-2.8zM.8 -3h2.8v3.6H.8zM-3.6 4h2.8v3.6h-2.8zM.8 4h2.8v3.6H.8z" fill="#5a6a7a"/></g>`},
  w_mlm:{tilt:5,lean:2,hands:[[34,36],[51,32]],
    build:'f',skin:SK.l,hc:'#3b2a1a',style:'ponytail',mouth:'open',top:{k:'blouse',c:'#e98aa0',sl:'short',collar:'#fbfaf6'},
    bot:{k:'skirt',c:'#c45a78',len:49.4},shoe:{k:'heel',c:'#c45a78'},acc:'bottle',
    bx:`<path d="M37.6 20.6L40 26.4L42.4 20.6" stroke="#3d86b8" stroke-width=".8" fill="none"/><rect x="38" y="26.4" width="4" height="5" rx=".6" fill="#fbfaf6" stroke="#c9bfa9" stroke-width=".45"/><path d="M38.8 28h2.4M38.8 29.4h2.4" stroke="#3d86b8" stroke-width=".45"/>`,
    under:`<g transform="translate(22,49)"><rect x="-7.4" y="0" width="14.8" height="8" rx="1.2" fill="#d9607a"/><rect x="-5.6" y="-7.4" width="11.2" height="7.4" rx="1.2" fill="#f2a0b4"/><rect x="-3.8" y="-14" width="7.6" height="6.6" rx="1.2" fill="#fbfaf6" stroke="#e58aa0" stroke-width=".6"/><circle cy="-10.7" r="1.6" fill="#d9607a"/></g>`},
  w_survey:{tilt:6,hands:[[29,29],[50,34]],feet:[34,46],elbows:[[27,33],null],
    skin:SK.l,hc:'#2b2420',style:'short',mouth:'open',top:{k:'tee',c:'#f2f4ee'},layer:{k:'vest',c:'#5aa04a',hem:41.6},
    bot:{k:'pants',c:'#4a4f5a'},shoe:{k:'sneaker',c:'#5aa04a'},acc:'clipboard',
    bx:`<path d="M37.6 26.6l1.2 2.4l2.6.4l-1.9 1.8l.5 2.6l-2.4 -1.2l-2.3 1.2l.4 -2.6l-1.9 -1.8l2.6 -.4z" fill="#fbfaf6" transform="translate(5.2,-1) scale(.75)"/>`,
    under:`<g transform="translate(22,49)"><path d="M-6.4 -5h12.8l-1.4 12h-10z" fill="#5aa04a"/><ellipse cy="-5" rx="6.4" ry="1.6" fill="#3f7a34"/><path d="M-2.4 -5.6h4.8" stroke="#1f3a1a" stroke-width=".9"/><path d="M0 -1l1.2 2.4l2.6 .4l-1.9 1.8l.5 2.6L0 4l-2.4 1.2l.5 -2.6l-1.9 -1.8l2.6 -.4z" fill="#fbfaf6"/></g>`},
  w_swing:{tilt:-6,feet:[32,48],
    skin:SK.m,hc:'#d9d4ca',browc:'#bdb7ac',style:'bald',eyes:'happy',mouth:'open',pose:'raise',top:{k:'track',c:'#c8453a',sl:'long',cuff:'#fbfaf6'},
    bot:{k:'pants',c:'#c8453a'},shoe:{k:'sneaker',c:'#c8453a'},
    tdetail:`<path d="M${40-7.2} 23L${40-5.4} 40M${40+7.2} 23L${40+5.4} 40" stroke="#fbfaf6" stroke-width=".9"/>`,
    under:`<path d="M14 18q-6 10 0 22M66 18q6 10 0 22" stroke="#e8913a" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-dasharray="3 2.4"/>`,
    hx:`<path d="M34.6 8.2q5.4 -2 10.8 0l-.3 2.2q-5.1 -1.8 -10.2 0z" fill="#fbfaf6"/>`},
  w_influencer:{tilt:9,lean:-6,hands:[[35,35],[53,34]],feet:[36,45],
    build:'f',skin:SK.l,hc:'#6a3a1e',style:'long',hat:'sunhat',hatc:'#f2dca6',mouth:'open',sunglasses:1,top:{k:'dress',c:'#f6e8d8',sl:'short',hemw:9.4,hem:51,pat:'dots'},
    shoe:{k:'heel',c:'#e8913a'},acc:'selfie',belt:'#e8913a',
    under:`<circle cx="21" cy="21" r="7.6" fill="none" stroke="#fbfaf6" stroke-width="2.4"/><circle cx="21" cy="21" r="7.6" fill="none" stroke="#e8c9d2" stroke-width=".7"/><path d="M21 29v26M17 55h8" stroke="#3b3b3b" stroke-width="1.2"/>`},
  w_monk:{tilt:-4,
    skin:SK.m,hc:'#3b2a1a',style:'bald',eyes:'happy',top:{k:'robe',c:'#c9a876',sl:'wide',inner:'#f4e9cc',hemw:10.4},
    shoe:{k:'cloth',c:'#6a5a44'},acc:'bowl',
    tdetail:`<path d="M32 21L49 37.4L46.6 41.4L30.4 26Z" fill="#e8913a"/><path d="M32 21L49 37.4" stroke="#c96a26" stroke-width="1"/><path d="M35.6 26.6l2 -2M40 30.8l2 -2M44.4 35l2 -2" stroke="#c96a26" stroke-width=".55"/>`,
    bx:`<g fill="#7a4a26">${[0,1,2,3,4,5,6,7,8].map(i=>{const a=(-60+i*15)*Math.PI/180;return `<circle cx="${(40+Math.sin(a)*4.4).toFixed(2)}" cy="${(22.6+Math.cos(a)*3.6).toFixed(2)}" r=".66"/>`}).join('')}</g>`},
  ranger:{extent:[15,72],lean:6,tilt:-9,feet:[33,46.5],knees:[37,47.5],focus:true,elbows:[[26,31.2],[53,30.4]],hx:`<path d="M42 8Q43 3.6 48 2.7Q47 7 42 8" fill="#4c7849"/><path d="M42 8l3.2-2.7" stroke="#b7bc61" stroke-width=".51"/>`,
    skin:SK.t,hc:'#2b2420',style:'short',hat:'bucket',hatc:'#a3936a',top:{k:'shirt',c:'#8a8a5a',sl:'rolled'},
    layer:{k:'vest',c:'#6a6a42',hem:41,pockets:1},bot:{k:'pants',c:'#5a5a3a'},shoe:{k:'boot',c:'#5a4030'},acc:'binoculars',
    under:`<path d="M55 50L64.4 18" stroke="#7a5a36" stroke-width="1.4" stroke-linecap="round"/><circle cx="64.8" cy="14.6" r="6" fill="#cfe4ec" opacity=".55" stroke="#7a9aaa" stroke-width="1"/><path d="M60.4 12q4.4 2.6 8.8 0M60.4 17.2q4.4 -2.6 8.8 0" stroke="#9ab2c4" stroke-width=".55" fill="none"/><g transform="translate(20,53)"><ellipse rx="3" ry="2.4" fill="#7a5a3a"/><circle cx="-2.6" cy="-2.6" r="1" fill="#7a5a3a"/><circle cx="0" cy="-3.4" r="1" fill="#7a5a3a"/><circle cx="2.6" cy="-2.6" r="1" fill="#7a5a3a"/></g>`},
  volcano:{extent:[6,60],lean:-3,tilt:5,focus:true,feet:[33.2,47.4],hands:[[34,35.5],[50.8,35]],elbows:[[26.7,30],[54,32]],hx:`<circle cx="40" cy="6.2" r="2.25" fill="#3b3d4b"/><path d="M38.5 7.1L40 5l1.5 2.1Z" fill="#ff9157"/>`,tdetail:`<path d="M40 22V41" stroke="#8d94a6" stroke-width=".72"/>`,
    skin:SK.l,hc:'#2b2420',style:'bob',hat:'hardhat',hatc:'#f2c14e',top:{k:'tee',c:'#3a3a46'},layer:{k:'jacket',c:'#3a3a46',hem:42,v:24},
    bot:{k:'pants',c:'#4a4a55'},shoe:{k:'boot',c:'#3b3028'},acc:'tablet',
    bx:`<path d="M${40-6.2} 29.2H38.4M41.6 29.2H${40+6.2}M${40-6} 35.6H38.4M41.6 35.6H${40+6}" stroke="#e86f4e" stroke-width="1.6"/>`,
    under:`<g transform="translate(20 47)"><path d="M-12 10L-8 6L-4-6H4L9 6L13 10Z" fill="#705447"/><path d="M-12 10L-8 6L-4-6H3L-4 10Z" fill="#a16e4d"/><path d="M-4-6H4L6-1L3-3L2 3L0-1L-4 5L-3-2L-5-3Z" fill="#e95b39"/><path d="M-3-5l5 .2M0-3L-1 0" stroke="#ffb84e" stroke-width="1.15"/>
      <path d="M-2-9Q1-12-5-14M2-9Q8-11 4-16M0-10Q-1-14 1-16" fill="none" stroke="#dc633e" stroke-width="1.6"/><path d="M-6-18l-.5-.6M8-16l1-.3M-3-21v-.6" stroke="#f5a43e" stroke-width="1.62"/></g>`},
  consort:{extent:[15,62],lean:3,tilt:-8,high:true,feet:[36,44],leftGrip:true,elbows:[[26,31.6],[55,30]],tdetail:`<path d="M37.6 22.4Q45 22.6 46 29V51H48M32 52H49" fill="none" stroke="#efbd67" stroke-width=".8"/><path d="M31 53Q40 54.6 49 53" stroke="#efbd67" stroke-width=".77" fill="none"/><path d="M39 26l1.5-1.2 1.4 1.2-1.4 1.2Z" fill="#f5c982"/>`,belt:'#71335a',trim:'#efbd67',
    build:'f',skin:SK.l,hc:'#1f1a22',style:'bun',top:{k:'robe',c:'#a3589a',sl:'wide',collar:'mandarin',trim:'#f2c14e',hemw:9.8,pat:'floral',band:'#7d3f76'},
    shoe:{k:'pot',c:'#7d3f76'},acc:'hourglass',hands:[[30.6,35.7],[51.7,33.4]],
    hx:`<path d="M28 7Q27 2 32 1.4L40 3L48 1.4Q53 2 52 7Q45 6 40 8Q35 6 28 7" fill="#302236" stroke="#261932" stroke-width=".48"/>
      <path d="M28 5.8Q35 4.6 40 7Q45 4.6 52 5.8M48 7v9M50 6v7" stroke="#dea64f" stroke-width=".59" fill="none"/>
      <path d="M48 15.2v3.2M50 12.6v3" stroke="#c44039" stroke-width="1.33"/>
      <path d="M33 13.8v2.4M47 13.8v2.4" stroke="#e2b255" stroke-width=".72"/>
      <circle cx="33" cy="16.6" r=".88" fill="#db6965"/><circle cx="47" cy="16.6" r=".88" fill="#db6965"/>
      <g fill="#eb8a9b"><path d="M40 3C37-1 35 4 38 5Q35 8 40 7Q45 8 42 5C45 4 43-1 40 3"/>
      <circle cx="32.4" cy="4.2" r="1.46"/><circle cx="47.6" cy="4.2" r="1.46"/></g>
      <circle cx="40" cy="4.8" r="1.33" fill="#ffdd7d"/><path d="M30 4h.1M34.7 4h.1M45 4h.1M50 4h.1" stroke="#e2b255" stroke-width="1.07"/>`,
    front:`<g transform="translate(30.6 35.7) rotate(-26)">
      <path d="M0 0L-10-10Q0-18 10-10Z" fill="#ffe6df" stroke="#bd6063" stroke-width=".57"/>
      <path d="M-9-9Q0-16 9-9" stroke="#e48985" stroke-width="1.4" fill="none"/>
      <path d="M0 1L-9-9M0 1L-5-11M0 1V-12M0 1L5-11M0 1L9-9" stroke="#d59d70" stroke-width=".65"/>
      <path d="M-4-7Q0-10 5-8" stroke="#9c5853" stroke-width=".64" fill="none"/><circle cy="-8" r="1.7" fill="#db7283"/><circle cx="3" cy="-9" r="1.14" fill="#cc506b"/></g>`},
  // 熊師傅的全身動作獨立繪製，臉與頭像沿用同一份造型。
  kungfu:{extent:[9,73],skin:SK.m,hc:'#3e3832',style:'buzz',hat:'band',hatc:'#c8453a',focus:true,
    mustache:'#3e3832',beard:'#3e3832',top:{k:'tang',c:'#262a3a',cuff:'#c8453a'},
    hx:`<path d="M34 8.7Q28 8 24 11.6Q29 12.4 34 10.4ZM34 10Q29 11.4 26 15.4Q31 14.8 34 12" fill="#c8453a"/>
      <circle cx="40" cy="8.35" r="1.13" fill="#f2c14e"/><path d="M39.4 8.35h1.2M40 7.75v1.2" stroke="#a8322a" stroke-width=".51"/>`},
};
// 事件、能力與雙人卡的插畫空間較窄，按兩側道具的範圍縮放，保留腳底基準線。
function sceneFigure(p, left, right, baseline, maxScale){
  const [minX,maxX]=p.extent||[16,64];
  const scale=Math.min(maxScale,(right-left)/(maxX-minX));
  const center=(left+right)/2-40*scale;
  const x=Math.max(left-minX*scale,Math.min(center,right-maxX*scale));
  return `<g transform="translate(${r1(x)} ${r1(baseline-60*scale)}) scale(${scale})">${p.art}</g>`;
}
function figHeadTransform(o){
  return `rotate(${o.tilt||0} 40 17) translate(40 19.1) scale(1.16 ${o.high ? .98 : 1.04}) translate(-40 -19.25)`;
}
// 圓形頭像只畫到肩，不讓背包、舉高的手與道具遮住五官。
function figBust(o){
  const sk=o.skin||SK.l, c=o.layer?.c||o.top.c, head=figHeadTransform(o);
  return `<g stroke-linecap="round" stroke-linejoin="round">
    <g transform="${head}">${figHairBack(o)}</g>
    <path d="M38 16h4v6h-4Z" fill="${shade(sk,.1)}"/>
    <path d="M29 27Q29 20.4 37.5 20Q40 23 42.5 20Q51 20.4 51 27Z" fill="${c}"/>
    <path d="M35 20.6L38 24L40 22L42 24L45 20.6" stroke="${o.top.cuff||tint(c,.55)}" stroke-width="1" fill="none"/>
    <g transform="${head}">${headSVG(o,sk)}</g></g>`;
}
for(const [key,model] of Object.entries(FIG)){
  const p=PEOPLE[key];
  if(!p) continue;
  if(key!=='kungfu') p.art=figure(model);
  p.bust=figBust(model);
  p.extent=model.extent;
  p.crop='28 0 24 24';
  p.pcrop=[29,0,22,22];
}
PEOPLE.w_couple.art = `<g transform="translate(-12,3) scale(.94)">${figure({build:'f',skin:SK.l,hc:'#3b2a1a',style:'ponytail',mouth:'open',
    top:{k:'blouse',c:'#e98aa0',sl:'short',pat:'floral'},bot:{k:'skirt',c:'#8a5a7a'},shoe:{k:'shoe',c:'#c45a78'},pose:'hips',focus:true,tilt:6})}</g>`
  + `<g transform="translate(22,4) scale(.92)">${figure({skin:SK.m,hc:'#2b2420',style:'short',top:{k:'shirt',c:'#5b86c0',sl:'rolled'},bot:{k:'pants',c:'#3a3f47'},shoe:{k:'sneaker',c:'#3a6396'},
    pose:'hips',focus:true,mouth:'frown',tilt:-6})}</g>`
  + `<g transform="translate(40,18)"><path d="M-1 5Q-9 -2 -6 -7Q-3 -10 0 -6L-1.6 -2L1.4 -4L-.6 0L1.8 1.4Z" fill="#e0607a"/><path d="M1 5Q9 -2 6 -7Q3 -10 0 -6L1.4 -4L-.6 0L1.8 1.4Z" fill="#c8455e"/></g>`
  + `<path d="M15.4 6.2q1.8 0 1.8 -1.8M18.8 4.4q0 1.8 1.8 1.8M20.6 7.8q-1.8 0 -1.8 1.8M17.2 9.6q0 -1.8 -1.8 -1.8M59.4 5.2q1.8 0 1.8 -1.8M62.8 3.4q0 1.8 1.8 1.8M64.6 6.8q-1.8 0 -1.8 1.8M61.2 8.6q0 -1.8 -1.8 -1.8" stroke="#d6403a" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;

// 阿奇的頭和領巾共用同一個支點，行李箱在左、尾巴在右。
const catHead=`<g transform="rotate(-6 40 23)" stroke-linejoin="round" stroke-linecap="round">
  <path d="M28 16Q26.1 8 27 3Q31 3 36 8Q40 7 44 8Q50 2.6 53 3Q53.9 9 52 16Q55 29 40 29Q25 29 28 16" fill="#f2a34c" stroke="#bc692e" stroke-width=".64"/>
  <path d="M29 6L33 9Q30.6 10 29.8 12ZM51 6L47 9Q49.4 10 50.2 12Z" fill="#ee8973"/>
  <path d="M29 22Q29 18 34 19Q38 20 40 16Q42 20 46 19Q51 18 51 22Q50 28.8 40 28.8Q30 28.8 29 22" fill="#fff3db"/>
  <path d="M35 8.5l2 4-4-3.4ZM38.6 7.8L40 13l1.4-5.2ZM45 8.5L43 12.5l4-3.4ZM28 15l4 1.9-4.4.5ZM52 15l-4 1.9 4.4.5Z" fill="#b65b2e"/>
  ${[35.2,44.8].map(x=>`<g class="eye"><ellipse cx="${x}" cy="17.1" rx="1.74" ry="2.25" fill="#402c29"/><circle cx="${x-.52}" cy="16.3" r=".61" fill="#fff"/><circle cx="${x+.38}" cy="18.3" r=".32" fill="#f9be55"/></g>`).join('')}
  <path d="M38.6 20Q40 19.4 41.4 20Q40 22.6 38.6 20" fill="#c56a5b"/>
  <path d="M40 21.2Q39 23.6 37 22M40 21.2Q41 23.6 43 22" stroke="#703b30" stroke-width=".72" fill="none"/>
  <path d="M34 21.8L25 20.7M34 23L25 24.5M46 21.8L55 20.7M46 23L55 24.5" stroke="#87563e" stroke-width=".51"/>
  <path d="M31 20l1 .2M48 20.2l1-.2" stroke="#f18571" stroke-width="1.7" opacity=".66"/></g>`;
PEOPLE.cat.bust=catHead;
PEOPLE.cat.extent=[11,67];
PEOPLE.cat.art=`<g stroke-linejoin="round" stroke-linecap="round">
  <ellipse cx="37" cy="58.2" rx="22.6" ry="1.48" fill="#75442d" opacity=".13"/>
  <path d="M46 55Q63 56 59 41Q56 29 63 30" stroke="#d67b34" stroke-width="6.1" fill="none"/>
  <path d="M47 55Q63 56 59 41Q56 29 63 30" stroke="#f9af55" stroke-width="5" fill="none"/>
  <path d="M54 51l2 3M57.7 46l4 .4M56.8 39l4-1M56 34l4 .9" stroke="#cd6e35" stroke-width="1.9"/>
  <path d="M29 55C25 49 30 46 31 41Q31 29 37 25H43Q50 30 49 40C50 46 56 50 50 56Q40 61 29 55Z" fill="#ed9742" stroke="#c47535" stroke-width=".64"/>
  <path d="M34 31Q40 34 46 31Q42 41 46 50Q40 56 34 50Q38 41 34 31" fill="#fff2d8"/>
  <path d="M29 49l3-1M29 52l2-.5M48 48l3 .9M49 51l2 .7" stroke="#bc612a" stroke-width="1.32"/>
  <path d="M34 41l2 14M46 41l-2 14" stroke="#f8ae54" stroke-width="5.3"/>
  <path d="M32 45l2-.3M46 45l2 .3" stroke="#ca7134" stroke-width="1.37"/>
  ${[36,44].map(x=>`<ellipse cx="${x}" cy="56.3" rx="3.59" ry="2.5" fill="#fff3dc" stroke="#daa46b" stroke-width=".54"/><path d="M${x-1} 57v1.3m2-1.3v1.3" stroke="#c69156" stroke-width=".5"/>`).join('')}
  <path d="M32 27L23 26L31 31L24 34Q30 35 34 31L40 36L48 30V26Z" fill="#c8453a"/>
  <path d="M32 28Q40 33 48 28" stroke="#f57650" stroke-width="2" fill="none"/>
  <circle cx="40" cy="33.6" r="2.62" fill="#fac648" stroke="#a9542a" stroke-width=".54"/><path d="M39 32.6h.8" stroke="#fff2c6" stroke-width=".8"/><path d="M40 34v1.8" stroke="#925437" stroke-width=".85"/>
  ${catHead}
  <g transform="translate(21 50) rotate(-6)">
    <path d="M-3-6V-10H3V-6M-5 6v2M5 6v2" fill="none" stroke="#363947" stroke-width="1.96"/>
    <rect x="-8.1" y="-7.2" width="16.2" height="14" rx="2.2" fill="#4e86a6" stroke="#365779" stroke-width=".8"/>
    <path d="M-5-7V6M5-7V6" stroke="#90bdd0" stroke-width="1.3"/>
    <rect x="-3.6" y="-5" width="5.8" height="4" rx=".68" fill="#fbe5a8" transform="rotate(12)"/><circle cx="2" cy="3" r="1.85" fill="#e1816c"/>
  </g></g>`;
if(typeof ABIL!=='undefined' && ABIL.cat_squeeze) ABIL.cat_squeeze.fig = `<g transform="translate(8,6) scale(.86)">${PEOPLE.cat.art}</g>`;
// 頭像與棋子的取景：一般人物取頭肩；貓與情侶另外取景
PEOPLE.cat.crop='23 -1 34 34'; PEOPLE.cat.pcrop=[23,-1,34,34];
PEOPLE.w_couple.crop='19 -3 44 44'; PEOPLE.w_couple.pcrop=[14,-4,52,52];
/* 熊師傅・功夫大師（示範樣板重做）：弓步站姿、左掌格擋木人樁臂、右拳抱腰，
   唐裝盤扣＋熊掌徽、紅腰帶飄尾、完整木人樁（三臂一腿＋木紋＋底座）。 */
PEOPLE.kungfu.art = `
<defs><linearGradient id="kfRobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d4257"/><stop offset=".45" stop-color="#262a3a"/><stop offset="1" stop-color="#171a26"/></linearGradient>
<linearGradient id="kfWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c08b4e"/><stop offset=".5" stop-color="#a8763e"/><stop offset="1" stop-color="#7d5527"/></linearGradient></defs>
<ellipse cx="40" cy="58.6" rx="30" ry="2.2" fill="#3b2a1a" opacity=".14"/>
<!-- 木人樁 -->
<g>
<path d="M58.5 56.5L63 50L67.5 56.5L65.4 56.5L63 53.4L60.6 56.5Z" fill="#6e4a24"/>
<path d="M59.6 17.5Q63 15.4 66.4 17.5L65.6 52Q63 53.4 60.4 52Z" fill="url(#kfWood)"/>
<ellipse cx="63" cy="17.4" rx="3.4" ry="1.5" fill="#d9ab6e"/><ellipse cx="63" cy="17.4" rx="1.9" ry=".85" fill="none" stroke="#a8763e" stroke-width=".5"/>
<path d="M61.4 21Q60.8 34 61.6 49M64.6 21Q65.2 34 64.4 49" stroke="#7d5527" stroke-width=".55" fill="none" opacity=".65"/>
<path d="M61 26.4L52.6 29.6Q51.4 30 51.9 31.2Q52.3 32.2 53.6 31.8L61.2 29.4Z" fill="#b07f42"/>
<path d="M65 24.6L71.4 27.4Q72.6 27.9 72.1 29Q71.7 30 70.4 29.6L64.8 27.6Z" fill="#b07f42"/>
<path d="M61.2 35.4L54.8 37.2Q53.7 37.5 54.1 38.6Q54.4 39.5 55.6 39.2L61.4 38Z" fill="#a8763e"/>
<path d="M62 44.6L56.4 51.4Q55.6 52.4 56.6 53.1Q57.5 53.7 58.4 52.7L63.4 46.8Z" fill="#96682f"/>
<circle cx="63" cy="31.6" r="1.05" fill="#7d5527"/><circle cx="63" cy="31.6" r=".5" fill="#d9ab6e"/>
<path d="M60.4 40.6Q63 41.6 65.6 40.6" stroke="#c8453a" stroke-width="1.1" fill="none"/>
</g>
<!-- 動作弧線 -->
<path d="M13 26q-4.4 8 .4 16M17.6 24q-3.6 7.4.2 14.4" stroke="#c9a876" stroke-width="1.15" fill="none" stroke-linecap="round" opacity=".75"/>
<!-- 腿：弓步寬褲＋綁腿＋布鞋 -->
<path d="M31 41Q25 46 21.3 56.9L26.9 57.6L35.7 44.6Z" fill="#1d2030"/>
<path d="M42 42.4Q49 48 50.85 58L45.4 58.4L37.4 45.4Z" fill="#232636"/>
<path d="M23.3 52l5.4 1.6M43.2 54.8l5.9-1.4" stroke="#c8453a" stroke-width="1.5"/>
<path d="M18 57.2q4.6-2.2 9.2-.8l.6 1.9q-4.6 1-9.6-.2z" fill="#2b2b33"/><path d="M19.4 58.2q4.4 1 8.4.1" stroke="#f2efe6" stroke-width="1"/>
<path d="M44.2 57.2q5-2 9.2.5l-.4 1.7q-4 .4-9-.7z" fill="#2b2b33"/><path d="M43 58.6q3.8 1.2 7.6.9" stroke="#f2efe6" stroke-width="1"/>
<!-- 紅腰帶飄尾 -->
<path d="M28.6 37.4Q21 36.8 17.4 40.2Q21.6 41.8 27.8 40.8Z" fill="#c8453a"/>
<path d="M28.8 39.8Q22.6 41.6 19.6 45.8Q24.4 45.2 28.6 42.4Z" fill="#a8322a"/>
<!-- 唐裝上身 -->
<path d="M37 19.6Q28.4 20.2 27.2 27L26.2 43.4Q37 46 47.8 43.4L46.8 27Q45.6 20.2 37 19.6Z" fill="url(#kfRobe)"/>
<path d="M30.4 25Q29.6 34 30.2 42.6M43.8 25Q44.6 34 44 42.6" stroke="#10131e" stroke-width=".65" fill="none" opacity=".55"/>
<path d="M32.6 24.6Q32 33 32.6 42" stroke="#fff" stroke-width=".55" fill="none" opacity=".22"/>
<!-- 立領＋門襟盤扣 -->
<path d="M33.2 19.4Q37 21 40.8 19.4L40.4 22.6Q37 24 33.6 22.6Z" fill="#171a26"/>
<path d="M33.4 20.6Q37 22.1 40.6 20.6" stroke="#c8453a" stroke-width=".8" fill="none"/>
<path d="M37 22.8V43.6" stroke="#f2efe6" stroke-width=".65" opacity=".85"/>
${[25.6,29.6,33.6].map(y=>`<path d="M34.6 ${y}h4.8" stroke="#f2efe6" stroke-width="1.15" stroke-linecap="round"/><circle cx="37" cy="${y}" r=".95" fill="#c8453a"/><circle cx="36.7" cy="${y-.3}" r=".3" fill="#fff" opacity=".8"/>`).join('')}
<!-- 熊掌徽 -->
<circle cx="32.2" cy="27.4" r="3" fill="#c8453a"/><circle cx="32.2" cy="27.4" r="3" fill="none" stroke="#f2c14e" stroke-width=".6"/>
<g fill="#fbf6ea"><ellipse cx="32.2" cy="28.4" rx="1.2" ry="1"/><circle cx="30.6" cy="26.5" r=".52"/><circle cx="32.2" cy="26" r=".55"/><circle cx="33.8" cy="26.5" r=".52"/></g>
<!-- 腰帶 -->
<path d="M26.6 37.2Q37 39.2 47.4 37.2L47.6 40.6Q37 42.6 26.4 40.6Z" fill="#c8453a"/>
<path d="M26.8 38.2Q37 40.1 47.2 38.2" stroke="#f2c14e" stroke-width=".6" fill="none" opacity=".8"/>
<rect x="28.2" y="37.6" width="3.6" height="3" rx="1" fill="#a8322a"/><path d="M28.9 38.6h2.2" stroke="#f2c14e" stroke-width=".55"/>
<!-- 右臂抱拳於腰 -->
<path d="M28.6 22.6Q21.8 26 21.4 33.4L26.8 35Q27.4 29.6 30.4 25.6Z" fill="#202434"/>
<path d="M21.6 32.6Q24.2 34 26.8 34.2" stroke="#f2efe6" stroke-width="1.3" fill="none"/>
<circle cx="24.6" cy="36.8" r="2.7" fill="#f0c49c"/><path d="M22.6 35.6h4M22.4 37.8h4.2" stroke="#d9a878" stroke-width=".75"/>
<!-- 左臂格擋：掌心接觸木人樁臂 -->
<path d="M45.4 22.8Q51.6 24.6 53.4 29.4L48.8 32.2Q46.4 28.4 43.6 26.2Z" fill="#202434"/>
<path d="M52.8 28.8Q51 30.8 49 31.6" stroke="#f2efe6" stroke-width="1.3" fill="none"/>
<path d="M52.4 27.6q3.4-.6 4.2 1.8q.6 2.4-1.8 3.4q-2.8 1-4.2-1.2q-1.2-2.6 1.8-4z" fill="#f0c49c"/>
<path d="M53.4 28.4q1.6.2 2.4 1.2M53 30.4q1.8.4 2.8-.2" stroke="#d9a878" stroke-width=".6" fill="none"/>
<path d="M57.8 26.4l1.6-1.6M58.4 33l1.6 1.4" stroke="#f2c14e" stroke-width=".9" stroke-linecap="round"/>
<!-- 頭 -->
<path d="M35.4 16.4h3.2l.3 4.2q-1.9 1-3.8 0z" fill="#e0aa7e"/>
<g transform="translate(37 18.9) scale(1.15 1.03) translate(-40 -19.25)" stroke-linecap="round" stroke-linejoin="round">${headSVG(FIG.kungfu,SK.m)}</g>`;
