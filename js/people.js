'use strict';
/* 台灣道 — 角色造型（修長身形・長衣梯形剪影・微側臉極簡五官・服裝大色塊辨識身分）
   借鑑東海道式人物美感原則，全部原創程序化繪製，台灣在地題材。
   人物站在淡色圓前，頭小頸長，臉只留一兩筆，靠髮型/帽子/服裝/標誌配件辨識。 */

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
function figHair0(st, hc){
  const dk = hc ? shade(hc,.18) : '#000';
  switch(st){
    case 'long': return `<path d="M34.6 12Q33.8 4.6 40 4.2Q46.2 4.6 45.4 12L47 34Q45.6 36.4 43.8 34.6L43.6 13.6Q42 10.2 40 10Q38 10.2 36.4 13.6L36.2 34.6Q34.4 36.4 33 34Z" fill="${hc}"/><path d="M35.4 14Q34.8 24 35.6 32M44.6 14Q45.2 24 44.4 32" stroke="${dk}" stroke-width=".55" fill="none" opacity=".6"/>`;
    case 'bob': return `<path d="M34.4 13Q34 4.8 40 4.4Q46 4.8 45.6 13L46.2 20.6Q44.8 22 43.6 20.4L43.4 12.6Q42 10 40 9.9Q38 10 36.6 12.6L36.4 20.4Q35.2 22 33.8 20.6Z" fill="${hc}"/>`;
    case 'ponytail': return `<path d="M45.2 6.4Q51.4 7.4 50.6 17Q50.2 24 47.8 27.4Q46.6 18 44.6 10Z" fill="${hc}"/><path d="M34.8 11Q35.2 4.8 40 4.6Q44.8 4.8 45.2 11Q42.6 8.8 40 9Q37.2 8.8 34.8 11Z" fill="${hc}" stroke="${dk}" stroke-width=".35"/><circle cx="45.4" cy="6.8" r="1.25" fill="#d65a4e"/>`;
    case 'bun': return `<circle cx="40" cy="3.6" r="2.9" fill="${hc}"/><path d="M34.8 11.2Q35.2 4.8 40 4.6Q44.8 4.8 45.2 11.2Q42.4 9 40 9.2Q37.4 9 34.8 11.2Z" fill="${hc}"/>`;
    case 'curly': { let s=''; for(let a=180;a<=360;a+=24){ const r=a*Math.PI/180; s+=`<circle cx="${(40+Math.cos(r)*5).toFixed(1)}" cy="${(9.9+Math.sin(r)*5.2).toFixed(1)}" r="2.7" fill="${hc}"/>`; } return s; }
    case 'messy': return `<path d="M34.6 11.6L35.4 6.8L37.4 8.6L38.6 4.6L40.6 7.6L42.8 4.8L43.8 8.2L45.6 6.6L45.4 11.6Q42.8 9.4 40 9.6Q37 9.4 34.6 11.6Z" fill="${hc}"/>`;
    case 'buzz': return `<path d="M34.9 10.8Q35.4 5.2 40 5Q44.6 5.2 45.1 10.8Q42.6 9 40 9.1Q37.2 9 34.9 10.8Z" fill="${hc}" stroke="${dk}" stroke-width=".35"/>`;
    case 'bald': return `<path d="M34.8 13.8Q34.5 9.4 36.2 7.2Q35.7 10.4 36 13.8Z" fill="${hc}"/><path d="M45.2 13.8Q45.5 9.4 43.8 7.2Q44.3 10.4 44 13.8Z" fill="${hc}"/>`;
    case 'short': return `<path d="M34.6 11.8Q34.8 4.8 40 4.5Q45.2 4.8 45.4 11.8Q43.4 9.2 40.6 9.3Q36.8 9.4 34.6 11.8Z" fill="${hc}"/><path d="M36.4 7.2Q39.4 5.6 42.8 6.6" stroke="#fff" stroke-width=".8" fill="none" opacity=".22" stroke-linecap="round"/>`;
    default: return '';
  }
}
function figHair(st, hc){
  const base = figHair0(st, hc);
  if(!base || st==='bald') return base;
  return base + `<path d="M36.6 7.4Q39.4 5.4 43 6.6" stroke="#fff" stroke-width=".9" fill="none" opacity=".3" stroke-linecap="round"/><path d="M35.6 10.6Q38.4 8.4 42.8 9.2" stroke="${shade(hc,.25)}" stroke-width=".5" fill="none" opacity=".55"/>`;
}
function figHat(hat, c){
  switch(hat){
    case 'cap': return `<path d="M34.6 10.2Q35.2 4.6 40 4.4Q44.8 4.6 45.4 10.2Q40 8.8 34.6 10.2Z" fill="${c}"/><ellipse cx="40" cy="10.7" rx="7" ry="1.5" fill="${shade(c,.16)}"/><path d="M40 4.6Q39.6 6.8 39.8 9.2M36.8 5.4Q36.9 7.4 37.5 9.4M43.2 5.4Q43.1 7.4 42.5 9.4" stroke="${shade(c,.22)}" stroke-width=".45" fill="none" opacity=".7"/><circle cx="40" cy="4.5" r=".75" fill="${shade(c,.2)}"/>`;
    case 'helmet': return `<path d="M34.2 10.6Q34.4 3.8 40 3.6Q45.6 3.8 45.8 10.6Q40 9.2 34.2 10.6Z" fill="${c}"/><path d="M37.4 4.4Q36.8 6.8 37 9.4M42.6 4.4Q43.2 6.8 43 9.4" stroke="#fff" stroke-width="1" fill="none" opacity=".65"/><path d="M34.8 11Q34.5 14.6 35.6 17M45.2 11Q45.5 14.6 44.4 17" stroke="#3b2a1a" stroke-width=".6" fill="none"/>`;
    case 'straw': return `<path d="M27.5 11.6L40 3.4L52.5 11.6Q40 14.4 27.5 11.6Z" fill="#e3cf9e"/><path d="M32.4 9.6L40 4.4M47.6 9.6L40 4.4M36.4 10.8L40 4.6M43.6 10.8L40 4.6" stroke="#c9ab6e" stroke-width=".45"/><path d="M35.6 9.2Q40 10.4 44.4 9.2" stroke="#c0392b" stroke-width=".9" fill="none"/><path d="M31 10.9Q40 12.9 49 10.9M34.4 9.4Q40 11 45.6 9.4" stroke="#c9ab6e" stroke-width=".4" fill="none" opacity=".8"/>`;
    case 'bucket': return `<path d="M35 10.2Q35.4 4.8 40 4.6Q44.6 4.8 45 10.2Z" fill="${c}"/><path d="M32.8 10.2Q40 11.4 47.2 10.2L46.8 11.5Q40 12.5 33.2 11.5Z" fill="${shade(c,.14)}"/><path d="M35.2 8.4Q40 9.6 44.8 8.4" stroke="${shade(c,.28)}" stroke-width="1.1" fill="none"/>`;
    case 'beret': return `<ellipse cx="40.6" cy="6.2" rx="6.4" ry="2.5" fill="${c}"/><circle cx="40.6" cy="4" r=".8" fill="${shade(c,.2)}"/><path d="M35.4 6Q40.4 4.4 45.8 5.8" stroke="#fff" stroke-width=".7" fill="none" opacity=".3"/>`;
    case 'band': return `<path d="M34.7 8.6Q40 6.6 45.3 8.6L45.2 10.4Q40 8.6 34.8 10.4Z" fill="${c}"/><path d="M37.6 8.1l.9.9l-.9.9l-.9-.9zM42.4 8.1l.9.9l-.9.9l-.9-.9z" fill="#fbf6ea" opacity=".9"/>`;
    case 'hardhat': return `<path d="M34.4 10.4Q34.8 4.4 40 4.2Q45.2 4.4 45.6 10.4Z" fill="${c}"/><path d="M32.8 10.4Q40 11.4 47.2 10.4L47 11.6Q40 12.4 33 11.6Z" fill="${shade(c,.12)}"/><rect x="38.8" y="4" width="2.4" height="5" rx="1" fill="${shade(c,.1)}"/>`;
    default: return '';
  }
}
const FIG_ACC = {
  camera:`<g transform="translate(40,36)"><rect x="-6.4" y="-4.4" width="12.8" height="8.8" rx="1.6" fill="#2f2f33"/><circle r="2.9" fill="#7fa6c4" stroke="#1d1d20" stroke-width=".8"/><circle cx="-.9" cy="-.9" r=".8" fill="#fff" opacity=".85"/><rect x="3.4" y="-3.4" width="2.2" height="1.4" fill="#d9d9d9"/></g>`,
  phone:`<g transform="translate(52.5,37) rotate(-8)"><rect x="-3.4" y="-6.4" width="6.8" height="12.8" rx="1.4" fill="#2f2f33"/><rect x="-2.7" y="-5.4" width="5.4" height="10" rx=".8" fill="#fbe9d0"/><circle cy="-.6" r="1.5" fill="#e58aa0"/></g>`,
  megaphone:`<g transform="translate(50,30) rotate(-12)"><path d="M-2 -2.4L8 -6.4L8 6.4L-2 2.4Z" fill="#f6f4ee" stroke="#c8453a" stroke-width=".9"/><rect x="-5" y="-2.4" width="3.4" height="4.8" rx=".8" fill="#c8453a"/><path d="M11 -4q2.4 4 0 8" stroke="#c8453a" stroke-width=".9" fill="none"/></g>`,
  cup:`<g transform="translate(52,38)"><path d="M-3.6 -3.4h7.2l-.9 7h-5.4z" fill="#c99a5c"/><path d="M-3.6 -3.4h7.2" stroke="#8a6a3a" stroke-width="1"/><path d="M-1.6 -6q-1 -1.8 0 -3.4M1.6 -6q-1 -1.8 0 -3.4" stroke="#c9d3d8" stroke-width=".8" fill="none" stroke-linecap="round"/></g>`,
  book:`<g transform="translate(40,37) rotate(-5)"><rect x="-6.4" y="-4.6" width="12.8" height="9.2" rx=".8" fill="#3f6e8c"/><rect x="-5.4" y="-3.8" width="10.8" height="7.6" fill="#f4efe4"/><path d="M0 -3.8V3.8" stroke="#3f6e8c" stroke-width=".7"/><path d="M-4 -1.6h2.8M-4 .6h2.8M1.4 -1.6h2.8M1.4 .6h2.8" stroke="#c9bfa9" stroke-width=".55"/></g>`,
  incense:`<path d="M41.5 33L47 19M42.8 33.4L49.6 20.4M40.4 33.2L44.6 19.6" stroke="#b9493f" stroke-width=".75" stroke-linecap="round"/><circle cx="47" cy="18.6" r=".8" fill="#f2a43a"/><circle cx="49.6" cy="20" r=".8" fill="#f2a43a"/><circle cx="44.6" cy="19.2" r=".8" fill="#f2a43a"/><path d="M47.6 15.4q-1.6 -2.4 0 -4.8M50.4 17q-1.6 -2.4 0 -4.8" stroke="#c9c3d6" stroke-width=".8" fill="none"/>`,
  guitar:`<g transform="translate(38,42) rotate(-24)"><ellipse cx="-6" cy="2" rx="8.4" ry="6.4" fill="#c98a4a"/><ellipse cx="-8" cy="1" rx="5" ry="4.4" fill="#d99a55"/><circle cx="-6.4" cy="1.4" r="2" fill="#5a3a1a"/><path d="M0 -1.4L17 -7" stroke="#7a4a26" stroke-width="2.6" stroke-linecap="round"/><rect x="16" y="-9.4" width="4.4" height="3.4" rx=".8" fill="#5a3a1a" transform="rotate(-18 18 -7.7)"/></g>`,
  briefcase:`<g transform="translate(53,44)"><rect x="-6.4" y="-4" width="12.8" height="8.6" rx="1.4" fill="#8a5a33"/><path d="M-2.6 -4v-1.8h5.2V-4" stroke="#5a3a1a" stroke-width="1.1" fill="none"/><rect x="-1.1" y="-.6" width="2.2" height="1.7" fill="#e2b84a"/></g>`,
  map:`<g transform="translate(40,37) rotate(-4)"><path d="M-8 -4.6L-2.8 -6L2.8 -4.6L8 -6L8 4.6L2.8 6L-2.8 4.6L-8 6Z" fill="#f4e9cc"/><path d="M-2.8 -6V4.6M2.8 -4.6V6" stroke="#d6c39a" stroke-width=".55"/><path d="M-6 2.4q3.4 -4.4 6.4 -.8t5.4 -3" stroke="#d65a4e" stroke-width=".75" fill="none" stroke-dasharray="1.2 .9"/><circle cx="5.4" cy="-2.8" r="1.1" fill="#d65a4e"/></g>`,
  staff:`<path d="M53.5 16L50.5 56" stroke="#7a5a36" stroke-width="1.7" stroke-linecap="round"/><circle cx="53.7" cy="15" r="1.5" fill="#5a4030"/>`,
  fish:`<g transform="translate(40,38) rotate(-8)"><path d="M-11 0Q-5 -5.4 3.6 -3L10.4 -6.6L8.8 0L10.4 6.6L3.6 3Q-5 5.4 -11 0Z" fill="#8fb8d4"/><circle cx="-7.4" cy="-1" r=".9" fill="#2b2420"/><path d="M-3.6 -2.4q1.6 2.4 0 4.8" stroke="#6f9cbd" stroke-width=".7" fill="none"/></g>`,
  wheat:`<g transform="translate(52,40) rotate(12)"><path d="M-1.6 12V-6M0 12V-8.6M1.6 12V-6" stroke="#c9a43a" stroke-width=".9"/>${[[-1.6,-6],[0,-8.6],[1.6,-6],[0,-4.6]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1" ry="1.9" fill="#d9b04a"/>`).join('')}<rect x="-3" y="5" width="6" height="1.8" fill="#8a6a3a"/></g>`,
  bag:`<g transform="translate(52.5,42)"><path d="M-5.4 -4.6h10.8l-1 10.4h-8.8z" fill="#fbfaf6"/><path d="M-5.2 -1.6h10.4M-5 1.8h10" stroke="#d6403a" stroke-width="1.5"/><path d="M-3.4 -4.6q0 -4 2.4 -4M3.4 -4.6q0 -4 -2.4 -4" stroke="#ece6da" stroke-width="1.3" fill="none"/></g>`,
  envelope:`<g transform="translate(52,38) rotate(9)"><rect x="-4.4" y="-6.4" width="8.8" height="12.8" rx=".8" fill="#d6403a"/><circle cy=".4" r="2.3" fill="#f2c14e"/></g>`,
  lantern:`<g transform="translate(52.5,40)"><circle r="7.6" fill="#f2b33d" opacity=".22"/><path d="M-3.2 -5h6.4l1.3 2.4v5.2L3.2 5h-6.4l-1.3 -2.4V-2.6z" fill="#f2b33d"/><path d="M-4.5 -2.6h9M-4.5 2.6h9" stroke="#c8453a" stroke-width=".9"/><path d="M0 -5v-3.4" stroke="#7a4a26" stroke-width=".7"/></g>`,
  drink:`<g transform="translate(52.5,38)"><path d="M-3.4 -5.4h6.8l-1 10.8h-4.8z" fill="#fbfaf6" opacity=".75" stroke="#ddd5c6" stroke-width=".5"/><path d="M-3 -2.6h6l-.7 7.4h-4.6z" fill="#d6b48a"/><circle cx="-1.2" cy="3.6" r="1" fill="#2d2522"/><circle cx="1.2" cy="3.9" r="1" fill="#2d2522"/><rect x=".8" y="-11" width="1.7" height="9" rx=".8" fill="#e86f7e" transform="rotate(10 1.6 -6.5)"/></g>`,
  wheel:`<g transform="translate(55,46)"><circle r="8.6" fill="none" stroke="#3b3b3b" stroke-width="1.6"/><circle r="1.2" fill="#3b3b3b"/><path d="M0 -8.6V8.6M-8.6 0H8.6M-6 -6L6 6M-6 6L6 -6" stroke="#9a9a9a" stroke-width=".4"/></g>`,
  banner:`<path d="M54 6V56" stroke="#7a4a26" stroke-width="1.3"/><rect x="54.8" y="7" width="8.6" height="24" fill="#f4efe4" stroke="#c8453a" stroke-width=".7"/><path d="M57.2 11.4h3.8M57.2 17h3.8M57.2 22.6h3.8M57.2 28.2h3.8" stroke="#3b2a1a" stroke-width="1.1"/>`,
  spoon:`<g transform="translate(52,36) rotate(16)"><path d="M0 12V-3" stroke="#d9b47a" stroke-width="1.1"/><ellipse cy="-5.6" rx="2.5" ry="3.2" fill="#c98a3a"/><ellipse cx="-.6" cy="-6.4" rx="1" ry="1.6" fill="#e8b06a"/></g>`,
  flag:`<path d="M53 8V56" stroke="#7a4a26" stroke-width="1.3"/><path d="M53.6 8.6L66 13.4L53.6 18.6Z" fill="#c8453a"/><path d="M53.6 8.6L66 13.4L53.6 18.6" fill="none" stroke="#f2c14e" stroke-width=".9"/>`,
  bird:`<g transform="translate(51.5,24)"><ellipse rx="4.4" ry="3" fill="#9a8460"/><ellipse cx="-.6" cy="1" rx="2.9" ry="1.6" fill="#c9b48e"/><circle cx="-3.8" cy="-1.8" r="2.3" fill="#8a9096"/><circle cx="-4.4" cy="-2" r=".95" fill="#fff"/><circle cx="-4.5" cy="-2" r=".48" fill="#2b2420"/><path d="M-6 -1.4l-1.8 .5l1.8 .5z" fill="#6a5a4a"/><path d="M2.6 -.6l5.4 2.6l-1 1.2l-5.6 -2.2z" fill="#6e5a40"/></g>`,
  photo:`<g transform="translate(52,38) rotate(7)"><rect x="-4.6" y="-6" width="9.2" height="12" rx=".8" fill="#fbfaf6" stroke="#d6cfbf" stroke-width=".6"/><circle cy="-2" r="2.2" fill="#e8c39c"/><path d="M-3.4 4.6Q0 .6 3.4 4.6Z" fill="#7a8a9a"/></g>`,
  card:`<g transform="translate(52,38) rotate(8)"><rect x="-4.6" y="-6.4" width="9.2" height="12.8" rx=".8" fill="#fbf6ea" stroke="#c9a43a" stroke-width=".7"/><path d="M0 -3.6l2.2 3h-1.4l1.8 2.6H-2.6l1.8 -2.6h-1.4z" fill="#c9a43a"/></g>`,
  bottle:`<g transform="translate(52.5,38)"><rect x="-3" y="-6" width="6" height="11.6" rx="1.4" fill="#f2a65a"/><rect x="-1.6" y="-8.4" width="3.2" height="2.8" rx=".8" fill="#d65a4e"/><rect x="-3" y="-1.6" width="6" height="3.6" fill="#fbfaf6"/></g>`,
  clipboard:`<g transform="translate(52,38) rotate(5)"><rect x="-4.8" y="-6.6" width="9.6" height="13.2" rx="1" fill="#c9a876"/><rect x="-3.9" y="-5.2" width="7.8" height="10.8" fill="#fbfaf6"/><rect x="-1.8" y="-7.6" width="3.6" height="2.2" rx=".8" fill="#8a8a8a"/><path d="M-2.6 -2.4l1.2 1.2l2.2 -2.4M-2.6 1.2l1.2 1.2l2.2 -2.4" stroke="#5aa04a" stroke-width=".8" fill="none"/><path d="M1.8 -2.2h1.6M1.8 1.4h1.6" stroke="#c9bfa9" stroke-width=".7"/></g>`,
  selfie:`<path d="M51 40L63 15" stroke="#3b3b3b" stroke-width="1.3" stroke-linecap="round"/><rect x="59.4" y="6.4" width="7" height="10" rx="1.4" fill="#f3c6d2" stroke="#3b3b3b" stroke-width=".7" transform="rotate(14 62.9 11.4)"/>`,
  bowl:`<g transform="translate(40,38)"><path d="M-6.4 -2.6h12.8q-.8 6 -6.4 6q-5.6 0 -6.4 -6z" fill="#4a3a2e"/><ellipse cy="-2.6" rx="6.4" ry="1.7" fill="#6b5540"/><circle cx="2.4" cy="-3.4" r="1.1" fill="#e2b84a"/></g>`,
  binoculars:`<g transform="translate(40,33)"><rect x="-6.6" y="-3.6" width="5.4" height="7.6" rx="1.4" fill="#3a3a40"/><rect x="1.2" y="-3.6" width="5.4" height="7.6" rx="1.4" fill="#3a3a40"/><rect x="-1.6" y="-2.6" width="3.2" height="2.2" fill="#2b2b30"/><circle cx="-3.9" cy="2.6" r="1.7" fill="#7fa6c4"/><circle cx="3.9" cy="2.6" r="1.7" fill="#7fa6c4"/></g>`,
  tablet:`<g transform="translate(52,38) rotate(-7)"><rect x="-4.8" y="-6.6" width="9.6" height="13.2" rx="1.2" fill="#2b2b33"/><rect x="-3.9" y="-5.6" width="7.8" height="11.2" rx=".7" fill="#eaf4f6"/><path d="M-3 .6h1.8l1 -2.6l1.4 4.6l1 -2h1.8" stroke="#d65a4e" stroke-width=".85" fill="none"/></g>`,
  hourglass:`<g transform="translate(52.5,39)"><path d="M-3.8 -6h7.6M-3.8 6h7.6" stroke="#c99a4a" stroke-width="1.5" stroke-linecap="round"/><path d="M-3 -5.4Q-3 -1.2 0 0Q3 -1.2 3 -5.4ZM-3 5.4Q-3 1.2 0 0Q3 1.2 3 5.4Z" fill="#fbf2dc" stroke="#c99a4a" stroke-width=".55"/><path d="M-2 -4.4Q0 -2.6 2 -4.4Z M-2.4 4.8Q0 2.4 2.4 4.8Z" fill="#e0a84a"/></g>`,
  shuttlecock:`<g transform="translate(56,17) rotate(18)"><path d="M0 3L-4.4 -5M0 3L-1.6 -6.4M0 3L1.6 -6.4M0 3L4.4 -5" stroke="#d65a4e" stroke-width="1.9" stroke-linecap="round"/><path d="M0 3L1.6 -6.4" stroke="#f2c14e" stroke-width="1.9" stroke-linecap="round"/><ellipse cy="3.8" rx="3" ry="1.5" fill="#d9c58a"/></g>`,
  steering:`<circle cx="40" cy="52" r="11.5" fill="none" stroke="#3b3b3b" stroke-width="2.6"/><path d="M40 52V41M29.6 47.4L40 52L50.4 47.4" stroke="#3b3b3b" stroke-width="1.9"/>`,
};
/* 配件第二層細節：構造線、反光、材質紋理（疊在 FIG_ACC 基礎形上） */
const FIG_ACC_DETAIL = {
  camera:`<circle cx="40" cy="36" r="4.4" fill="none" stroke="#55555e" stroke-width=".8"/><circle cx="40" cy="36" r="1.7" fill="#2c4a63"/><path d="M34.4 33.4h2M43.6 33.4h2M34.4 38.6h11.2" stroke="#55555e" stroke-width=".5"/><path d="M33.8 32.4Q30 27 31.4 22M46.2 32.4Q50 27 48.6 22" stroke="#8a5a3a" stroke-width="1" fill="none"/>`,
  phone:`<path d="M50.6 33.4h3.8M50.4 43.4h4.2" stroke="#d9b48a" stroke-width=".6"/><circle cx="54.8" cy="35" r=".7" fill="#e58aa0"/>`,
  megaphone:`<path d="M56.6 24.6v11.4" stroke="#e8b4ac" stroke-width=".7"/><circle cx="45.6" cy="30" r="1.1" fill="#8a2e26"/>`,
  cup:`<path d="M48.6 36.6h6.8l-.3 2.4h-6.2z" fill="#a87c46"/><path d="M50 34.8q2 -1 4 0" stroke="#f6e3c4" stroke-width=".7" fill="none"/>`,
  book:`<path d="M34.6 34.6h4.4M34.6 39.6h4.4M41 34.6h4.4M41 39.6h4.4" stroke="#e2d6bc" stroke-width=".5"/><rect x="33.8" y="32.6" width="12.4" height="1" fill="#f2c14e" opacity=".8"/>`,
  guitar:`<path d="M31 40.6L52 33.4M31.4 42L52.4 34.8M31.8 43.4L52.8 36.2" stroke="#e8d6b8" stroke-width=".32" opacity=".85"/><rect x="34.6" y="41.4" width="4.6" height="1.3" rx=".5" fill="#5a3a1a" transform="rotate(-19 36.9 42)"/><path d="M27 37.6q-3.4 4.4 0 8.8" stroke="#8a5a2a" stroke-width=".7" fill="none"/>`,
  briefcase:`<path d="M47.2 42.4h11.6M47.2 45.6h11.6" stroke="#6e4423" stroke-width=".55" stroke-dasharray="1.3 .8"/><rect x="48.4" y="40.8" width="1.6" height="1.6" fill="#e2b84a"/><rect x="56" y="40.8" width="1.6" height="1.6" fill="#e2b84a"/>`,
  map:`<path d="M33.4 34.6q2.4 -1.4 4.8 0M41.8 39.6q2.4 -1.4 4.8 0" stroke="#b9d2c9" stroke-width=".7" fill="none"/><path d="M45.4 33.4l.7 1.4l1.5 .2l-1.1 1l.3 1.5l-1.4 -.7l-1.3 .7l.2 -1.5l-1.1 -1l1.5 -.2z" fill="#f2c14e"/>`,
  staff:`<path d="M52.6 24l1.4 .8M52 33l1.4 .8M51.4 42l1.4 .8" stroke="#5a4030" stroke-width=".6"/><path d="M53.2 19.4q2.4 1 2 3.4" stroke="#c8453a" stroke-width=".8" fill="none"/>`,
  fish:`<path d="M33.4 35.6q1.8 2.4 0 4.8M37 34.8q1.8 3.2 0 6.4M40.6 35.2q1.6 2.8 0 5.6" stroke="#6f9cbd" stroke-width=".55" fill="none"/><path d="M38.6 33.6q2.4 -2.6 5.2 -1.6q-1.4 2.2 -5.2 1.6z" fill="#6f9cbd"/><ellipse cx="36" cy="36.2" rx="4.6" ry="1.2" fill="#fff" opacity=".35"/>`,
  wheat:`<path d="M50.2 30.6q-1.8 4 -1 8M53.8 30.6q1.8 4 1 8" stroke="#c9a43a" stroke-width=".55" fill="none"/>`,
  bag:`<path d="M48.4 38.6v8.4M52.5 38.6v8.4M56.6 38.6v8.4" stroke="#e3d9c9" stroke-width=".5"/><path d="M47.6 44.6h9.8" stroke="#3d6a8a" stroke-width="1.1"/>`,
  envelope:`<path d="M48.8 33.4h6.4M48.8 42.6h6.4" stroke="#f2c14e" stroke-width=".6" opacity=".85"/><path d="M52 35.8l.8 1.6l1.8 .3l-1.3 1.2l.3 1.8l-1.6 -.9l-1.6 .9l.3 -1.8l-1.3 -1.2l1.8 -.3z" fill="#f2c14e"/>`,
  lantern:`<path d="M49.4 35.4q-1.2 4.6 0 9.2M55.6 35.4q1.2 4.6 0 9.2M52.5 34.6v10.8" stroke="#d98a2e" stroke-width=".55" fill="none"/><path d="M52.5 45.6v3.4M50.9 45.6v2.8M54.1 45.6v2.8" stroke="#c8453a" stroke-width=".7"/>`,
  drink:`<circle cx="50.6" cy="41.8" r=".85" fill="#2d2522"/><circle cx="54.4" cy="42" r=".85" fill="#2d2522"/><rect x="49.6" y="35.8" width="2.2" height="2.2" rx=".5" fill="#fff" opacity=".55" transform="rotate(18 50.7 36.9)"/><path d="M49.4 33.8h6.2" stroke="#e86f7e" stroke-width=".8"/>`,
  wheel:`<circle cx="55" cy="46" r="7.2" fill="none" stroke="#c9ced2" stroke-width=".55"/><path d="M49.4 40.4a8.6 8.6 0 0 1 5 -2.6" stroke="#fff" stroke-width="1" fill="none" opacity=".6" stroke-linecap="round"/>`,
  banner:`<path d="M55.6 9.4h7M55.6 28.6h7" stroke="#c8453a" stroke-width=".55"/><path d="M57 31.4v3M59.4 31.4v3.6M61.8 31.4v3" stroke="#c8453a" stroke-width=".7"/>`,
  spoon:`<ellipse cx="51.2" cy="29.6" rx="1" ry="1.7" fill="#f6dcae" opacity=".8"/>`,
  flag:`<path d="M53.6 11.4Q59.4 10.4 64.6 13.2Q59 15.8 53.6 15.6Z" fill="#a8322a" opacity=".55"/><circle cx="57.4" cy="13.4" r="1.7" fill="#f2c14e"/>`,
  bird:`<path d="M48.8 22.6q2.6 -1.2 5 .4M49.4 24.6q2.2 -.8 4.4 .4" stroke="#6e5a40" stroke-width=".5" fill="none"/>`,
  photo:`<path d="M49.2 41.4h5.6" stroke="#d6cfbf" stroke-width=".55"/>`,
  card:`<path d="M48.8 33.4h6.4" stroke="#e8d6a8" stroke-width=".6"/>`,
  bottle:`<path d="M50.4 34.6q2.1 -1 4.2 0" stroke="#fff" stroke-width=".8" fill="none" opacity=".7"/><path d="M50.8 38.4h3.4" stroke="#d65a4e" stroke-width=".6"/>`,
  clipboard:`<path d="M49.4 35.8h5.2" stroke="#c9bfa9" stroke-width=".6"/>`,
  selfie:`<circle cx="62.9" cy="9.6" r="1" fill="#3b3b3b"/><path d="M60.8 13.4h4.2" stroke="#fff" stroke-width=".6" opacity=".8"/>`,
  bowl:`<path d="M34.6 38.4q5.4 2 10.8 0" stroke="#c9a876" stroke-width=".65" fill="none"/><circle cx="37" cy="36.8" r=".8" fill="#f2c14e"/>`,
  binoculars:`<path d="M34.6 30.6Q32 25 34.4 21M45.4 30.6Q48 25 45.6 21" stroke="#3b3b3b" stroke-width=".8" fill="none"/><circle cx="34.8" cy="31.4" r=".8" fill="#fff" opacity=".7"/><circle cx="44.2" cy="31.4" r=".8" fill="#fff" opacity=".7"/>`,
  tablet:`<path d="M49.4 34.6h5.2M49.4 42.6h3.4" stroke="#b9d2da" stroke-width=".6"/>`,
  hourglass:`<path d="M52.5 39.8v3.4" stroke="#e0a84a" stroke-width=".7"/>`,
  shuttlecock:`<path d="M52.6 12.6q3.4 1.8 6.8 0" stroke="#fbf6ea" stroke-width=".7" fill="none"/>`,
  steering:`<circle cx="40" cy="52" r="2.6" fill="#3b3b3b"/><circle cx="40" cy="52" r="1.1" fill="#c9ced2"/>`,
};
/* 道具握持點：手真正壓在道具邊上，不漂浮 */
const FIG_GRIP = {phone:[49.6,41],megaphone:[46.4,33.6],cup:[49.2,38.6],incense:[41.8,34.6],guitar:[48.6,36.6],
  briefcase:[53,40.6],staff:[51.6,34],wheat:[51,44],bag:[49.4,40],envelope:[49.4,38],lantern:[49.6,43.4],
  drink:[49.8,40.4],wheel:[49.6,42.4],banner:[54,34],spoon:[51,40],flag:[53,32],photo:[49.2,40],card:[49.2,40],
  bottle:[50.4,40.4],clipboard:[49.2,40],selfie:[51.4,39.4],tablet:[49.4,40],hourglass:[50.2,42.4]};
function figure(o){
  const sk=o.skin||SK.l, robe=o.robe, dk=shade(robe,.18), lt=tint(robe,.2), sash=o.sash||shade(robe,.3);
  const hem=o.wide?15.5:13.5, sh=8.6; // 半寬：肩 / 衣襬
  const uid=++FIG_UID, gid='fg'+uid, sid='fs'+uid, cid='fc'+uid;
  const robePath=`M${40-sh} 56.4Q${40-sh+1.2} 34 ${40-sh+2.6} 23.4Q${40-sh+3.4} 20.2 40 20Q${40+sh-3.4} 20.2 ${40+sh-2.6} 23.4Q${40+sh-1.2} 34 ${40+hem} 56.4Q40 58.6 ${40-hem} 56.4Z`;
  let s=`<defs>${figGrad(gid,robe)}${figGrad(sid,sash)}<clipPath id="${cid}"><path d="${robePath}"/></clipPath></defs>`;
  s+=o.back||'';
  if(o.style==='long'||o.style==='bob'||o.style==='ponytail'||o.style==='curly') s+=figHair(o.style,o.hc);
  // 手臂（寬袖垂墜＋袖口滾邊＋袖褶）
  const sleeve=(d,cuff)=>`<path d="${d}" fill="${dk}"/><path d="${cuff}" stroke="${o.trim||lt}" stroke-width="1" fill="none" opacity=".55"/>`;
  const handAt=(x,y)=>`<circle cx="${x}" cy="${y}" r="2" fill="${sk}"/><path d="M${x-.8} ${y-1.7}q.3 1.1 .1 2.1M${x+.8} ${y-1.7}q.2 1.1 0 2.1" stroke="${shade(sk,.25)}" stroke-width=".4" fill="none"/>`;
  if(o.pose==='raise'){
    s+=sleeve(`M${40-sh+1} 24Q${40-sh-6.4} 20 ${40-sh-6.8} 12.6L${40-sh-3.4} 11.6Q${40-sh-2.6} 18 ${40-sh+2.4} 21.4Z`,`M${40-sh-6.6} 13.6Q${40-sh-5} 12.2 ${40-sh-3.6} 12.4`);
    s+=sleeve(`M${40+sh-1} 24Q${40+sh+6.4} 20 ${40+sh+6.8} 12.6L${40+sh+3.4} 11.6Q${40+sh+2.6} 18 ${40+sh-2.4} 21.4Z`,`M${40+sh+6.6} 13.6Q${40+sh+5} 12.2 ${40+sh+3.6} 12.4`);
    s+=handAt(40-sh-5.2,11.2)+handAt(40+sh+5.2,11.2);
  } else if(o.pose==='wave'){
    s+=sleeve(`M${40-sh+.6} 23.4Q${40-sh-3.2} 32 ${40-sh-2.2} 42.4L${40-sh+2.6} 43.4Q${40-sh+2.2} 33 ${40-sh+3.2} 24.6Z`,`M${40-sh-2} 41.4Q${40-sh+.2} 42.4 ${40-sh+2.6} 42.4`);
    s+=sleeve(`M${40+sh-1} 24Q${40+sh+6.4} 20 ${40+sh+6.8} 12.6L${40+sh+3.4} 11.6Q${40+sh+2.6} 18 ${40+sh-2.4} 21.4Z`,`M${40+sh+6.6} 13.6Q${40+sh+5} 12.2 ${40+sh+3.6} 12.4`);
    s+=handAt(40-sh-.4,44.4)+handAt(40+sh+5.2,11.2);
  } else if(o.pose==='pray'){
    s+=sleeve(`M${40-sh+1} 24Q${40-sh-3.4} 33 37.4 37.4L40 35.4Q${40-sh+3} 30 ${40-sh+3.4} 22.6Z`,`M36.6 36.4Q38.4 35 40 35.2`);
    s+=sleeve(`M${40+sh-1} 24Q${40+sh+3.4} 33 42.6 37.4L40 35.4Q${40+sh-3} 30 ${40+sh-3.4} 22.6Z`,`M43.4 36.4Q41.6 35 40 35.2`);
  } else if(o.pose==='hold'){
    s+=sleeve(`M${40-sh+.6} 23.4Q${40-sh-3.6} 33 ${40-sh-1} 41.4L${40-sh+3.4} 40.6Q${40-sh+2.4} 32 ${40-sh+3.2} 24.6Z`,`M${40-sh-1.2} 40.4Q${40-sh+1.2} 41 ${40-sh+3.4} 39.8`);
    s+=sleeve(`M${40+sh-.6} 23.4Q${40+sh+3.6} 33 ${40+sh+1} 41.4L${40+sh-3.4} 40.6Q${40+sh-2.4} 32 ${40+sh-3.2} 24.6Z`,`M${40+sh+1.2} 40.4Q${40+sh-1.2} 41 ${40+sh-3.4} 39.8`);
    s+=handAt(40-sh+.6,42.4)+handAt(40+sh-.6,42.4);
  } else if(o.pose==='point'){
    s+=sleeve(`M${40-sh+.6} 23.4Q${40-sh-3.2} 32 ${40-sh-2.2} 42.4L${40-sh+2.6} 43.4Q${40-sh+2.2} 33 ${40-sh+3.2} 24.6Z`,`M${40-sh-2} 41.4Q${40-sh+.2} 42.4 ${40-sh+2.6} 42.4`);
    s+=sleeve(`M${40+sh-1.4} 24.6Q${40+sh+5.4} 25.4 ${40+sh+9.4} 21.4L${40+sh+7.4} 18.4Q${40+sh+3.4} 20.4 ${40+sh-2.4} 21.6Z`,`M${40+sh+8.6} 21.6Q${40+sh+7.6} 19.8 ${40+sh+6.2} 19`);
    s+=handAt(40-sh-.4,44.4)+handAt(40+sh+9.6,19.6);
  } else {
    s+=sleeve(`M${40-sh+.6} 23.4Q${40-sh-3.2} 32 ${40-sh-2.2} 42.4L${40-sh+2.6} 43.4Q${40-sh+2.2} 33 ${40-sh+3.2} 24.6Z`,`M${40-sh-2} 41.4Q${40-sh+.2} 42.4 ${40-sh+2.6} 42.4`);
    s+=sleeve(`M${40+sh-.6} 23.4Q${40+sh+3.2} 32 ${40+sh+2.2} 42.4L${40+sh-2.6} 43.4Q${40+sh-2.2} 33 ${40+sh-3.2} 24.6Z`,`M${40+sh+2} 41.4Q${40+sh-.2} 42.4 ${40+sh-2.6} 42.4`);
    s+=handAt(40-sh-.4,44.4)+handAt(40+sh+.4,44.4);
  }
  // 長衣：漸層底＋布料圖案＋內衫/背心層次（裁切在衣身內）
  s+=`<path d="${robePath}" fill="url(#${gid})"/>`;
  s+=`<g clip-path="url(#${cid})">`;
  if(o.fabric) s+=figFabric(o.fabric,robe);
  // 內衫 V 領層
  s+=`<path d="M36.8 20.2L40 28.6L43.2 20.2L45 20.6L40 31.4L35 20.6Z" fill="${o.inner||tint(robe,.78)}"/>`;
  // 外袍翻領（左右兩片＋滾邊）
  s+=`<path d="M34.8 20.6L40 30.6L45.2 20.6" fill="none" stroke="${o.trim||lt}" stroke-width="1" stroke-linejoin="round" opacity=".9"/>`;
  if(o.vest) s+=`<path d="M${40-sh} 56.4Q${40-sh+1.2} 34 ${40-sh+2.6} 23.4L36.4 22.4L34.6 56.8Q${40-hem} 57.4 ${40-sh} 56.4Z" fill="${o.vest}"/><path d="M${40+sh} 56.4Q${40+sh-1.2} 34 ${40+sh-2.6} 23.4L43.6 22.4L45.4 56.8Q${40+hem} 57.4 ${40+sh} 56.4Z" fill="${shade(o.vest,.14)}"/>`;
  // 衣褶：陰影線＋高光線交錯
  s+=`<path d="M${40-hem*.56} 38.6Q${40-hem*.64} 47 ${40-hem*.7} 55.4M${40-hem*.24} 39.4Q${40-hem*.28} 47 ${40-hem*.3} 55.8M${40+hem*.3} 39.4Q${40+hem*.36} 47 ${40+hem*.4} 55.8" stroke="${dk}" stroke-width=".6" fill="none" opacity=".42"/>`;
  s+=`<path d="M${40-hem*.4} 39Q${40-hem*.46} 47 ${40-hem*.5} 55.6M${40+hem*.56} 38.6Q${40+hem*.62} 47 ${40+hem*.66} 55.4" stroke="#fff" stroke-width=".55" fill="none" opacity=".3"/>`;
  // 衣襬邊帶
  s+=`<path d="M${40-hem} 53.2Q40 55.2 ${40+hem} 53.2L${40+hem} 56.4Q40 58.6 ${40-hem} 56.4Z" fill="${dk}" opacity=".5"/>`;
  s+=`<path d="M${40-hem+.6} 53.6Q40 55.6 ${40+hem-.6} 53.6" stroke="${o.trim||lt}" stroke-width=".7" fill="none" opacity=".8"/>`;
  s+=`</g>`;
  // 腰帶：漸層＋上下緣線＋結與垂帶
  s+=`<path d="M${40-hem*.63} 33.8Q40 35.1 ${40+hem*.63} 33.8L${40+hem*.67} 37.2Q40 38.5 ${40-hem*.67} 37.2Z" fill="url(#${sid})"/>`;
  s+=`<path d="M${40-hem*.63} 34.5Q40 35.8 ${40+hem*.63} 34.5M${40-hem*.66} 36.6Q40 37.9 ${40+hem*.66} 36.6" stroke="${shade(sash,.22)}" stroke-width=".5" fill="none" opacity=".65"/>`;
  s+=`<path d="M41.6 37.4l1.4 4.6l-1.9.5l-.9 -4.6zM43.6 37.2l2.4 4l-1.8 1l-1.8 -4.2z" fill="${shade(sash,.1)}"/>`;
  s+=`<rect x="38.4" y="34.3" width="3.4" height="2.9" rx=".9" fill="${shade(sash,.16)}"/><path d="M39 35h2.2" stroke="${tint(sash,.4)}" stroke-width=".55"/>`;
  if(o.buttons) s+= [41,45.4,49.8].map(y=>`<circle cx="40" cy="${y}" r=".85" fill="${o.buttons}"/><circle cx="39.7" cy="${y-.3}" r=".28" fill="#fff" opacity=".7"/>`).join('');
  if(o.zip) s+=`<path d="M40 33.8V53" stroke="${dk}" stroke-width=".8" stroke-dasharray="1.1 .8"/><rect x="39.2" y="38.6" width="1.6" height="2.4" rx=".5" fill="#c9ced2"/>`;
  if(o.pocket) s+=`<path d="M31.6 41.4h5.4l-.6 5h-4.2z" fill="${shade(robe,.1)}"/><path d="M31.8 42.2h5" stroke="${o.trim||lt}" stroke-width=".6" stroke-dasharray="1 .7"/>`;
  if(o.apron) s+=`<path d="M${40-hem*.62} 37.6L${40+hem*.62} 37.6L${40+hem*.8} 56.2Q40 57.8 ${40-hem*.8} 56.2Z" fill="${o.apron}"/><path d="M${40-hem*.62} 37.6L${40+hem*.62} 37.6" stroke="${shade(o.apron,.18)}" stroke-width=".8"/><rect x="36.2" y="45.6" width="7.6" height="5.2" rx=".8" fill="${shade(o.apron,.05)}"/><path d="M36.8 46.4h6.4" stroke="${shade(o.apron,.3)}" stroke-width=".55" stroke-dasharray="1 .7"/><path d="M34.4 37.6L33.4 30M45.6 37.6L46.6 30" stroke="${shade(o.apron,.22)}" stroke-width="1.1"/>`;
  if(o.pattern) s+=o.pattern;
  if(o.detail) s+=o.detail;
  // 鞋（鞋面高光＋鞋底）
  s+=`<ellipse cx="36.4" cy="58" rx="3.1" ry="1.4" fill="#4a3a30"/><ellipse cx="43.6" cy="58" rx="3.1" ry="1.4" fill="#4a3a30"/><path d="M34 57.4q2.4 -1 4.8 0M41.2 57.4q2.4 -1 4.8 0" stroke="#7a6250" stroke-width=".6" fill="none"/>`;
  // 脖子與頭（正面臉：雙眼對稱、五官居中，表情正常友善）
  s+=`<path d="M38.4 16.6h3.2l.3 4.4q-1.9 1 -3.8 0z" fill="${shade(sk,.14)}"/><ellipse cx="40" cy="19.8" rx="2.5" ry=".95" fill="${shade(sk,.3)}" opacity=".45"/>`;
  s+=`<ellipse cx="34.7" cy="13.2" rx="1" ry="1.6" fill="${sk}"/><ellipse cx="45.3" cy="13.2" rx="1" ry="1.6" fill="${sk}"/><path d="M34.6 12.4q.7 .8 .1 1.7M45.4 12.4q-.7 .8 -.1 1.7" stroke="${shade(sk,.28)}" stroke-width=".4" fill="none"/>`;
  s+=`<path d="M34.8 11.4Q34.8 5.4 40 5.2Q45.2 5.4 45.2 11.4Q45.2 16.8 42.6 18.6Q40 19.9 37.4 18.6Q34.8 16.8 34.8 11.4Z" fill="${sk}"/>`;
  if(o.style&&!['long','bob','ponytail','curly'].includes(o.style)) s+=figHair(o.style,o.hc);
  if(o.hat) s+=figHat(o.hat,o.hatc||robe);
  if(o.hat) s+=`<path d="M35.4 10.9Q40 12 44.6 10.9L44.6 11.7Q40 12.7 35.4 11.7Z" fill="#3b2a1a" opacity=".1"/>`;
  // 五官：雙眉、雙眼、小鼻、居中微笑、對稱腮紅
  const browC=o.browc||o.hc||'#3b2a1a';
  if(!o.sunglasses) s+=`<path d="M36.2 10.7q1.2 -.7 2.5 -.2M41.3 10.5q1.3 -.5 2.5 .2" stroke="${browC}" stroke-width=".75" fill="none" stroke-linecap="round"/>`;
  if(o.sunglasses) s+=`<path d="M35.3 11.3h3.9a1.5 1.5 0 0 1 -.4 3h-3.1a1.5 1.5 0 0 1 -.4 -3Z M40.8 11.3h3.9a1.5 1.5 0 0 1 -.4 3h-3.1a1.5 1.5 0 0 1 -.4 -3Z" fill="#2b2b33"/><path d="M39.2 11.9h1.6M35.3 11.8l-1 -.4M44.7 11.8l1 -.4" stroke="#2b2b33" stroke-width=".7" fill="none"/><path d="M36.2 11.8l1.8 -.4M41.7 11.8l1.8 -.4" stroke="#fff" stroke-width=".5" opacity=".55"/>`;
  else if(o.eyes==='happy') s+=`<g class="eye"><path d="M36.2 13q1.2 -1.4 2.4 0" stroke="#3a2c22" stroke-width=".9" fill="none" stroke-linecap="round"/></g><g class="eye"><path d="M41.4 13q1.2 -1.4 2.4 0" stroke="#3a2c22" stroke-width=".9" fill="none" stroke-linecap="round"/></g>`;
  else s+=`<g class="eye"><ellipse cx="37.4" cy="12.7" rx=".66" ry="1" fill="#33261c"/><circle cx="37.62" cy="12.35" r=".22" fill="#fff"/></g><g class="eye"><ellipse cx="42.6" cy="12.7" rx=".66" ry="1" fill="#33261c"/><circle cx="42.82" cy="12.35" r=".22" fill="#fff"/></g>`;
  s+=`<path d="M40.25 13.9q.35 .8 -.15 1.25" stroke="${shade(sk,.38)}" stroke-width=".5" fill="none" stroke-linecap="round"/>`;
  if(o.mouth==='open') s+=`<path d="M38.7 16.1q1.3 .9 2.6 0q-.25 1.7 -1.3 1.7t-1.3 -1.7z" fill="#8a3a2e"/><ellipse cx="40" cy="17.3" rx=".62" ry=".38" fill="#e88a8a"/>`;
  else if(o.mouth!=='none') s+=`<path d="M38.7 16.2q1.3 1 2.6 0" stroke="#8a3a2e" stroke-width=".75" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="36.1" cy="14.9" rx="1.25" ry=".75" fill="#f49a94" opacity=".3"/><ellipse cx="43.9" cy="14.9" rx="1.25" ry=".75" fill="#f49a94" opacity=".3"/>`;
  if(o.glasses) s+=`<g fill="#fff" fill-opacity=".13" stroke="${o.glasses}" stroke-width=".7"><circle cx="37.4" cy="12.7" r="2.05"/><circle cx="42.6" cy="12.7" r="2.05"/></g><path d="M39.45 12.5h1.1M35.35 12.3l-1.1 -.4M44.65 12.3l1.1 -.4" stroke="${o.glasses}" stroke-width=".7" fill="none"/><path d="M41.9 11.5l1.4 2.2" stroke="#fff" stroke-width=".5" opacity=".6"/>`;
  if(o.mustache) s+=`<path d="M37.9 15.35q1.05 -.75 2.1 -.1q1.05 -.65 2.1 .1q-.95 .75 -2.1 .15q-1.15 .6 -2.1 -.15z" fill="${o.mustache}"/>`;
  if(o.beard) s+=`<path d="M36.2 15.6Q36 20.6 40 22.4Q44 20.6 43.8 15.6Q42.8 18.9 40 19.2Q37.2 18.9 36.2 15.6Z" fill="${o.beard}"/><path d="M38.2 19.4q.3 1.4 -.2 2.4M41.8 19.4q-.3 1.4 .2 2.4" stroke="${shade(o.beard,.18)}" stroke-width=".45" fill="none" opacity=".7"/>`;
  if(o.freckles) s+=`<g fill="#c98a5a" opacity=".65"><circle cx="37.2" cy="14.4" r=".3"/><circle cx="38.5" cy="14.8" r=".3"/><circle cx="41.5" cy="14.8" r=".3"/><circle cx="42.8" cy="14.4" r=".3"/></g>`;
  s+=o.extra||'';
  if(o.acc&&FIG_ACC[o.acc]){ s+=FIG_ACC[o.acc]; if(FIG_ACC_DETAIL[o.acc]) s+=FIG_ACC_DETAIL[o.acc];
    const g=FIG_GRIP[o.acc]; if(g) s+=handAt(g[0],g[1]); }
  if(o.job) s+=o.job; // 職業標誌層：剪影級道具/制服特徵，一眼辨識
  return s;
}
const FIG = {
  photo:{skin:SK.l,hc:'#2b2420',style:'messy',robe:'#71804c',sash:'#8a5a3a',acc:'camera'},
  courier:{skin:SK.l,style:'none',hat:'cap',hatc:'#f08a3e',robe:'#f08a3e',sash:'#f6d58a',wide:1,
    back:`<rect x="44.5" y="18" width="16" height="16" rx="2.4" fill="#f2a65a"/><rect x="44.5" y="18" width="16" height="4" rx="1.6" fill="#d97a2f"/><path d="M48.5 26.4h8" stroke="#fbe2c4" stroke-width="1.2"/>`},
  foodie:{skin:SK.l,hc:'#5a3826',style:'long',robe:'#f0a3b4',sash:'#d65a7e',mouth:'open',acc:'phone',
    extra:`<path d="M58 16l1 -1a.95.95 0 0 1 1.35 1.35L58 18.7l-2.35 -2.35A.95.95 0 0 1 57 15z" fill="#e58aa0"/>`},
  chief:{skin:SK.m,hc:'#9a948a',style:'bald',robe:'#f2ede0',sash:'#c8453a',trim:'#c9bfa9',glasses:'#5a4a3a',mouth:'open',acc:'megaphone',
    pattern:`<path d="M31.4 45.4L48.8 38.8L49.6 41L32.2 47.8Z" fill="#c8453a"/>`},
  grandpa:{skin:SK.m,hc:'#efefe9',browc:'#c9c4bc',style:'bald',robe:'#c9b48c',sash:'#8a6f4a',glasses:'#7a6a4a',eyes:'happy',mustache:'#efefe9',acc:'book',back:`<rect x="11" y="15" width="17" height="24" rx="1.4" fill="#33523f"/><rect x="11" y="15" width="17" height="24" rx="1.4" fill="none" stroke="#8a6a3a" stroke-width="1.4"/><path d="M14.5 21h10M14.5 25.5h7M14.5 30h10M14.5 34.5h6" stroke="#fbfaf6" stroke-width="1" opacity=".85"/>`},
  hipster:{skin:SK.l,hc:'#3b2a1a',style:'bob',hat:'beret',hatc:'#8d5a4a',robe:'#d9b54a',sash:'#8d5a4a',glasses:'#3b2a1a',acc:'book'},
  devotee:{skin:SK.m,hc:'#2b2420',style:'curly',robe:'#a793c9',sash:'#7a63a8',eyes:'happy',pose:'pray',acc:'incense'},
  busker:{skin:SK.m,hc:'#1f1a17',style:'long',hat:'band',hatc:'#d65a4e',robe:'#4f7fa8',sash:'#2f5a80',mouth:'open',acc:'guitar'},
  tycoon:{skin:SK.m,hc:'#1f1a17',style:'short',robe:'#2f3a55',sash:'#1f2940',trim:'#fbfaf6',acc:'briefcase',
    extra:`<path d="M39.2 21.4h1.8l.7 7.4l-1.6 2.4l-1.6 -2.4z" fill="#c8453a"/>`},
  student:{skin:SK.l,hc:'#e8c36a',browc:'#c9a24a',style:'ponytail',robe:'#3f9a9c',sash:'#d65a4e',freckles:1,acc:'map'},
  guide_mt:{skin:SK.t,style:'none',hat:'bucket',hatc:'#a3936a',robe:'#5f8a5c',sash:'#8a5a3a',acc:'staff',
    pattern:`<path d="M33.4 21.4L31.8 33.6M46.6 21.4L48.2 33.6" stroke="#8a5a3a" stroke-width="2"/>`},
  guide_sea:{skin:SK.t,style:'none',hat:'cap',hatc:'#34507a',robe:'#7d94a8',sash:'#34507a',eyes:'happy',acc:'fish'},
  guide_field:{skin:SK.t,style:'none',hat:'straw',robe:'#4f6f9a',sash:'#fbfaf6',eyes:'happy',acc:'wheat'},
  grandma:{skin:SK.m,hc:'#c9c4bc',style:'bun',robe:'#d6403a',sash:'#a82e28',glasses:'#8a6a4a',eyes:'happy',acc:'bag',
    pattern:`<g fill="#fbe3e6">${[[33,44],[38,50],[45,45],[35,53],[47,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>`},
  boss:{skin:SK.t,hc:'#1f1a17',style:'buzz',robe:'#2b2b33',sash:'#c9a43a',sunglasses:1,acc:'envelope',
    extra:`<path d="M36.8 20.6Q40 24.4 43.2 20.6" stroke="#e2b84a" stroke-width="1.3" fill="none" stroke-dasharray="1.4 .8"/>`},
  keeper:{skin:SK.m,hc:'#b5b0a6',style:'buzz',robe:'#34507a',sash:'#e2c98a',eyes:'happy',beard:'#e9e6df',acc:'lantern'},
  dance:{skin:SK.t,hc:'#1f1a17',style:'long',hat:'band',hatc:'#c8453a',robe:'#c8453a',sash:'#f2c14e',eyes:'happy',pose:'raise',wide:1,
    pattern:`<path d="M28.6 44Q40 46.4 51.4 44M27.8 49.4Q40 52 52.2 49.4" stroke="#f2c14e" stroke-width="1" fill="none" stroke-dasharray="2.6 1.4" opacity=".75"/>`},
  taxi:{skin:SK.m,hc:'#2b2420',style:'short',robe:'#eef2f5',sash:'#c9d3da',acc:'steering',
    back:`<g transform="translate(17,12)"><rect x="-8.6" y="-3.8" width="17.2" height="7.6" rx="1.8" fill="#f2c14e"/><text y="1.9" text-anchor="middle" font-size="5.4" font-weight="700" font-family="sans-serif" fill="#3b2a1a">TAXI</text></g>`},
  punk:{skin:SK.m,hc:'#e0b04a',browc:'#3b2a1a',style:'buzz',robe:'#f4f1ea',sash:'#3d6a8a',acc:'drink',
    pattern:`<path d="M31.4 21.6L34.4 33.6L31.8 34.4L29.4 24Z M48.6 21.6L45.6 33.6L48.2 34.4L50.6 24Z" fill="#3d6a8a"/><path d="M27.6 38q2.6 -3 5 -.8" stroke="#3d6a8a" stroke-width="1.1" fill="none"/>`},
  cyclist:{skin:SK.t,style:'none',hat:'helmet',hatc:'#e86f4e',robe:'#2f8fa0',sash:'#f2c14e',sunglasses:1,acc:'wheel'},
  fortune:{skin:SK.m,hc:'#d9d6cc',browc:'#d9d6cc',style:'bald',robe:'#5a4a7a',sash:'#3f3358',eyes:'happy',mustache:'#efefe9',beard:'#efefe9',acc:'banner',
    extra:`<path d="M35.4 9.8Q36 4.6 40 4.4Q44 4.6 44.6 9.8Q40 8.4 35.4 9.8Z" fill="#2b2b33"/><circle cx="40" cy="4" r="1.1" fill="#c8453a"/>`},
  santaizi:{skin:'#fbe3d6',hc:'#2b2420',style:'bun',robe:'#c8453a',sash:'#f2c14e',mouth:'open',wide:1,
    extra:`<circle cx="33.8" cy="5.4" r="2.6" fill="#2b2420"/><circle cx="46.2" cy="5.4" r="2.6" fill="#2b2420"/><path d="M33.4 2.8V.8M46.6 2.8V.8" stroke="#c8453a" stroke-width="1.3"/><path d="M34.6 9.4Q40 7 45.4 9.4L45 11.2Q40 9.2 35 11.2Z" fill="#f2c14e"/><circle cx="40" cy="8.4" r="1.2" fill="#5aa04a"/><path d="M34.6 23.4Q40 27.6 45.4 23.4" fill="none" stroke="#f2c14e" stroke-width="1.5"/>`},
  backpacker:{skin:SK.l,hc:'#b5652d',style:'short',hat:'cap',hatc:'#3d86b8',robe:'#7a9a5a',sash:'#3b3b3b',beard:'#b5652d',mustache:'#b5652d',
    back:`<rect x="24" y="20" width="32" height="26" rx="7" fill="#d9774b"/><rect x="28" y="17.4" width="24" height="5.4" rx="2.6" fill="#c4683e"/>`,
    pattern:`<path d="M33.6 21.4L32.4 33.6M46.4 21.4L47.6 33.6" stroke="#3b3b3b" stroke-width="2.2"/>`},
  auntie:{skin:SK.m,hc:'#3b2a1a',style:'curly',hat:'band',hatc:'#d65a4e',robe:'#8d7bb8',sash:'#fbfaf6',eyes:'happy',apron:'#fbfaf6',acc:'spoon'},
  teafarmer:{skin:SK.t,style:'none',hat:'straw',robe:'#5f9472',sash:'#d6403a',eyes:'happy',
    back:`<path d="M49 22h14l-1.8 20H50.8z" fill="#d9b47a"/><path d="M49.8 27h12.4M50.4 32h11.2M51 37h10" stroke="#b8935a" stroke-width=".7"/><path d="M52 22q1.6 -5 4.4 -3.4q.8 -3.4 3.4 -1.8q2.6 -2.4 3.4 1.8" fill="#6aa35a"/>`,
    extra:`<path d="M33.2 12.4Q31.8 20 34.4 26L36.4 24Q34.8 18 35.6 13Z" fill="#d6403a"/><path d="M46.8 12.4Q48.2 20 45.6 26L43.6 24Q45.2 18 44.4 13Z" fill="#d6403a"/>`},
  mazu:{skin:SK.m,style:'none',hat:'cap',hatc:'#f2c14e',robe:'#f2c14e',sash:'#c8453a',acc:'flag',
    pattern:`<path d="M33 21.4L35.4 33.6L32.6 34.4L30.6 24Z M47 21.4L44.6 33.6L47.4 34.4L49.4 24Z" fill="#fbfaf6"/>`},
  migrant:{skin:SK.t,hc:'#2b2420',style:'short',hat:'hardhat',hatc:'#f2c14e',robe:'#4a5866',sash:'#e2d24a',acc:'phone',
    pattern:`<path d="M28.6 44Q40 46 51.4 44M28 49.4Q40 51.6 52 49.4" stroke="#c9ced2" stroke-width="1.5" fill="none"/>`,
    back:`<path d="M25 24q-4 12 0 24h7l-1.4 -23z" fill="#7a6a4a"/>`},
  atayal:{skin:SK.t,hc:'#2b2420',style:'short',robe:'#efe8da',sash:'#c8302a',acc:'bird',
    extra:`<path d="M34.7 8.8Q40 6.6 45.3 8.8L45.2 11Q40 9 34.8 11Z" fill="#c8302a"/><path d="M37.4 8.2l1.1 1.1l-1.1 1.1l-1.1 -1.1zM42.6 8.2l1.1 1.1l-1.1 1.1l-1.1 -1.1z" fill="#fbf6ea"/>`,
    pattern:`<path d="M30.6 21.6L34 33.6L30.8 34.6L28.4 24.4Z M49.4 21.6L46 33.6L49.2 34.6L51.6 24.4Z" fill="#c8302a"/><path d="M31.4 40l2 2l-2 2l-2 -2zM48.6 40l2 2l-2 2l-2 -2z" fill="#c8302a"/>`},
  w_sister:{skin:SK.m,hc:'#5a524a',style:'bald',robe:'#7a8a9a',sash:'#54687a',mouth:'open',acc:'photo'},
  w_tower:{skin:SK.l,hc:'#2b2420',style:'short',robe:'#2b2b33',sash:'#c9a43a',acc:'card'},
  w_mlm:{skin:SK.l,hc:'#3b2a1a',style:'ponytail',robe:'#e98aa0',sash:'#c45a78',mouth:'open',acc:'bottle',
    extra:`<path d="M37 20.6L40 27L43 20.6" stroke="#3d86b8" stroke-width="1" fill="none"/><rect x="37.8" y="27" width="4.4" height="5.4" rx=".7" fill="#fbfaf6" stroke="#c9bfa9" stroke-width=".5"/>`},
  w_survey:{skin:SK.l,hc:'#2b2420',style:'short',robe:'#f2f4ee',sash:'#5aa04a',acc:'clipboard',
    pattern:`<path d="M30.8 21.6L34 33.6L31 34.6L28.8 24.4Z M49.2 21.6L46 33.6L49 34.6L51.2 24.4Z" fill="#5aa04a"/>`},
  w_swing:{skin:SK.m,hc:'#d9d4ca',browc:'#bdb7ac',style:'bald',robe:'#c8453a',sash:'#fbfaf6',eyes:'happy',mouth:'open',pose:'raise'},
  w_influencer:{skin:SK.l,hc:'#6a3a1e',style:'long',hat:'straw',robe:'#f6e8d8',sash:'#e8913a',mouth:'open',sunglasses:1,acc:'selfie'},
  w_monk:{skin:SK.m,hc:'#3b2a1a',style:'bald',robe:'#c9a876',sash:'#8a6a3a',eyes:'happy',acc:'bowl',
    pattern:`<path d="M33 21.4L47 33.6L45.4 36.4L31.6 24.4Z" fill="#a8845a"/>`},
  ranger:{skin:SK.t,hc:'#2b2420',style:'short',hat:'bucket',hatc:'#a3936a',robe:'#7a7a52',sash:'#5a5a3a',acc:'binoculars'},
  volcano:{skin:SK.l,hc:'#2b2420',style:'bob',hat:'hardhat',hatc:'#f2c14e',robe:'#3a3a46',sash:'#c8453a',acc:'tablet'},
  consort:{skin:SK.l,hc:'#1f1a22',style:'bun',robe:'#a3589a',sash:'#f2c14e',wide:1,acc:'hourglass',
    extra:`<path d="M28.6 7.6Q28 1.8 33.4 1.2H46.6Q52 1.8 51.4 7.6Q40 5.4 28.6 7.6Z" fill="#231c2e"/><circle cx="34" cy="4" r="1.7" fill="#e0607a"/><circle cx="46" cy="4" r="1.7" fill="#e0607a"/><circle cx="40" cy="3.6" r="2.2" fill="#f08aa8"/><path d="M50.6 7.4q1.8 6 .8 12.6M52.2 7q2.4 6 1.6 11.4" stroke="#c8453a" stroke-width=".65" fill="none"/><circle cx="51.4" cy="20.4" r=".9" fill="#f2c14e"/>`},
  kungfu:{skin:SK.m,hc:'#3e3832',browc:'#231d18',style:'buzz',hat:'band',hatc:'#c8453a',robe:'#26262e',sash:'#f2efe6',mustache:'#3e3832',beard:'#3e3832',
    pattern:`<path d="M40 27.4V56" stroke="#f2efe6" stroke-width=".6" opacity=".7"/>${[30,36,42,48].map(y=>`<path d="M37.8 ${y}h4.4" stroke="#f2efe6" stroke-width="1" stroke-linecap="round"/>`).join('')}`},
};
/* 每位角色的服裝細節配置：布料圖案、內衫/背心層次、姿勢、專屬小細節 */
const FIG_FABRIC = {photo:'plaid',courier:'stripe',foodie:'dots',grandpa:'plaid',hipster:'stripe',devotee:'wave',
  busker:'stripe',tycoon:'stripe',student:'plaid',guide_sea:'stripe',guide_field:'stripe',grandma:'floral',
  keeper:'wave',dance:'diamond',punk:'plaid',cyclist:'stripe',fortune:'wave',santaizi:'diamond',backpacker:'plaid',
  auntie:'floral',teafarmer:'stripe',mazu:'wave',migrant:'stripe',atayal:'diamond',w_sister:'dots',w_mlm:'dots',
  w_survey:'stripe',w_swing:'floral',w_influencer:'dots',w_monk:'wave',ranger:'plaid',volcano:'stripe',consort:'floral'};
const FIG_POSE = {foodie:'hold',chief:'point',devotee:'pray',guide_mt:'hold',guide_field:'hold',grandma:'hold',
  keeper:'hold',dance:'raise',auntie:'hold',mazu:'hold',w_swing:'raise',w_influencer:'hold',kungfu:'wave',santaizi:'raise',consort:'hold'};
const FIG_LAYER = {
  photo:{vest:'#5d6b3e',pocket:1,buttons:'#3f4a2a'}, courier:{inner:'#fbe2c4',zip:1},
  foodie:{inner:'#fff3f6'}, chief:{inner:'#fbfaf6',pocket:1}, grandpa:{inner:'#f4efe4',buttons:'#7a6a4a'},
  hipster:{inner:'#f4efe4'}, devotee:{inner:'#efe9f6'}, busker:{vest:'#3f5a80'},
  tycoon:{inner:'#fbfaf6',pocket:1,buttons:'#1f2940'}, student:{inner:'#eaf6f6'},
  guide_mt:{vest:'#4a7048',pocket:1,zip:1}, guide_sea:{inner:'#eaf2f8'}, guide_field:{inner:'#fbfaf6'},
  grandma:{inner:'#fbe3e6'}, boss:{inner:'#3a3a44',buttons:'#c9a43a'}, keeper:{inner:'#e8eef4',buttons:'#e2c98a'},
  dance:{inner:'#fbe9d0'}, taxi:{inner:'#fbfaf6',pocket:1,buttons:'#9ab2c4'}, punk:{inner:'#2b2b33',zip:1},
  cyclist:{inner:'#f2c14e',zip:1}, fortune:{inner:'#efe9f6'}, santaizi:{vest:'#a8322a',inner:'#fbe9d0'},
  backpacker:{inner:'#eef3e2',zip:1,pocket:1}, auntie:{inner:'#fbfaf6'}, teafarmer:{inner:'#eef6ee'},
  mazu:{vest:'#c8453a',inner:'#fbfaf6'}, migrant:{vest:'#e2d24a',inner:'#eef2f5'},
  atayal:{inner:'#fbf6ea'}, w_sister:{inner:'#eef2f5',buttons:'#54687a'}, w_tower:{inner:'#3a3a44',buttons:'#c9a43a'},
  w_mlm:{inner:'#fff3f6'}, w_survey:{inner:'#eef6ee',zip:1}, w_swing:{inner:'#fbe9d0'},
  w_influencer:{inner:'#fff8ee'}, w_monk:{inner:'#f4e9cc'}, ranger:{vest:'#5f5f3e',pocket:1,zip:1},
  volcano:{vest:'#e86f4e',inner:'#eef2f5',zip:1}, consort:{inner:'#fbe9f2'}, kungfu:{inner:'#f2efe6'},
};
const FIG_DETAIL = {
  photo:`<rect x="43.6" y="41.4" width="5" height="4.4" rx=".7" fill="#5d6b3e"/><path d="M44 42.2h4.2" stroke="#e8e2c9" stroke-width=".55" stroke-dasharray="1 .7"/>`,
  courier:`<path d="M30.6 44.6Q40 46 49.4 44.6" stroke="#f6d58a" stroke-width="1.6" fill="none"/><rect x="50.6" y="24.8" width="4.6" height="3" rx=".6" fill="#fbfaf6"/><path d="M51.2 26h3.4" stroke="#d97a2f" stroke-width=".55"/>`,
  foodie:`<circle cx="34.6" cy="42.6" r="1.5" fill="#f2c14e"/><path d="M34.6 41.6v2M33.6 42.6h2" stroke="#d65a7e" stroke-width=".55"/>`,
  chief:`<rect x="44.6" y="41" width="4.8" height="3.2" rx=".6" fill="#fbfaf6" stroke="#c9bfa9" stroke-width=".45"/><circle cx="47" cy="42.6" r=".8" fill="#c8453a"/>`,
  grandpa:`<path d="M44.8 43.4q2.4 1.8 2.2 4.6" stroke="#c9a876" stroke-width=".7" fill="none"/><circle cx="47" cy="48.6" r="1.5" fill="#e2c98a"/><path d="M46.2 48.6h1.6" stroke="#8a6a3a" stroke-width=".5"/>`,
  hipster:`<path d="M34.4 24.6Q40 28.6 45.6 24.6L44.8 28.4Q40 31.4 35.2 28.4Z" fill="#b8543f"/><path d="M36 27.4l-.6 3M44 27.4l.6 3" stroke="#b8543f" stroke-width="1.2"/>`,
  devotee:`<g fill="#7a4a26">${[0,1,2,3,4,5,6].map(i=>{const a=(35+i*18)*Math.PI/180;return `<circle cx="${(40+Math.sin(a)*4.6).toFixed(1)}" cy="${(24.6+Math.cos(a)*3.4).toFixed(1)}" r=".72"/>`}).join('')}</g>`,
  busker:`<path d="M31 22.4L47.6 38.4" stroke="#8a5a2a" stroke-width="1.7"/><path d="M34 25.4l2 2M38 29.4l2 2" stroke="#f2c14e" stroke-width=".7"/>`,
  tycoon:`<path d="M44.4 41.4l4.6-.8l-.6 3h-3.6z" fill="#e58aa0"/><circle cx="30.6" cy="44.4" r="1.6" fill="#e2b84a"/><path d="M30.6 43.4v1.2l.9.6" stroke="#8a6a1e" stroke-width=".5" fill="none"/>`,
  student:`<circle cx="45.4" cy="42.4" r="1.7" fill="#f2c14e"/><path d="M45.4 41.2l.5 1l1.1.2l-.8.8l.2 1.1l-1-.5l-1 .5l.2-1.1l-.8-.8l1.1-.2z" fill="#d65a4e"/>`,
  guide_mt:`<rect x="44.4" y="41" width="4.8" height="3.4" rx=".6" fill="#fbfaf6"/><path d="M45 43.4l1.6-1.8l1 1.2l.8-.8" stroke="#5f8a5c" stroke-width=".6" fill="none"/>`,
  guide_sea:`<path d="M34.6 42.4q1.8-1.6 3.6 0q1.8-1.6 3.6 0" stroke="#34507a" stroke-width=".8" fill="none"/>`,
  guide_field:`<path d="M31.4 41.4h4.6M31.4 44h4.6" stroke="#fbfaf6" stroke-width=".65" opacity=".85"/>`,
  grandma:`<circle cx="40" cy="28.6" r="1.7" fill="#7fb3a3"/><path d="M40 27.4v2.4M38.9 28.6h2.2" stroke="#eaf6f0" stroke-width=".55"/>`,
  boss:`<circle cx="49.8" cy="45.4" r="1.4" fill="#e2b84a"/><circle cx="49.8" cy="45.4" r=".6" fill="#c8453a"/>`,
  keeper:`<circle cx="31.6" cy="40.4" r="1.7" fill="none" stroke="#c9ced2" stroke-width=".8"/><path d="M31.6 42.2v3.4M31.6 44.2h1.6M31.6 45.6h1.3" stroke="#c9a43a" stroke-width=".85"/>`,
  dance:`<g fill="#f2c14e">${[30,34,38,42,46,50].map(x=>`<circle cx="${x}" cy="52.6" r=".95"/>`).join('')}</g>`,
  taxi:`<path d="M31 22.4h4.6M44.4 22.4h4.6" stroke="#34507a" stroke-width="1.5"/><rect x="44.2" y="41.4" width="4.8" height="3.4" rx=".6" fill="#e2eaf0"/>`,
  punk:`<path d="M30.6 46.4q4.6 3.4 9.4 2.2" stroke="#c9ced2" stroke-width=".75" fill="none" stroke-dasharray="1.3 .9"/><path d="M33.4 42.4l1.8 2.6l-2.6.4l1.6 2.4" stroke="#d65a4e" stroke-width=".8" fill="none"/>`,
  cyclist:`<path d="M31.4 41.4h4.6M44 41.4h4.6" stroke="#f2c14e" stroke-width="1.3"/>`,
  fortune:`<rect x="44.4" y="41" width="4.4" height="7.4" rx=".6" fill="#f2c14e"/><path d="M45.4 43h2.4M45.4 45.4h2.4M45.4 47.8h2.4" stroke="#c8453a" stroke-width=".6"/>`,
  santaizi:`<path d="M31.4 24.4Q40 27.4 48.6 24.4" stroke="#f2c14e" stroke-width="1.5" fill="none"/><circle cx="40" cy="42.6" r="2.5" fill="#f2c14e"/><path d="M40 41v3.2M38.6 42.6h2.8" stroke="#c8453a" stroke-width=".7"/><path d="M30.6 47.4Q40 49.6 49.4 47.4" stroke="#f2c14e" stroke-width="1.1" fill="none" stroke-dasharray="2.4 1.3"/>`,
  backpacker:`<rect x="31.8" y="28.4" width="3.4" height="2.6" rx=".6" fill="#3b3b3b"/><rect x="44.8" y="28.4" width="3.4" height="2.6" rx=".6" fill="#3b3b3b"/><circle cx="46.4" cy="42.4" r="1.5" fill="#3d86b8"/>`,
  auntie:`<path d="M33.4 28.4Q40 31.6 46.6 28.4" stroke="#d65a4e" stroke-width="1.2" fill="none"/><circle cx="40" cy="31.4" r="1.2" fill="#f2c14e"/>`,
  teafarmer:`<path d="M31.4 41.4h4.6" stroke="#fbfaf6" stroke-width=".7" stroke-dasharray="1 .7"/>`,
  mazu:`<path d="M32.6 41.4q2.2-2.2 4.4 0M42.8 41.4q2.2-2.2 4.4 0" stroke="#f2c14e" stroke-width=".9" fill="none"/>`,
  migrant:`<path d="M30.8 44.4Q40 46 49.2 44.4" stroke="#fbfaf6" stroke-width="1.4" fill="none"/>`,
  atayal:`<path d="M33.4 28.4Q40 31.4 46.6 28.4" stroke="#2b6a7a" stroke-width="1.3" fill="none"/><path d="M37.4 29.8l1.2 1.2l-1.2 1.2l-1.2-1.2zM42.6 29.8l1.2 1.2l-1.2 1.2l-1.2-1.2z" fill="#f2c14e"/>`,
  w_sister:`<rect x="44.4" y="41.4" width="4.6" height="3.2" rx=".6" fill="#fbfaf6"/><path d="M45 43h3.4" stroke="#7a8a9a" stroke-width=".6"/>`,
  w_tower:`<path d="M44.6 41.4l2.2 3.4l-4.4 0z" fill="#c9a43a"/>`,
  w_mlm:`<path d="M31.4 44.4q2.2-2.2 4.4 0" stroke="#fff" stroke-width=".85" fill="none"/>`,
  w_survey:`<rect x="31.2" y="41.2" width="4.6" height="3.2" rx=".6" fill="#fbfaf6"/><path d="M32 43.4l1.4-1.6l1 1.2l.8-.8" stroke="#5aa04a" stroke-width=".6" fill="none"/>`,
  w_swing:`<path d="M33.4 28.4Q40 31.4 46.6 28.4" stroke="#f2c14e" stroke-width="1.2" fill="none"/>`,
  w_influencer:`<circle cx="34.6" cy="42.6" r="1.5" fill="#e58aa0"/><path d="M34.6 41.6v2M33.6 42.6h2" stroke="#fff" stroke-width=".55"/>`,
  w_monk:`<g fill="#7a4a26">${[0,1,2,3,4,5,6].map(i=>{const a=(35+i*18)*Math.PI/180;return `<circle cx="${(40+Math.sin(a)*4.8).toFixed(1)}" cy="${(24.8+Math.cos(a)*3.6).toFixed(1)}" r=".75"/>`}).join('')}</g>`,
  ranger:`<rect x="44.4" y="41" width="4.8" height="3.4" rx=".6" fill="#fbfaf6"/><path d="M46.8 41.8l.6 1.2l1.3.2l-.9.9l.2 1.3l-1.2-.6l-1.2.6l.2-1.3l-.9-.9l1.3-.2z" fill="#7a7a52"/>`,
  volcano:`<path d="M30.8 44.4Q40 46 49.2 44.4" stroke="#fbfaf6" stroke-width="1.4" fill="none"/>`,
  consort:`<path d="M31.4 44.4q2.2-2.2 4.4 0M44.2 44.4q2.2-2.2 4.4 0" stroke="#f2c14e" stroke-width=".9" fill="none"/><circle cx="40" cy="28.8" r="1.6" fill="#7fb3a3"/>`,
  kungfu:`<path d="M31.4 41.4h4.6" stroke="#f2efe6" stroke-width=".7" opacity=".8"/>`,
};
/* 職業標誌：每位至少一個剪影級道具/制服特徵，不看名字也能一眼辨識。
   道具刻意放大、放在身前或身側，棋子裁切（x17–63,y4–50）內也看得見。 */
const FIG_JOB = {
  photo:`<path d="M40 41L31 57M40 41L49 57M40 41V57" stroke="#3b3b40" stroke-width="1.7" stroke-linecap="round"/><path d="M52 24l1.8 3.4l3.8.6l-2.8 2.6l.7 3.8l-3.5-1.8l-3.4 1.8l.7-3.8l-2.8-2.6l3.8-.6z" fill="#f2c14e"/>`,
  courier:`<path d="M23 57q1-10 9-12h16q8 2 9 12z" fill="#f08a3e"/><path d="M30 47q10-3 20 0l-1 4H31z" fill="#3a3f47"/><circle cx="31" cy="57" r="3.4" fill="#23262c"/><circle cx="49" cy="57" r="3.4" fill="#23262c"/><path d="M49 46q3-8 1-13" stroke="#3a3f47" stroke-width="1.8" fill="none"/><ellipse cx="49" cy="31" rx="3.2" ry="2.2" fill="#b9d2da" stroke="#3a3f47"/>`,
  foodie:`<g transform="translate(33,45)"><path d="M-10-3h20q-1 8-10 8q-9 0-10-8z" fill="#d6403a"/><ellipse cy="-3" rx="10" ry="2.4" fill="#f6d488"/><path d="M-7-4q3-2 6 0t7 0" stroke="#e8a33a" stroke-width="1.5" fill="none"/><path d="M4-5q1-5-1-8M8-5q2-5 0-9" stroke="#c98a3a" stroke-width="1.1" fill="none"/><path d="M2-13l7-5M6-14l7-4" stroke="#8a5a33" stroke-width="1.1" stroke-linecap="round"/></g>`,
  chief:`<path d="M30.5 22.6l4.6 2.6v17l-6.8-1.6zM49.5 22.6l-4.6 2.6v17l6.8-1.6z" fill="#c8453a"/><path d="M30 30h3.6M46.4 30h3.6" stroke="#f2c14e" stroke-width="1.6"/><g transform="translate(24,44) rotate(-8)"><rect x="-5" y="-7" width="10" height="14" rx="1" fill="#fbfaf6" stroke="#c9bfa9"/><path d="M-3-3h6M-3 0h6M-3 3h4" stroke="#c8453a" stroke-width="1"/></g>`,
  grandpa:`<path d="M49 30L61 18" stroke="#8a6a3a" stroke-width="1.6" stroke-linecap="round"/><circle cx="49" cy="30" r="2" fill="#f0c49c"/>`,
  hipster:`<g transform="translate(55,44)"><path d="M-4-5h8l-1 10h-6z" fill="#fbfaf6"/><path d="M-4-5h8" stroke="#8d5a4a" stroke-width="1.6"/><path d="M-2-8q-1-2 0-4M2-8q-1-2 0-4" stroke="#c9b8a8" stroke-width=".9" fill="none"/></g><circle cx="24" cy="47" r="7" fill="#2b2b33"/><circle cx="24" cy="47" r="2.4" fill="#d9b54a"/>`,
  devotee:`<g transform="translate(40,47) scale(1.35)"><path d="M0 4Q-7-2-9-8Q-3-7 0-2Q3-7 9-8Q7-2 0 4Z" fill="#e58aa0"/><path d="M0 4Q-3-3 0-9Q3-3 0 4Z" fill="#f3b8c6"/></g>`,
  busker:`<path d="M22 57q8-4 16 0l-2 3H24z" fill="#8a5a33"/><circle cx="28" cy="55" r="1.6" fill="#f2c14e"/><circle cx="33" cy="55.6" r="1.4" fill="#e2b84a"/><text x="57" y="22" font-size="10" fill="#4f6f9a">♪</text>`,
  tycoon:`<g transform="translate(24,48)"><rect x="-7" y="-9" width="14" height="17" rx="2" fill="#34507a"/><path d="M-3-9v-3h6v3" stroke="#5a6a7a" stroke-width="1.6" fill="none"/><rect x="-5" y="-5" width="4" height="3" fill="#f2c14e"/><rect x="1" y="0" width="4" height="3" fill="#e58aa0"/><path d="M-7 3h14" stroke="#fbfaf6" stroke-width="1.2"/></g>`,
  student:`<path d="M31 21l9 6 9-6 3 4-12 7-12-7z" fill="#2f4a7a"/><path d="M33 23l7 4.6L47 23" stroke="#fbfaf6" stroke-width="1.2" fill="none"/><path d="M37 30h6l-3 6z" fill="#d6403a"/><rect x="16.6" y="27" width="10" height="19" rx="4.4" fill="#d65a4e"/><path d="M16.6 33q5 2.6 10 0v4q-5 2.4-10 0z" fill="#b84a42"/><rect x="19.4" y="38" width="4.6" height="6" rx="1.6" fill="#f2c14e"/>`,
  guide_mt:`<rect x="15" y="22" width="13" height="24" rx="4.5" fill="#d9774b"/><rect x="18" y="27" width="7" height="8" rx="2" fill="#b85a30"/><path d="M56 18L52 56" stroke="#6b6b6b" stroke-width="1.8" stroke-linecap="round"/><path d="M54 19l7 2.4-7 2.6z" fill="#c8453a"/><circle cx="27" cy="50" r="4.4" fill="none" stroke="#c9a876" stroke-width="1.8"/>`,
  guide_sea:`<path d="M28 23l7 3v18l-9-2zM52 23l-7 3v18l9-2z" fill="#f08a3e"/><path d="M24 50L58 16" stroke="#7a5a36" stroke-width="1.5" stroke-linecap="round"/><path d="M58 16q4 8 1 14" stroke="#9ab2c4" stroke-width=".7" fill="none"/><circle cx="59" cy="31" r="1.3" fill="#d6403a"/>`,
  guide_field:`<path d="M55 34q7 1 6 8q-6 1-8-4" fill="none" stroke="#c9ced2" stroke-width="2.2"/><path d="M55 34l-3 8" stroke="#8a5a33" stroke-width="2" stroke-linecap="round"/>`,
  grandma:`<g transform="translate(23,46) scale(1.25)"><ellipse cy="-4" rx="8.6" ry="2.6" fill="#d9b47a"/><path d="M-8.6-4h17.2l-1.6 7h-14z" fill="#c9a160"/><path d="M-7-1h14M-6.4 1.6h12.8" stroke="#a87f3d" stroke-width=".8"/><ellipse cy="-5.4" rx="4.6" ry="1.8" fill="#fbf3e2"/></g>`,
  boss:`<g transform="translate(26,42) rotate(-14)"><rect x="-4" y="-8" width="8" height="16" rx="1" fill="#d6403a"/><circle cy="1" r="2.4" fill="#f2c14e"/></g><g transform="translate(33,44) rotate(4)"><rect x="-4" y="-8" width="8" height="16" rx="1" fill="#c8322a"/><circle cy="1" r="2.4" fill="#f2c14e"/></g>`,
  keeper:`<g transform="translate(24,46)"><path d="M-5-6h10l-1.4 12h-7.2z" fill="#8a5a33"/><path d="M-3-6L-5-14M0-6V-15M3-6l2-8" stroke="#d9b47a" stroke-width="1.3" stroke-linecap="round"/><path d="M-5-2h10" stroke="#c8453a" stroke-width="1.4"/></g>`,
  dance:`<g transform="translate(40,49)"><ellipse cy="-5" rx="11" ry="3.4" fill="#f4e9cc"/><path d="M-11-5h22l-2.4 9h-17.2z" fill="#a8322a"/><path d="M-9 0h18" stroke="#f2c14e" stroke-width="1.6" stroke-dasharray="3 2"/></g><path d="M28 34l-6-6M52 34l6-6" stroke="#8a5a33" stroke-width="1.8" stroke-linecap="round"/>`,
  taxi:`<path d="M22 57q2-7 9-8h18q7 1 9 8z" fill="#f2c14e"/><circle cx="29" cy="57" r="3" fill="#2b2b33"/><circle cx="51" cy="57" r="3" fill="#2b2b33"/>`,
  punk:`<g transform="translate(40,49)"><ellipse cy="-5" rx="10" ry="3.2" fill="#f4e9cc"/><path d="M-10-5h20l-2 8h-16z" fill="#2f5a80"/><path d="M-8 0h16" stroke="#f2c14e" stroke-width="1.5"/></g><path d="M26 36l-5-7M54 36l5-7" stroke="#8a5a33" stroke-width="2" stroke-linecap="round"/><path d="M28 30q3 2 2 6M52 30q-3 2-2 6" stroke="#3d6a8a" stroke-width="1.6" fill="none"/>`,
  cyclist:`<circle cx="25" cy="51" r="7.4" fill="none" stroke="#3b3b3b" stroke-width="1.7"/><path d="M25 51L38 40l10 11M38 40h-8M48 51L40 38" stroke="#2f8fa0" stroke-width="1.8" fill="none"/>`,
  fortune:`<circle cx="27" cy="46" r="7.6" fill="#b9d2e8" opacity=".9"/><circle cx="24.4" cy="43" r="2" fill="#fff" opacity=".8"/><path d="M20 53h14l-2 3h-10z" fill="#5a4a7a"/><path d="M50 44h13M50 49h13" stroke="#8a6a3a" stroke-width="1.4"/><circle cx="54" cy="44" r="1.8" fill="#c8453a"/><circle cx="59" cy="44" r="1.8" fill="#f2c14e"/><circle cx="56" cy="49" r="1.8" fill="#5aa04a"/>`,
  santaizi:`<rect x="13" y="34" width="10" height="18" rx="1.6" fill="#2b2b33"/><circle cx="18" cy="40" r="3" fill="#4a4a52"/><circle cx="18" cy="47" r="2" fill="#4a4a52"/><rect x="57" y="34" width="10" height="18" rx="1.6" fill="#2b2b33"/><circle cx="62" cy="40" r="3" fill="#4a4a52"/><circle cx="62" cy="47" r="2" fill="#4a4a52"/><text x="18" y="29" font-size="9" fill="#e0607a">♪</text><text x="58" y="27" font-size="8" fill="#3d86b8">♫</text>`,
  backpacker:`<g transform="translate(56,42) rotate(6)"><path d="M-8-5L0-7l8 2v10L0 7l-8-2z" fill="#f4e9cc"/><path d="M-5 2q4-4 8-1" stroke="#d65a4e" stroke-width=".9" fill="none" stroke-dasharray="1.4 1"/></g>`,
  auntie:`<g transform="translate(0,-3.6)"><path d="M15 7q6.2-4.4 12.5 0q6.2-4.4 12.5 0q6.2-4.4 12.5 0q6.2-4.4 12.5 0l-1 4.6H16z" fill="#d6403a"/><path d="M15 7q6.2-4.4 12.5 0v4.6H16zM40 7q6.2-4.4 12.5 0v4.6H40z" fill="#fbfaf6"/></g><g transform="translate(40,50)"><rect x="-14" y="-3" width="28" height="6" rx="1.4" fill="#4a3a30"/><path d="M-9-3l-2-8M-3-3l-1-9M3-3l1-9M9-3l2-8" stroke="#c9a876" stroke-width="1.1"/><circle cx="-10" cy="-12" r="2.2" fill="#d9774b"/><circle cx="-4" cy="-13" r="2.2" fill="#c85a3a"/><circle cx="4" cy="-13" r="2.2" fill="#e8a33a"/><circle cx="11" cy="-12" r="2.2" fill="#d9774b"/></g>`,
  teafarmer:`<g transform="translate(25,47)"><ellipse rx="6.4" ry="5" fill="#7a4b36"/><path d="M6-2q6-3 8-8l2 1q-2 8-9 10z" fill="#7a4b36"/><path d="M-6-2q-6 0-5 5" stroke="#7a4b36" stroke-width="2" fill="none"/><circle cy="-5.4" r="1.6" fill="#5a3826"/></g>`,
  mazu:`<path d="M20 52h40" stroke="#8a5a33" stroke-width="2.2" stroke-linecap="round"/><path d="M24 52v-7h10v7M46 52v-7h10v7" fill="#c8453a"/><path d="M22 45h14M44 45h14" stroke="#f2c14e" stroke-width="1.6"/>`,
  migrant:`<path d="M30.5 22.6l4.6 2.6v17l-6.8-1.6zM49.5 22.6l-4.6 2.6v17l6.8-1.6z" fill="#e2d24a"/><path d="M29.6 32h4.4M46 32h4.4M29.2 40h4.8M46 40h4.8" stroke="#fbfaf6" stroke-width="2"/><rect x="26" y="47" width="28" height="4.4" rx="1.4" fill="#7a5a36"/><rect x="31" y="47.8" width="4" height="3" fill="#5a4030"/><rect x="45" y="47.8" width="4" height="3" fill="#5a4030"/>`,
  atayal:`<path d="M58 14Q48 30 58 48" stroke="#7a4a26" stroke-width="1.9" fill="none"/><path d="M58 14L58 48" stroke="#d9cfc0" stroke-width=".7"/><path d="M58 31H44" stroke="#c9a876" stroke-width="1.3"/><path d="M44 31l4-2v4z" fill="#c9ced2"/><g transform="translate(23,45)"><path d="M-6-6h12l-1.6 12h-8.8z" fill="#c8302a"/><path d="M-4-1l2 2l-2 2l-2-2zM2-1l2 2l-2 2l-2-2z" fill="#fbf6ea"/></g>`,
  w_sister:`<g transform="translate(27,43) rotate(-7)"><rect x="-9" y="-7" width="18" height="14" rx="1.4" fill="#7a4a5a"/><rect x="-7" y="-5" width="6" height="10" fill="#fbfaf6"/><rect x="1" y="-5" width="6" height="10" fill="#fbfaf6"/><circle cx="-4" cy="-1" r="1.8" fill="#e8c39c"/><circle cx="4" cy="-1" r="1.8" fill="#e8c39c"/><path d="M-6.4 4q2.4-2.6 4.8 0M1.6 4q2.4-2.6 4.8 0" stroke="#7a8a9a" stroke-width="1.4" fill="none"/></g><path d="M56 24l1.4-1.4a1.3 1.3 0 0 1 1.9 1.9L56 28l-3.3-3.3a1.3 1.3 0 0 1 1.9-1.9z" fill="#e58aa0"/>`,
  w_tower:`<g transform="translate(26,44)"><path d="M-8 12h16M-6.4 12V-10h12.8V12" fill="#e8e2d4" stroke="#9a8a76"/><path d="M-8.4-10h16.8l-2.4-4H-6z" fill="#8a5a3a"/><path d="M-4-4h3v4h-3zM1-4h3v4H1zM-4 3h3v4h-3zM1 3h3v4H1z" fill="#5a6a7a"/></g>`,
  w_mlm:`<g transform="translate(25,48)"><rect x="-8" y="0" width="16" height="8" rx="1.2" fill="#d9607a"/><rect x="-6" y="-8" width="12" height="8" rx="1.2" fill="#f2a0b4"/><rect x="-4" y="-15" width="8" height="7" rx="1.2" fill="#fbfaf6" stroke="#e58aa0"/><circle cy="-11.4" r="1.8" fill="#d9607a"/></g>`,
  w_survey:`<g transform="translate(26,47)"><path d="M-8-6h16l-1.6 13h-12.8z" fill="#5aa04a"/><ellipse cy="-6" rx="8" ry="1.8" fill="#3f7a34"/><path d="M0-1l1.6 3l3.4.5l-2.4 2.4l.6 3.4L0 6.6l-3.2 1.7l.6-3.4L-5 2.5l3.4-.5z" fill="#fbfaf6" transform="translate(0,-3) scale(.8)"/></g>`,
  w_swing:`<path d="M14 22q-6 10 0 22M66 22q6 10 0 22" stroke="#e8913a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-dasharray="3 2.4"/><path d="M34.6 8.2q5.4-2 10.8 0l-.3 2.2q-5.1-1.8-10.2 0z" fill="#fbfaf6"/>`,
  w_influencer:`<circle cx="58" cy="24" r="8.6" fill="none" stroke="#fbfaf6" stroke-width="2.6"/><circle cx="58" cy="24" r="8.6" fill="none" stroke="#e8c9d2" stroke-width=".8"/><path d="M58 33v10" stroke="#3b3b3b" stroke-width="1.6"/>`,
  w_monk:`<path d="M29 23l18 13-3 5L27 29z" fill="#e8913a"/><path d="M29 23l18 13" stroke="#c96a26" stroke-width="1.2"/>`,
  ranger:`<path d="M54 44L64 18" stroke="#7a5a36" stroke-width="1.8" stroke-linecap="round"/><circle cx="64" cy="15" r="7" fill="#cfe4ec" opacity=".55" stroke="#7a9aaa" stroke-width="1.2"/><path d="M59 12q5 3 10 0M59 18q5-3 10 0" stroke="#9ab2c4" stroke-width=".6" fill="none"/><ellipse cx="26" cy="46" rx="3.4" ry="2.7" fill="#7a5a3a"/><circle cx="21.6" cy="42.4" r="1.5" fill="#7a5a3a"/><circle cx="25" cy="41.4" r="1.5" fill="#7a5a3a"/><circle cx="28.6" cy="42.4" r="1.5" fill="#7a5a3a"/>`,
  volcano:`<g transform="translate(23,44) scale(1.3)"><path d="M-11 11L-3-6h6l8 17z" fill="#6a5a52"/><path d="M-3-6h6l-1.6 4h-2.8z" fill="#e86f3a"/><path d="M0-2q-1 5 1 8M-1-6q-3-4 0-8M2-6q3-4 0-8" stroke="#e86f3a" stroke-width="1.4" fill="none" stroke-linecap="round"/></g><path d="M30 24l18 14-2.6 4.4L28 29z" fill="#3d6aa8"/>`,
  consort:`<g transform="translate(24,41) rotate(-18) scale(1.3)"><path d="M0 10L-9-8Q0-13 9-8Z" fill="#f6d9e2"/><path d="M0 10L-6-9M0 10V-11M0 10L6-9" stroke="#c98aa0" stroke-width=".8"/><circle cy="-6" r="2" fill="#e0607a"/></g>`,
  kungfu:`<g transform="translate(58,42)"><rect x="-2.6" y="-16" width="5.2" height="30" rx="2" fill="#a8763e"/><path d="M-2.6-8h-7M2.6-4h7M-2.6 4h-6" stroke="#8a5f30" stroke-width="2.6" stroke-linecap="round"/><path d="M0 14v6M-5 20h10" stroke="#7a4a26" stroke-width="2"/></g><circle cx="27" cy="36" r="4.2" fill="#f0c49c"/><path d="M24 34.4h6M24 37.4h6" stroke="#d9a878" stroke-width=".8"/>`,
};
for(const k in FIG){ if(PEOPLE[k]) PEOPLE[k].art = figure(Object.assign({},FIG[k],
  {fabric:FIG_FABRIC[k], pose:FIG[k].pose||FIG_POSE[k], detail:FIG_DETAIL[k], job:FIG_JOB[k]}, FIG_LAYER[k]||{})); }
PEOPLE.w_couple.art = `<g transform="translate(-11,4) scale(.93)">${figure({skin:SK.l,hc:'#3b2a1a',style:'ponytail',robe:'#e98aa0',sash:'#c45a78',mouth:'open',fabric:'floral',inner:'#fff3f6',
  extra:`<path d="M36.1 10.1l2.7 1.1M43.9 10.1l-2.7 1.1" stroke="#3b2a1a" stroke-width=".9" stroke-linecap="round"/>`})}</g>`
  + `<g transform="translate(22,7) scale(.89)">${figure({skin:SK.m,hc:'#2b2420',style:'short',robe:'#5b86c0',sash:'#3a6396',fabric:'stripe',inner:'#eaf2f8',buttons:'#3a6396'})}</g>`
  + `<g transform="translate(40,20)"><path d="M-1 5Q-9-2-6-7Q-3-10 0-6L-1.6-2L1.4-4L-.6 0L1.8 1.4Z" fill="#e0607a"/><path d="M1 5Q9-2 6-7Q3-10 0-6L1.4-4L-.6 0L1.8 1.4Z" fill="#c8455e"/></g>`
  + `<path d="M14 14q4-4 8 0M58 12q4-4 8 0" stroke="#8a7a6a" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
