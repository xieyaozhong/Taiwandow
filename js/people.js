'use strict';
/* 台灣道 — 角色造型
   全部原創程序化繪製、台灣在地題材。每個人有自己的穿著：上衣、外套背心、褲裙、鞋子分件畫，
   頭身比拉長、站姿與手勢由骨架推算，道具握在手上；靠服裝輪廓、帽子與道具一眼辨識身分。 */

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
    case 'sunhat': return `<ellipse cx="40" cy="9.6" rx="11.6" ry="2.6" fill="${c}"/><path d="M34.4 9.4Q34.8 3.6 40 3.4Q45.2 3.6 45.6 9.4Z" fill="${c}"/><path d="M34.6 8.2Q40 9.6 45.4 8.2" stroke="${shade(c,.35)}" stroke-width="1.2" fill="none"/><path d="M29.4 9.4Q40 12.6 50.6 9.4" stroke="${shade(c,.15)}" stroke-width=".6" fill="none"/>`;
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
  banner:`<path d="M54 6V56" stroke="#7a4a26" stroke-width="1.3"/><rect x="54.8" y="7" width="8.6" height="24" fill="#f4efe4" stroke="#c8453a" stroke-width=".7"/>${['鐵','口','直','斷'].map((c,i)=>`<text x="59.1" y="${12.6+i*5.4}" text-anchor="middle" font-size="4.3" font-weight="900" font-family="serif" fill="#3b2a1a">${c}</text>`).join('')}`,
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
  banner:`<path d="M57 31.4v3M59.4 31.4v3.6M61.8 31.4v3" stroke="#c8453a" stroke-width=".7"/>`,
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
/* ---------- 人物建模 v2：骨架＋服裝分件 ----------
   頭身比約 1:4.4（頭縮小、脖子與身體拉長）；上衣、下身、鞋子、外層分件繪製，
   手臂用兩節骨架（肩→肘→手）由手的位置反推手肘，道具一定握在手上。
   光從左上來：右側自動加陰影、左側加一道高光。 */
const BUILD = { m:{ws:7.5,ww:5.6,hw:6.5}, f:{ws:6.8,ww:4.8,hw:6.4}, big:{ws:8.9,ww:7.9,hw:8.2}, slim:{ws:7.1,ww:5.1,hw:5.9} };
const SHO_Y=23.4, WAIST_Y=34.6, HIP_Y=38.6, KNEE_Y=48.6, ANK_Y=56.7, ARM_A=9.7, ARM_B=9.5;
const HEAD_T='translate(40 17.6) scale(.88) translate(-40 -19.25)';
const r1 = v => Math.round(v*100)/100;
function ik(S, H, a=ARM_A, b=ARM_B){
  const dx=H[0]-S[0], dy=H[1]-S[1], d=Math.hypot(dx,dy)||.01, ux=dx/d, uy=dy/d;
  if(d>=a+b-.05){ const k=a/(a+b); return {E:[S[0]+dx*k, S[1]+dy*k], H:[S[0]+ux*(a+b), S[1]+uy*(a+b)]}; }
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
function legPath(hx, kx, ax, wt, wk, wa, y0=HIP_Y-1.2, ya=ANK_Y){
  return `M${r1(hx-wt/2)} ${y0}L${r1(kx-wk/2)} ${KNEE_Y}L${r1(ax-wa/2)} ${ya}L${r1(ax+wa/2)} ${ya}L${r1(kx+wk/2)} ${KNEE_Y}L${r1(hx+wt/2)} ${y0}Z`;
}
function shoeSVG(ax, dir, kind, c, sk){
  const x=ax+dir*.5, base=`M${r1(x-2.4)} 58.7Q${r1(x-2.6)} 56.6 ${r1(x-.8)} 56.2L${r1(x+.8)} 56.2Q${r1(x+2.6)} 56.6 ${r1(x+2.4)} 58.7Z`;
  switch(kind){
    case 'sneaker': return `<path d="${base}" fill="#f6f4ee"/><path d="M${r1(x-2.3)} 57.4Q${r1(x)} 56.6 ${r1(x+2.3)} 57.4" stroke="${c}" stroke-width=".9" fill="none"/><path d="M${r1(x-2.5)} 58.4H${r1(x+2.5)}" stroke="#c9c2b4" stroke-width=".7"/>`;
    case 'slipper': return `<path d="M${r1(x-2.6)} 58.8H${r1(x+2.6)}" stroke="#f6f4ee" stroke-width="1.2" stroke-linecap="round"/><path d="M${r1(x-1.7)} 58.1Q${r1(x-1.9)} 56.3 ${r1(x)} 56.1Q${r1(x+1.9)} 56.3 ${r1(x+1.7)} 58.1Z" fill="${sk}"/><path d="M${r1(x-1.9)} 57.6Q${r1(x)} 56.2 ${r1(x+1.9)} 57.6" stroke="#2f6fb5" stroke-width="1.15" fill="none"/>`;
    case 'boot': return `<path d="M${r1(x-1.9)} 51.6H${r1(x+1.9)}L${r1(x+2.1)} 56.4Q${r1(x+2.7)} 56.8 ${r1(x+2.5)} 58.7H${r1(x-2.5)}Q${r1(x-2.7)} 56.8 ${r1(x-2.1)} 56.4Z" fill="${c}"/><path d="M${r1(x-2.6)} 58.3H${r1(x+2.6)}M${r1(x-1.9)} 52.4H${r1(x+1.9)}" stroke="${shade(c,.3)}" stroke-width=".6"/>`;
    case 'cloth': return `<path d="${base}" fill="${c}"/><path d="M${r1(x-2.6)} 58.4H${r1(x+2.6)}" stroke="#f2efe6" stroke-width=".8"/>`;
    case 'heel': return `<path d="M${r1(x-1.6)} 58.4Q${r1(x-1.8)} 56.4 ${r1(x)} 56.2Q${r1(x+2.4)} 56.5 ${r1(x+2.3)} 58.4Z" fill="${c}"/><path d="M${r1(x-1.4)} 58.4V59.2" stroke="${shade(c,.3)}" stroke-width=".7"/>`;
    case 'pot': return `<path d="${base}" fill="${c}"/><path d="M${r1(x-.9)} 58.6L${r1(x-.6)} 60.4H${r1(x+.6)}L${r1(x+.9)} 58.6Z" fill="#f2efe6"/>`;   // 花盆底鞋
    case 'bare': return `<path d="M${r1(x-1.8)} 58.4Q${r1(x-2)} 56.4 ${r1(x)} 56.2Q${r1(x+2)} 56.4 ${r1(x+1.8)} 58.4Z" fill="${sk}"/>`;
    default: return `<path d="${base}" fill="${c}"/><path d="M${r1(x-1.4)} 56.9Q${r1(x)} 56.4 ${r1(x+1.4)} 56.9" stroke="#fff" stroke-width=".5" fill="none" opacity=".3"/><path d="M${r1(x-2.5)} 58.3H${r1(x+2.5)}" stroke="${shade(c,.35)}" stroke-width=".55"/>`;
  }
}
// 手臂：袖子型態 long / short / none / rolled / wide
function armSVG(S, E, H, sl, c, sk, trim, glove){
  const P=(t,A=S,B=E)=>[A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t];
  const line=(pts,w,col,op='')=>`<path d="M${pts.map(p=>r1(p[0])+' '+r1(p[1])).join('L')}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"${op}/>`;
  const hand=`<ellipse cx="${r1(H[0])}" cy="${r1(H[1])}" rx="1.75" ry="1.9" fill="${glove||sk}"/><path d="M${r1(H[0]-.7)} ${r1(H[1]-1.3)}q-.6 .9 -.3 1.9" stroke="${shade(glove||sk,.28)}" stroke-width=".45" fill="none"/>`;
  let s='';
  if(sl==='none'){ s+=line([S,E,H],2.9,sk)+line([S,E],2.9,shade(sk,.08),' opacity=".4"'); }
  else if(sl==='short'){
    s+=line([E,H],2.8,sk)+line([P(.3),E],2.9,sk);
    const dx=E[0]-S[0], dy=E[1]-S[1], d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d, nx=-uy, ny=ux, Lg=d*.6;
    const pt=(a,bb)=>r1(S[0]+ux*a+nx*bb)+' '+r1(S[1]+uy*a+ny*bb);
    // 短袖：貼著肩線的梯形袖子，袖口平、略外擴
    s+=`<path d="M${pt(-1.4,2.05)}Q${pt(-2.6,0)} ${pt(-1.4,-2.05)}L${pt(Lg,-2.55)}L${pt(Lg,2.55)}Z" fill="${c}"/><path d="M${pt(Lg-.5,-2.5)}L${pt(Lg-.5,2.5)}" stroke="${shade(c,.2)}" stroke-width=".7"/><path d="M${pt(.4,1.4)}L${pt(Lg-.8,1.8)}" stroke="#000" stroke-width=".5" opacity=".12"/>`;
  }
  else if(sl==='rolled'){ s+=line([E,H],2.8,sk)+line([S,E],4,shade(c,.12))+line([S,E],3.4,c)+line([P(.86),P(1.08)],4,trim||tint(c,.25)); }
  else if(sl==='wide'){
    const dx=H[0]-E[0], dy=H[1]-E[1], d=Math.hypot(dx,dy)||1, nx=-dy/d, ny=dx/d, C=[H[0]-dx/d*1.3, H[1]-dy/d*1.3], w0=2.2, w1=3.6;
    s+=line([S,E],4.6,shade(c,.12))+line([S,E],4,c);
    s+=`<path d="M${r1(E[0]+nx*w0)} ${r1(E[1]+ny*w0)}L${r1(C[0]+nx*w1)} ${r1(C[1]+ny*w1)}Q${r1(C[0]+dx/d*.8)} ${r1(C[1]+dy/d*.8)} ${r1(C[0]-nx*w1)} ${r1(C[1]-ny*w1)}L${r1(E[0]-nx*w0)} ${r1(E[1]-ny*w0)}Z" fill="${c}"/>`;
    s+=`<path d="M${r1(C[0]+nx*w1)} ${r1(C[1]+ny*w1)}L${r1(C[0]-nx*w1)} ${r1(C[1]-ny*w1)}" stroke="${trim||shade(c,.25)}" stroke-width=".9"/>`;
    s+=`<path d="M${r1(E[0])} ${r1(E[1])}L${r1(C[0]+nx*.6)} ${r1(C[1]+ny*.6)}" stroke="#000" stroke-width=".45" opacity=".15"/>`;
  }
  else { s+=line([S,E,H],3.9,shade(c,.12))+line([S,E,H],3.3,c)+line([P(.8,E,H),P(.94,E,H)],3.6,trim||shade(c,.18)); }
  return s+hand;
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
  t.hem = t.hem || (isRobe?57:(t.k==='tank'||t.k==='jersey'?38.8:40.2));
  const bt=Object.assign({k:isRobe?'none':'pants', c:'#4a4f5a'}, o.bot||{});
  const shoe=Object.assign({k:'shoe', c:'#4a3a30'}, o.shoe||{});
  const L=o.layer||null;
  // 腳的位置（站姿）
  const st=o.stance||'stand', spread = st==='wide'?4.6:st==='step'?3.6:3.0;
  const ankL=[40-spread, ANK_Y], ankR=[40+spread+(st==='step'?.8:0), ANK_Y];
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
  let s=`<ellipse cx="40" cy="58.7" rx="${r1(b.hw+4)}" ry="1.3" fill="#3b2a1a" opacity=".1"/>`;
  s+=o.under||'';                                                    // 最後面：背包、背景道具
  if(['long','bob','ponytail','curly'].includes(o.style)) s+=`<g transform="${HEAD_T}">${figHair(o.style,o.hc)}</g>`;
  // 下身
  const hip=b.hw*.5;
  if(bt.k==='pants'||bt.k==='wide'||bt.k==='shorts'||bt.k==='leggings'){
    const wide=bt.k==='wide', wt=wide?6.2:5.2, wk=wide?5.8:4.1, wa=wide?6:3.6;
    const kL=40-hip*.75-(st==='wide'?.8:0), kR=40+hip*.75+(st!=='stand'?.9:0);
    if(bt.k==='shorts'){
      s+=`<path d="${legPath(40-hip,kL,ankL[0],3,2.8,2.4,44)}" fill="${sk}"/><path d="${legPath(40+hip,kR,ankR[0],3,2.8,2.4,44)}" fill="${shade(sk,.07)}"/>`;
      s+=`<path d="M${r1(40-b.hw-.2)} ${WAIST_Y}H${r1(40+b.hw+.2)}L${r1(40+b.hw+1.4)} 47.2H40.9L40 42.6L39.1 47.2H${r1(40-b.hw-1.4)}Z" fill="${bt.c}"/><path d="M40 42.6L40.9 47.2H${r1(40+b.hw+1.4)}L${r1(40+b.hw+.2)} ${WAIST_Y}H40Z" fill="#000" opacity=".1"/>`;
    } else {
      s+=`<path d="${legPath(40-hip,kL,ankL[0],wt,wk,wa)}" fill="${bt.c}"/><path d="${legPath(40+hip,kR,ankR[0],wt,wk,wa)}" fill="${shade(bt.c,.1)}"/>`;
      s+=`<path d="M${r1(40-b.hw-.2)} ${WAIST_Y}H${r1(40+b.hw+.2)}L${r1(40+hip+wt/2)} ${HIP_Y}L40 41.4L${r1(40-hip-wt/2)} ${HIP_Y}Z" fill="${bt.c}"/>`;
      s+=`<path d="M${r1(40-hip)} 42L${r1(kL)} ${KNEE_Y}L${r1(ankL[0])} 55.8" stroke="#fff" stroke-width=".45" fill="none" opacity=".22"/><path d="M${r1(40+hip)} 42L${r1(kR)} ${KNEE_Y}L${r1(ankR[0])} 55.8" stroke="#000" stroke-width=".45" fill="none" opacity=".15"/>`;
      if(bt.cuff) s+=`<path d="M${r1(ankL[0]-wa/2)} 55.6H${r1(ankL[0]+wa/2)}M${r1(ankR[0]-wa/2)} 55.6H${r1(ankR[0]+wa/2)}" stroke="${bt.cuff}" stroke-width="1.1"/>`;
    }
  } else if(bt.k==='skirt'||bt.k==='longskirt'){
    const yh=bt.k==='skirt'?(bt.len||47.6):(bt.len||54), sw=bt.k==='skirt'?8.4:9.6;
    s+=`<path d="${legPath(40-hip*.6,38,ankL[0]+.3,3,2.6,2.3,44)}" fill="${bt.leg||sk}"/><path d="${legPath(40+hip*.6,42,ankR[0]-.3,3,2.6,2.3,44)}" fill="${shade(bt.leg||sk,.07)}"/>`;
    s+=`<path d="M${r1(40-b.ww-.4)} ${WAIST_Y-.2}H${r1(40+b.ww+.4)}L${r1(40+sw)} ${yh}Q40 ${r1(yh+1.3)} ${r1(40-sw)} ${yh}Z" fill="${bt.c}"/>`;
    s+=`<path d="M40.6 ${WAIST_Y}L${r1(40+sw)} ${yh}Q${r1(40+sw*.5)} ${r1(yh+1)} 41.6 ${r1(yh+.9)}Z" fill="#000" opacity=".1"/><path d="M37.6 37Q36.4 ${r1(yh-4)} 35.2 ${r1(yh+.4)}M42.6 37Q43.6 ${r1(yh-4)} 45 ${r1(yh+.4)}" stroke="#000" stroke-width=".45" fill="none" opacity=".15"/>`;
    if(bt.pat) s+=bt.pat;
  }
  if(t.k==='dress' && t.hem<54) s+=`<path d="${legPath(40-hip*.6,38.4,ankL[0]+.3,3,2.6,2.3,44)}" fill="${sk}"/><path d="${legPath(40+hip*.6,41.6,ankR[0]-.3,3,2.6,2.3,44)}" fill="${shade(sk,.07)}"/>`;
  // 鞋
  s+=shoeSVG(ankL[0],-1,shoe.k,shoe.c,sk)+shoeSVG(ankR[0],1,shoe.k,shoe.c,sk);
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
  // 手臂（外套袖子顏色優先）
  const slc=(L&&['jacket','suit','coat','cardigan'].includes(L.k))?L.c:t.c, slk=(L&&['jacket','suit','coat','cardigan'].includes(L.k))?(L.sl||'long'):t.sl;
  s+=armSVG(SL,aL.E,aL.H,slk,slc,sk,t.cuff||o.trim,o.glove)+armSVG(SR,aR.E,aR.H,slk,shade(slc,.05),sk,t.cuff||o.trim,o.glove);
  // 頭
  s+=`<g transform="${HEAD_T}">${headSVG(o,sk)}</g>`;
  // 道具：跟著手走
  if(o.acc&&FIG_ACC[o.acc]){
    let dx=0, dy=0;
    if(GRIP){ dx=aR.H[0]-GRIP[0]; dy=aR.H[1]-GRIP[1]; }
    const art=FIG_ACC[o.acc]+(FIG_ACC_DETAIL[o.acc]||'');
    s+= (dx||dy) ? `<g transform="translate(${r1(dx)} ${r1(dy)})">${art}</g>` : art;
    if(GRIP) s+=`<ellipse cx="${r1(aR.H[0])}" cy="${r1(aR.H[1])}" rx="1.75" ry="1.9" fill="${o.glove||sk}"/>`;
    if(HOLD&&pose==='front') s+=[aL.H,aR.H].map(h=>`<ellipse cx="${r1(h[0])}" cy="${r1(h[1])}" rx="1.75" ry="1.9" fill="${o.glove||sk}"/>`).join('');
  }
  s+=o.front||'';
  return s;
}
function headSVG(o, sk){
  let s='';
  s+=`<ellipse cx="34.7" cy="13.2" rx="1" ry="1.6" fill="${sk}"/><ellipse cx="45.3" cy="13.2" rx="1" ry="1.6" fill="${sk}"/><path d="M34.6 12.4q.7 .8 .1 1.7M45.4 12.4q-.7 .8 -.1 1.7" stroke="${shade(sk,.28)}" stroke-width=".4" fill="none"/>`;
  s+=`<path d="M34.8 11.4Q34.8 5.4 40 5.2Q45.2 5.4 45.2 11.4Q45.2 16.8 42.6 18.6Q40 19.9 37.4 18.6Q34.8 16.8 34.8 11.4Z" fill="${sk}"/><path d="M43.6 7.4Q45.4 11 44.6 15.4Q43.8 17.8 42.2 18.8Q44.2 16 44.2 11.6Q44.2 9 43.6 7.4Z" fill="#000" opacity=".06"/>`;
  if(o.style&&!['long','bob','ponytail','curly'].includes(o.style)) s+=figHair(o.style,o.hc);
  if(['long','bob','ponytail','curly'].includes(o.style)) s+=`<path d="M34.8 11.2Q35 5 40 4.8Q45 5 45.2 11.2Q43.6 8.4 40.4 8.6Q37 8.4 34.8 11.2Z" fill="${o.hc}"/>`;
  if(o.hat) s+=figHat(o.hat,o.hatc||'#8a6a4a');
  if(o.hat) s+=`<path d="M35.4 10.9Q40 12 44.6 10.9L44.6 11.7Q40 12.7 35.4 11.7Z" fill="#3b2a1a" opacity=".1"/>`;
  const browC=o.browc||o.hc||'#3b2a1a';
  if(!o.sunglasses) s+=`<path d="M36.2 10.7q1.2 -.7 2.5 -.2M41.3 10.5q1.3 -.5 2.5 .2" stroke="${browC}" stroke-width=".75" fill="none" stroke-linecap="round"/>`;
  if(o.sunglasses) s+=`<path d="M35.3 11.3h3.9a1.5 1.5 0 0 1 -.4 3h-3.1a1.5 1.5 0 0 1 -.4 -3Z M40.8 11.3h3.9a1.5 1.5 0 0 1 -.4 3h-3.1a1.5 1.5 0 0 1 -.4 -3Z" fill="#2b2b33"/><path d="M39.2 11.9h1.6M35.3 11.8l-1 -.4M44.7 11.8l1 -.4" stroke="#2b2b33" stroke-width=".7" fill="none"/><path d="M36.2 11.8l1.8 -.4M41.7 11.8l1.8 -.4" stroke="#fff" stroke-width=".5" opacity=".55"/>`;
  else if(o.eyes==='happy') s+=`<g class="eye"><path d="M36.2 13q1.2 -1.4 2.4 0" stroke="#3a2c22" stroke-width=".9" fill="none" stroke-linecap="round"/></g><g class="eye"><path d="M41.4 13q1.2 -1.4 2.4 0" stroke="#3a2c22" stroke-width=".9" fill="none" stroke-linecap="round"/></g>`;
  else s+=`<g class="eye"><ellipse cx="37.4" cy="12.7" rx=".7" ry="1.05" fill="#33261c"/><circle cx="37.62" cy="12.35" r=".24" fill="#fff"/></g><g class="eye"><ellipse cx="42.6" cy="12.7" rx=".7" ry="1.05" fill="#33261c"/><circle cx="42.82" cy="12.35" r=".24" fill="#fff"/></g>`;
  s+=`<path d="M40.25 13.9q.35 .8 -.15 1.25" stroke="${shade(sk,.38)}" stroke-width=".5" fill="none" stroke-linecap="round"/>`;
  if(o.mouth==='open') s+=`<path d="M38.7 16.1q1.3 .9 2.6 0q-.25 1.7 -1.3 1.7t-1.3 -1.7z" fill="#8a3a2e"/><ellipse cx="40" cy="17.3" rx=".62" ry=".38" fill="#e88a8a"/>`;
  else if(o.mouth!=='none') s+=`<path d="M38.7 16.2q1.3 1 2.6 0" stroke="#8a3a2e" stroke-width=".75" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="36.1" cy="14.9" rx="1.25" ry=".75" fill="#f49a94" opacity=".32"/><ellipse cx="43.9" cy="14.9" rx="1.25" ry=".75" fill="#f49a94" opacity=".32"/>`;
  if(o.glasses) s+=`<g fill="#fff" fill-opacity=".13" stroke="${o.glasses}" stroke-width=".7"><circle cx="37.4" cy="12.7" r="2.05"/><circle cx="42.6" cy="12.7" r="2.05"/></g><path d="M39.45 12.5h1.1M35.35 12.3l-1.1 -.4M44.65 12.3l1.1 -.4" stroke="${o.glasses}" stroke-width=".7" fill="none"/><path d="M41.9 11.5l1.4 2.2" stroke="#fff" stroke-width=".5" opacity=".6"/>`;
  if(o.mustache) s+=`<path d="M37.9 15.35q1.05 -.75 2.1 -.1q1.05 -.65 2.1 .1q-.95 .75 -2.1 .15q-1.15 .6 -2.1 -.15z" fill="${o.mustache}"/>`;
  if(o.beard) s+=`<path d="M36.2 15.6Q36 20.6 40 22.4Q44 20.6 43.8 15.6Q42.8 18.9 40 19.2Q37.2 18.9 36.2 15.6Z" fill="${o.beard}"/><path d="M38.2 19.4q.3 1.4 -.2 2.4M41.8 19.4q-.3 1.4 .2 2.4" stroke="${shade(o.beard,.18)}" stroke-width=".45" fill="none" opacity=".7"/>`;
  if(o.freckles) s+=`<g fill="#c98a5a" opacity=".65"><circle cx="37.2" cy="14.4" r=".3"/><circle cx="38.5" cy="14.8" r=".3"/><circle cx="41.5" cy="14.8" r=".3"/><circle cx="42.8" cy="14.4" r=".3"/></g>`;
  s+=o.hx||'';
  return s;
}
/* 道具握持：側拿（右手）的手位置，以及雙手捧在身前的手位置 */
const FIG_GRIP = {phone:[49.6,41],megaphone:[46.4,33.6],cup:[49.2,38.6],guitar:[48.6,36.6],
  briefcase:[53,40.6],staff:[51.6,34],wheat:[51,44],bag:[49.4,40],envelope:[49.4,38],lantern:[49.6,43.4],
  drink:[49.8,40.4],banner:[54,34],spoon:[51,40],flag:[53,32],photo:[49.2,40],card:[49.2,40],
  bottle:[50.4,40.4],clipboard:[49.2,40],selfie:[51.4,39.4],tablet:[49.4,40],hourglass:[50.2,42.4],bird:[50.8,27.4]};
const FIG_HOLD = {camera:[[34.2,37.2],[45.8,37.2]], book:[[34,38.4],[46,38.4]], map:[[32.2,37.6],[47.8,37.6]],
  bowl:[[34,38.8],[46,38.8]], binoculars:[[34.6,34.6],[45.4,34.6]], steering:[[30.6,47],[49.4,47]], fish:[[30,38.6],[50,37]], incense:[[39.2,33.4],[40.8,33.4]]};

/* ---------- 每位角色：身形、服裝分件、姿勢、道具 ---------- */
const FGOLD='#e2b84a';
const redEnv=(x,y,r=0)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect x="-3.2" y="-4.6" width="6.4" height="9.2" rx=".7" fill="#d6403a"/><circle cy=".4" r="1.7" fill="#f2c14e"/><path d="M-3.2 -2.6L0 -.8L3.2 -2.6" stroke="#a82e28" stroke-width=".5" fill="none"/></g>`;
const FIG = {
  /* ---- 旅人 ---- */
  photo:{skin:SK.l,hc:'#2b2420',style:'messy',top:{k:'tee',c:'#ece6d6'},layer:{k:'vest',c:'#71804c',hem:41.4,pockets:1},
    bot:{k:'pants',c:'#8a7f63'},shoe:{k:'sneaker',c:'#71804c'},belt:'#5a4a36',acc:'camera',
    under:`<path d="M22.6 31L17 57.6M22.6 31L28.2 57.6M22.6 31V57.6" stroke="#3b3b40" stroke-width="1.2" stroke-linecap="round"/><rect x="19.8" y="28.4" width="5.6" height="3" rx=".8" fill="#3b3b40"/>`,
    bx:`<path d="M35.6 21.4Q34 30 37.6 35.6M44.4 21.4Q46 30 42.4 35.6" stroke="#3b3b40" stroke-width=".7" fill="none"/>`,
    front:`<path d="M57 9l1.4 2.8l3 .4l-2.2 2.1l.6 3l-2.8-1.5l-2.7 1.5l.5-3l-2.2-2.1l3.1-.4z" fill="#f2c14e"/>`},
  courier:{build:'big',skin:SK.l,hc:'#2b2420',style:'short',hat:'cap',hatc:'#f08a3e',mouth:'open',top:{k:'track',c:'#f08a3e',sl:'long',cuff:'#c96a26'},
    bot:{k:'pants',c:'#3a3f47'},shoe:{k:'sneaker',c:'#f08a3e'},acc:'phone',
under:`<rect x="27.4" y="12.4" width="25.2" height="23" rx="2.4" fill="#2f8f88"/><rect x="27.4" y="12.4" width="25.2" height="4.6" rx="2" fill="#24736d"/><path d="M29.6 14.7h20.8" stroke="#bfe6df" stroke-width=".8" stroke-dasharray="2.4 1.4"/><path d="M27.4 24h2.4M50.2 24h2.4" stroke="#24736d" stroke-width="1.2"/>`,
    bx:`<path d="M34.4 21.2L33.6 33.4M45.6 21.2L46.4 33.4" stroke="#24736d" stroke-width="1.7"/><rect x="42.4" y="25" width="4" height="2.6" rx=".5" fill="#fbfaf6"/><path d="M43 26.3h2.8" stroke="#d97a2f" stroke-width=".5"/>`},
  foodie:{build:'f',skin:SK.l,hc:'#5a3826',style:'long',mouth:'open',top:{k:'blouse',c:'#f6c8d4',sl:'short',pat:'dots'},
    bot:{k:'skirt',c:'#d65a7e'},shoe:{k:'shoe',c:'#c45a78'},acc:'phone',hands:[[31.8,37.4]],
    front:`<g transform="translate(29.4,35.2)"><path d="M-6.4 -1.8h12.8q-.6 5.4 -6.4 5.4q-5.8 0 -6.4 -5.4z" fill="#d6403a"/><ellipse cy="-1.8" rx="6.4" ry="1.6" fill="#f6d488"/><path d="M-4.4 -2.4q2 -1.4 4 0t4.4 0" stroke="#e8a33a" stroke-width="1" fill="none"/><path d="M1.6 -2.4L6 -10.4M3.2 -2.2L7.4 -9.8" stroke="#b8834a" stroke-width=".9" stroke-linecap="round"/><path d="M-3 -4q-.8 -2 0 -3.6M0 -4.4q-.8 -2 0 -3.6" stroke="#cdd2d6" stroke-width=".7" fill="none" stroke-linecap="round"/></g><ellipse cx="31.8" cy="37.4" rx="1.75" ry="1.9" fill="${SK.l}"/>
      <path d="M58.4 15.4l1 -1a.95.95 0 0 1 1.35 1.35L58.4 18.1l-2.35 -2.35A.95.95 0 0 1 57.4 14.4z" fill="#e58aa0"/>`},
  chief:{skin:SK.m,hc:'#9a948a',style:'bald',glasses:'#5a4a3a',mouth:'open',top:{k:'shirt',c:'#f2ede0',sl:'short'},sash:'#c8453a',
    bot:{k:'pants',c:'#4a4a55'},shoe:{k:'shoe',c:'#2b2b33'},belt:'#3b2a1a',acc:'megaphone',hands:[[32.4,37.4]],
    bx:`<text x="41.6" y="30.6" font-size="2.9" font-weight="900" fill="#f6e3b4" transform="rotate(37 41.6 30.6)" font-family="serif">里長</text>`,
    front:`<g transform="translate(29.2,38.4) rotate(-10)"><rect x="-4.2" y="-5.6" width="8.4" height="11.2" rx=".8" fill="#c9a876"/><rect x="-3.4" y="-4.4" width="6.8" height="9" fill="#fbfaf6"/><rect x="-1.6" y="-6.4" width="3.2" height="1.8" rx=".5" fill="#8a8a8a"/><path d="M-2.4 -2h4.8M-2.4 0h4.8M-2.4 2h3.2" stroke="#c9bfa9" stroke-width=".5"/></g><ellipse cx="32.4" cy="37.4" rx="1.75" ry="1.9" fill="${SK.m}"/>`},
  grandpa:{skin:SK.m,hc:'#efefe9',browc:'#c9c4bc',style:'bald',glasses:'#7a6a4a',eyes:'happy',mustache:'#efefe9',
    top:{k:'shirt',c:'#f4efe4',sl:'long'},layer:{k:'cardigan',c:'#b89f74',hem:41.8,v:29},bot:{k:'pants',c:'#6a5f52'},shoe:{k:'shoe',c:'#5a4030'},acc:'book',
    under:`<rect x="11.4" y="13" width="16" height="22" rx="1.2" fill="#33523f" stroke="#8a6a3a" stroke-width="1.3"/><path d="M14.4 18.4h10M14.4 22.4h6.6M14.4 26.4h10M14.4 30.4h5.4" stroke="#fbfaf6" stroke-width=".8" opacity=".85"/><path d="M14 35v4.4M25 35v4.4" stroke="#8a6a3a" stroke-width="1.1"/><path d="M27.6 41L33 21.6" stroke="#8a6a3a" stroke-width=".9" stroke-linecap="round"/>`},
  hipster:{build:'f',skin:SK.l,hc:'#3b2a1a',style:'bob',hat:'beret',hatc:'#8d5a4a',glasses:'#3b2a1a',top:{k:'sweater',c:'#d9b54a',sl:'long'},
    bot:{k:'longskirt',c:'#5f6e5a'},shoe:{k:'boot',c:'#6a4030'},acc:'cup',
    bx:`<path d="M34.6 21.4L29.4 35.4" stroke="#e8dcc0" stroke-width=".9"/><path d="M25.4 35h8l-.6 9.6h-6.8z" fill="#efe6d2"/><circle cx="29.2" cy="39.8" r="2.4" fill="#2b2b33"/><circle cx="29.2" cy="39.8" r=".8" fill="#d9b54a"/>`},
  devotee:{build:'f',skin:SK.m,hc:'#2b2420',style:'bun',eyes:'happy',top:{k:'robe',c:'#a793c9',sl:'wide',inner:'#efe9f6',hemw:10.4,pat:'wave'},
    shoe:{k:'cloth',c:'#4a3a52'},pose:'pray',hands:[[38.6,32.4],[41.4,32.4]],acc:'incense',
    bx:`<g fill="#7a4a26">${[0,1,2,3,4,5,6,7,8].map(i=>{const a=(-60+i*15)*Math.PI/180;return `<circle cx="${(40+Math.sin(a)*4.2).toFixed(2)}" cy="${(22.4+Math.cos(a)*3.4).toFixed(2)}" r=".62"/>`}).join('')}</g>`,
    front:`<g transform="translate(22,53) scale(1.05)"><path d="M0 4Q-7 -2 -9 -8Q-3 -7 0 -2Q3 -7 9 -8Q7 -2 0 4Z" fill="#e58aa0"/><path d="M0 4Q-3 -3 0 -9Q3 -3 0 4Z" fill="#f3b8c6"/><path d="M-6 4.6h12" stroke="#6aa35a" stroke-width="1.2" stroke-linecap="round"/></g>`},
  busker:{skin:SK.m,hc:'#1f1a17',style:'long',hat:'band',hatc:'#d65a4e',mouth:'open',top:{k:'tee',c:'#4f7fa8'},
    bot:{k:'pants',c:'#3b4f6e'},shoe:{k:'sneaker',c:'#d65a4e'},acc:'guitar',hands:[[35.4,43.6]],
    bx:`<path d="M34 21.4L47.8 37.8" stroke="#8a5a2a" stroke-width="1.5"/>`,
    under:`<path d="M15 57.6q7-4 14 0l-1.6 1.4H16.6z" fill="#8a5a33"/><circle cx="20" cy="56.6" r="1.4" fill="#f2c14e"/><circle cx="24" cy="57" r="1.2" fill="#e2b84a"/><text x="56" y="16" font-size="9" fill="#4f6f9a">♪</text>`},
  tycoon:{skin:SK.m,hc:'#1f1a17',style:'short',top:{k:'shirt',c:'#fbfaf6',sl:'long'},layer:{k:'suit',c:'#2f3a55',hem:42.6,v:30.6},
    bot:{k:'pants',c:'#2f3a55'},shoe:{k:'shoe',c:'#1f1a17'},acc:'briefcase',
    tdetail:`<path d="M39.3 21.6h1.4l.5 1.3l-.5 6.6l-.7 1.1l-.7 -1.1l-.5 -6.6z" fill="#c8453a"/>`,
    bx:`<path d="M43.6 33.2l3.4 -.4l-.4 1.8h-2.8z" fill="#e58aa0"/>`,
    under:`<g transform="translate(21,47)"><rect x="-6.6" y="-9" width="13.2" height="17.4" rx="2" fill="#34507a"/><path d="M-2.8 -9v-2.8h5.6V-9" stroke="#5a6a7a" stroke-width="1.4" fill="none"/><rect x="-4.6" y="-5.4" width="4" height="3" fill="#f2c14e"/><rect x=".8" y="-.4" width="4" height="3" fill="#e58aa0"/><path d="M-6.6 4h13.2" stroke="#fbfaf6" stroke-width=".7"/><circle cx="-4" cy="9.4" r="1.3" fill="#2b2b33"/><circle cx="4" cy="9.4" r="1.3" fill="#2b2b33"/></g>`},
  student:{build:'f',skin:SK.l,hc:'#e8c36a',browc:'#c9a24a',style:'ponytail',freckles:1,top:{k:'tee',c:'#3f9a9c'},
    bot:{k:'shorts',c:'#4f6f9a'},shoe:{k:'sneaker',c:'#d65a4e'},acc:'map',
    under:`<rect x="30.6" y="19.6" width="18.8" height="18" rx="5.2" fill="#d65a4e"/><rect x="32.4" y="18" width="15.2" height="4" rx="2" fill="#b84a42"/>`,
    bx:`<path d="M35.2 21L34.8 31.4M44.8 21L45.2 31.4" stroke="#b84a42" stroke-width="1.4"/><circle cx="42.6" cy="25.2" r="1.3" fill="#f2c14e"/>`},
  /* ---- 偶遇的人 ---- */
  guide_mt:{skin:SK.t,style:'none',hat:'bucket',hatc:'#a3936a',top:{k:'tee',c:'#e9e4d6'},layer:{k:'jacket',c:'#5f8a5c',hem:42,v:25},
    bot:{k:'pants',c:'#6a5a44'},shoe:{k:'boot',c:'#5a4030'},acc:'staff',
    under:`<rect x="28.4" y="16.6" width="23.2" height="24" rx="6" fill="#d9774b"/><rect x="29.6" y="13.4" width="20.8" height="5.4" rx="2.7" fill="#5f8a5c"/><path d="M30.6 16.1h18.8" stroke="#3f6a3c" stroke-width=".6"/>`,
    bx:`<path d="M35.4 21.2L34.8 33M44.6 21.2L45.2 33" stroke="#8a5a3a" stroke-width="1.5"/>`,
    front:`<path d="M54.6 13.6l6.6 2.4l-6.6 2.6z" fill="#c8453a"/>`},
  guide_sea:{skin:SK.t,style:'none',hat:'cap',hatc:'#34507a',eyes:'happy',mustache:'#8a8a8a',top:{k:'tee',c:'#8aa4b8',sl:'rolled'},
    layer:{k:'vest',c:'#f08a3e',hem:40.4,reflect:'#f2efe6'},bot:{k:'pants',c:'#34507a',cuff:'#2a4466'},shoe:{k:'boot',c:'#e8eef2'},acc:'fish',
    under:`<path d="M21 56L62 8" stroke="#7a5a36" stroke-width="1.2" stroke-linecap="round"/><path d="M62 8q5 10 1.4 18" stroke="#9ab2c4" stroke-width=".6" fill="none"/><circle cx="63.4" cy="26.4" r="1.1" fill="#d6403a"/>`},
  guide_field:{skin:SK.t,style:'none',hat:'straw',eyes:'happy',top:{k:'shirt',c:'#4f6f9a',sl:'rolled'},
    bot:{k:'pants',c:'#6a5a44'},shoe:{k:'boot',c:'#3b3b3b'},acc:'wheat',hands:[[31,40.4]],
    front:`<path d="M31 40.4L27.4 47.6" stroke="#8a5a33" stroke-width="1.4" stroke-linecap="round"/><path d="M27.6 47.4Q21.6 48.6 21.2 43.2" stroke="#c9ced2" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="31" cy="40.4" rx="1.75" ry="1.9" fill="${SK.t}"/>`},
  grandma:{build:'f',skin:SK.m,hc:'#c9c4bc',style:'bun',glasses:'#8a6a4a',eyes:'happy',top:{k:'blouse',c:'#d6403a',sl:'short',pat:'floral',collar:'#fbe3e6'},
    bot:{k:'wide',c:'#3d3a4a'},shoe:{k:'cloth',c:'#5a4a3a'},acc:'bag',hands:[[31.4,38.6]],
    front:`<g transform="translate(27.6,38.6)"><ellipse cy="-3.4" rx="6.6" ry="2" fill="#d9b47a"/><path d="M-6.6 -3.4h13.2l-1.2 5.6H-5.4z" fill="#c9a160"/><path d="M-5.6 -1h11.2M-5.2 1.2h10.4" stroke="#a87f3d" stroke-width=".7"/><ellipse cy="-4.4" rx="3.6" ry="1.4" fill="#fbf3e2"/></g><ellipse cx="31.4" cy="38.6" rx="1.75" ry="1.9" fill="${SK.m}"/>`},
  boss:{build:'big',skin:SK.t,hc:'#1f1a17',style:'buzz',sunglasses:1,mouth:'open',top:{k:'shirt',c:'#2b2b33',sl:'short',pat:'floral',collar:'#3a3a44'},
    bot:{k:'pants',c:'#e6dfcf'},shoe:{k:'shoe',c:'#6a4030'},belt:'#1f1a17',buckle:FGOLD,acc:'envelope',hands:[[31.4,37.4]],
    bx:`<path d="M36.6 21Q40 26.4 43.4 21" stroke="${FGOLD}" stroke-width="1.1" fill="none" stroke-dasharray="1.3 .7"/>`,
    front:`${redEnv(28.6,36.4,-16)}${redEnv(30.8,37,-4)}<ellipse cx="31.4" cy="37.4" rx="1.75" ry="1.9" fill="${SK.t}"/>`},
  keeper:{skin:SK.m,hc:'#b5b0a6',style:'buzz',eyes:'happy',beard:'#e9e6df',top:{k:'tang',c:'#34507a',sl:'long',btn:'#e2c98a',hem:42.6},
    bot:{k:'wide',c:'#2b2b33'},shoe:{k:'cloth',c:'#2b2b33'},acc:'lantern',
    under:`<g transform="translate(22,51)"><path d="M-6 -5h12l-1.4 9h-9.2z" fill="#8a5a33"/><ellipse cy="-5" rx="6" ry="1.4" fill="#6a4426"/><path d="M-2.4 -6L-4.4 -16M0 -6V-17M2.4 -6l2 -10" stroke="#d9b47a" stroke-width="1" stroke-linecap="round"/><circle cx="-4.4" cy="-16.4" r=".7" fill="#f2a43a"/><circle cy="-17.4" r=".7" fill="#f2a43a"/><circle cx="4.4" cy="-16.4" r=".7" fill="#f2a43a"/><path d="M-6 -1.6h12" stroke="#c8453a" stroke-width="1.2"/></g>`},
  dance:{build:'f',skin:SK.t,hc:'#1f1a17',style:'long',eyes:'happy',mouth:'open',pose:'raise',top:{k:'blouse',c:'#c8302a',sl:'long',collar:'#f2c14e'},
    bot:{k:'skirt',c:'#26262e',len:50,leg:'#f6f3ea',pat:`<path d="M32 46.6Q40 48.4 48 46.6M31.6 48.8Q40 50.6 48.4 48.8" stroke="#f2c14e" stroke-width=".8" fill="none"/><path d="M31.8 47.7Q40 49.5 48.2 47.7" stroke="#c8302a" stroke-width=".8" fill="none"/>`},shoe:{k:'bare'},
    hx:`<path d="M34.4 8.8Q40 6.2 45.6 8.8L45.4 11Q40 8.6 34.6 11Z" fill="#f2c14e"/><path d="M35 8.6L33.4 2.4M37.4 7.6L36.8 1M40 7.2V.4M42.6 7.6L43.2 1M45 8.6L46.6 2.4" stroke="#fbfaf6" stroke-width="1.3" stroke-linecap="round"/><g fill="#d6403a"><circle cx="36" cy="8.8" r=".8"/><circle cx="40" cy="7.9" r=".8"/><circle cx="44" cy="8.8" r=".8"/></g>`,
    tdetail:`<path d="M35.2 21.6Q40 28 44.8 21.6L45.4 24.4Q40 31 34.6 24.4Z" fill="#f6f3ea"/><path d="M35 23Q40 29.6 45 23" stroke="#2f8fa0" stroke-width=".8" fill="none" stroke-dasharray="1 .7"/><path d="M35.2 21.6Q40 28 44.8 21.6" stroke="#f2c14e" stroke-width=".9" fill="none"/>`,
    bx:`<path d="M44.6 34.8l4 7.4l-3.6 1.4z" fill="#f6f3ea"/><path d="M45 36.4l2.8 5.2" stroke="#c8302a" stroke-width=".7"/>`},
  taxi:{skin:SK.m,hc:'#2b2420',style:'short',mouth:'open',top:{k:'shirt',c:'#eef2f5',sl:'short'},bot:{k:'pants',c:'#34507a'},shoe:{k:'shoe',c:'#1f1a17'},belt:'#2b2b33',
    hands:[[30.6,34.4],[46.2,35.4]],
    under:`<g><path d="M8.6 52.4V45.6Q9 42.2 12.4 41.8L17 41.2L21.4 34.6Q22.6 33 24.8 33H33V52.4Z" fill="#f2c14e"/><path d="M19.6 41L23.2 35.4Q23.8 34.6 25 34.6H31.4V41Z" fill="#cfe2ec"/><path d="M8.6 46.4H33" stroke="#c99a1e" stroke-width=".8"/><circle cx="16" cy="52.6" r="3.4" fill="#2b2b33"/><circle cx="16" cy="52.6" r="1.3" fill="#c9ced2"/><rect x="18.4" y="29.6" width="8.4" height="3.4" rx=".9" fill="#fbfaf6" stroke="#c99a1e" stroke-width=".5"/><text x="22.6" y="32.2" text-anchor="middle" font-size="2.5" font-weight="800" font-family="sans-serif" fill="#3b2a1a">TAXI</text><rect x="9.6" y="43" width="2.4" height="1.4" rx=".4" fill="#fbfaf6"/></g>`,
},
  punk:{skin:SK.m,hc:'#e0b04a',browc:'#3b2a1a',style:'buzz',top:{k:'tank',c:'#f4f1ea'},bot:{k:'shorts',c:'#3d6a8a'},shoe:{k:'slipper'},
    acc:'drink',pose:'hips',hands:[[34.2,35.6]],
    bx:`<path d="M37.2 21.6Q40 25.2 42.8 21.6" stroke="${FGOLD}" stroke-width=".9" fill="none" stroke-dasharray="1.2 .6"/>`,
    front:`<path d="M32.2 24.4q-1.4 1.6 0 3.2q-1.4 1.6 0 3.2" stroke="#3d6a8a" stroke-width=".7" fill="none"/><circle cx="32.4" cy="31.4" r=".7" fill="#d65a4e"/>`},
  cyclist:{skin:SK.t,style:'none',hat:'helmet',hatc:'#e86f4e',sunglasses:1,top:{k:'jersey',c:'#2f8fa0',sl:'short',c2:'#f2c14e'},
    bot:{k:'shorts',c:'#2b2b33'},shoe:{k:'sneaker',c:'#2f8fa0'},glove:'#3b3b40',hands:[[30.4,41],[50.8,40.4]],
    under:`<g fill="none" stroke-linecap="round"><circle cx="22.4" cy="51.4" r="7" stroke="#3b3b3b" stroke-width="1.6"/><circle cx="57.6" cy="51.4" r="7" stroke="#3b3b3b" stroke-width="1.6"/><path d="M22.4 51.4L31 40.6H50.4L57.6 51.4M31 40.6L37 51.4L50.4 40.6M22.4 51.4H37" stroke="#2f8fa0" stroke-width="1.5"/><path d="M50.4 40.6L52.6 38.4M28.4 39h5" stroke="#3b3b3b" stroke-width="1.4"/><path d="M52.6 38.4h-3.4" stroke="#3b3b3b" stroke-width="1.4"/></g><circle cx="22.4" cy="51.4" r="1" fill="#3b3b3b"/><circle cx="57.6" cy="51.4" r="1" fill="#3b3b3b"/>`},
  fortune:{skin:SK.m,hc:'#d9d6cc',browc:'#d9d6cc',style:'bald',eyes:'happy',mustache:'#efefe9',beard:'#efefe9',
    top:{k:'robe',c:'#5a4a7a',sl:'wide',inner:'#efe9f6',hemw:10.6,pat:'wave'},shoe:{k:'cloth',c:'#2b2b33'},acc:'banner',hands:[[30.2,39.6]],
    hx:`<path d="M35.4 9.8Q36 4.6 40 4.4Q44 4.6 44.6 9.8Q40 8.4 35.4 9.8Z" fill="#2b2b33"/><circle cx="40" cy="4" r="1.1" fill="#c8453a"/>`,
    front:`<circle cx="25.6" cy="44.6" r="5.6" fill="#b9d2e8" opacity=".92"/><circle cx="23.8" cy="42.6" r="1.5" fill="#fff" opacity=".8"/><path d="M20.4 50.4h10.4l-1.6 2.4h-7.2z" fill="#3f3358"/><ellipse cx="30.2" cy="39.6" rx="1.75" ry="1.9" fill="${SK.m}"/>`},
  santaizi:{build:'big',skin:'#fbe3d6',hc:'#2b2420',style:'bun',sunglasses:1,mouth:'open',pose:'raise',
    top:{k:'robe',c:'#c8453a',sl:'wide',collar:'mandarin',trim:'#f2c14e',hemw:11.6,pat:'diamond',band:'#a8322a'},shoe:{k:'cloth',c:'#2b2b33'},
    hx:`<circle cx="33.8" cy="5.4" r="2.6" fill="#2b2420"/><circle cx="46.2" cy="5.4" r="2.6" fill="#2b2420"/><path d="M33.4 2.8V.8M46.6 2.8V.8" stroke="#c8453a" stroke-width="1.3"/><path d="M34.6 9.4Q40 7 45.4 9.4L45 11.2Q40 9.2 35 11.2Z" fill="#f2c14e"/><circle cx="40" cy="8.4" r="1.2" fill="#5aa04a"/>`,
    bx:`<path d="M31.6 22.6Q40 27.6 48.4 22.6L47.6 26Q40 30.6 32.4 26Z" fill="#f2c14e"/><circle cx="40" cy="39.6" r="2.6" fill="#f2c14e"/><path d="M40 37.8v3.6M38.2 39.6h3.6" stroke="#c8453a" stroke-width=".7"/>`,
    under:`<rect x="11.6" y="38" width="9.6" height="17" rx="1.6" fill="#2b2b33"/><circle cx="16.4" cy="43.6" r="2.8" fill="#4a4a52"/><circle cx="16.4" cy="50.4" r="1.9" fill="#4a4a52"/><rect x="58.8" y="38" width="9.6" height="17" rx="1.6" fill="#2b2b33"/><circle cx="63.6" cy="43.6" r="2.8" fill="#4a4a52"/><circle cx="63.6" cy="50.4" r="1.9" fill="#4a4a52"/><text x="13" y="34" font-size="7" fill="#c8453a">♪</text><text x="60" y="32" font-size="7" fill="#3d86b8">♫</text>`},
  backpacker:{skin:SK.l,hc:'#b5652d',style:'short',hat:'cap',hatc:'#3d86b8',beard:'#b5652d',mustache:'#b5652d',top:{k:'tee',c:'#7a9a5a'},
    bot:{k:'shorts',c:'#a3936a'},shoe:{k:'boot',c:'#6a4a30'},acc:'map',
    under:`<rect x="25.6" y="12.6" width="28.8" height="30" rx="7" fill="#d9774b"/><rect x="28.6" y="9.6" width="22.8" height="5.6" rx="2.8" fill="#4f7fa8"/><path d="M27.6 26h24.8" stroke="#b85a30" stroke-width="1"/>`,
    bx:`<path d="M35.2 21L34.6 33M44.8 21L45.4 33" stroke="#3b3b3b" stroke-width="1.6"/><path d="M34.8 27.4h10.4" stroke="#3b3b3b" stroke-width=".8"/>`},
  auntie:{skin:SK.m,hc:'#3b2a1a',style:'curly',hat:'band',hatc:'#d65a4e',eyes:'happy',mouth:'open',top:{k:'blouse',c:'#8d7bb8',sl:'short',pat:'floral'},
    layer:{k:'apron',c:'#fbfaf6',bib:26.4,hem:51.4,pocket:1},bot:{k:'pants',c:'#4a4a55'},shoe:{k:'slipper'},acc:'spoon',pose:'hips',
    under:`<path d="M12 4.4q4.6 -3.4 9.4 0q4.6 -3.4 9.4 0q4.6 -3.4 9.2 0q4.6 -3.4 9.4 0q4.6 -3.4 9.4 0q4.6 -3.4 9.2 0V9H12Z" fill="#d6403a"/><path d="M12 4.4q4.6 -3.4 9.4 0V9H12ZM30.8 4.4q4.6 -3.4 9.2 0V9h-9.2ZM49.4 4.4q4.6 -3.4 9.4 0V9h-9.4Z" fill="#fbfaf6"/>`},
  teafarmer:{build:'f',skin:SK.t,style:'none',hat:'straw',eyes:'happy',top:{k:'shirt',c:'#5f9472',sl:'long',cuff:'#fbfaf6'},
    bot:{k:'pants',c:'#4a4a55'},shoe:{k:'boot',c:'#3b3b3b'},hands:[[34.4,30.4],[47.6,38]],
    hx:`<path d="M33.4 10.4Q31.8 20 34.6 25.4L36.6 23.6Q34.8 18 35.6 11.4Z" fill="#e58aa0"/><path d="M46.6 10.4Q48.2 20 45.4 25.4L43.4 23.6Q45.2 18 44.4 11.4Z" fill="#d9607a"/><g fill="#fbfaf6" opacity=".8"><circle cx="34.4" cy="16" r=".6"/><circle cx="35" cy="21" r=".6"/><circle cx="45.6" cy="16" r=".6"/><circle cx="45" cy="21" r=".6"/></g>`,
    front:`<g transform="translate(51.6,40.6)"><path d="M-5.4 -3.6h10.8l-1.6 9.4h-7.6z" fill="#d9b47a"/><path d="M-5 -.4h10M-4.4 2.6h8.8" stroke="#b8935a" stroke-width=".7"/><path d="M-3 -3.6q1.4 -4.4 3.8 -3q.8 -3 3 -1.6" fill="#6aa35a"/></g><path d="M47.6 38L43.6 22" stroke="#b8935a" stroke-width=".8"/><ellipse cx="47.6" cy="38" rx="1.75" ry="1.9" fill="${SK.t}"/><path d="M34.4 30.4q-1.6 -2.8 .6 -4.6q1.8 2.4 -.6 4.6z" fill="#6aa35a"/>`},
  mazu:{skin:SK.m,hc:'#2b2420',style:'short',hat:'cap',hatc:'#f2c14e',mouth:'open',top:{k:'tee',c:'#f6f3ea'},
    layer:{k:'vest',c:'#f2c14e',hem:41.6,pat:`<path d="M34.6 22.6L36 39.6M45.4 22.6L44 39.6" stroke="#c8453a" stroke-width=".8"/>`},bot:{k:'pants',c:'#3a3a46'},shoe:{k:'sneaker',c:'#c8453a'},acc:'flag',
    bx:`<text x="35.6" y="27.6" font-size="2.6" font-weight="900" fill="#c8453a" font-family="serif" text-anchor="middle">進</text><text x="35.6" y="30.6" font-size="2.6" font-weight="900" fill="#c8453a" font-family="serif" text-anchor="middle">香</text><path d="M43.2 27.6l2.4 0l.4 3.6l-1.6 1l-1.6 -1z" fill="#c8453a"/>`},
  migrant:{skin:SK.t,hc:'#2b2420',style:'short',hat:'hardhat',hatc:'#f2c14e',top:{k:'shirt',c:'#4a5866',sl:'long'},
    layer:{k:'vest',c:'#e2d24a',hem:41.2,reflect:'#f2efe6'},bot:{k:'pants',c:'#5a5040'},shoe:{k:'boot',c:'#3b3028'},acc:'phone',
    under:`<path d="M26.4 19L21.4 52" stroke="#7a5a36" stroke-width="1.5" stroke-linecap="round"/><path d="M18.4 51.4l6 .8l-1.4 5.6l-4.2 -.6z" fill="#8a9096"/>`,
    bx:`<path d="M${40-5.9} 36.2H${40+5.9}" stroke="#7a5a36" stroke-width="2"/><rect x="34" y="36.4" width="3.2" height="3.6" rx=".5" fill="#6a4a30"/><rect x="43" y="36.4" width="3" height="4.2" rx=".5" fill="#6a4a30"/>`},
  atayal:{skin:SK.t,hc:'#2b2420',style:'short',top:{k:'tee',c:'#efe8da'},
    layer:{k:'tunic',c:'#c8302a',hem:50.6,v:22,pat:`<g fill="#fbf6ea">${[26,31,36,41,46].map(y=>`<path d="M35.4 ${y}l1.3 1.3l-1.3 1.3l-1.3 -1.3zM44.6 ${y}l1.3 1.3l-1.3 1.3l-1.3 -1.3z"/>`).join('')}</g><path d="M33.2 49.4H38.4M41.6 49.4H46.8" stroke="#2b2420" stroke-width="1"/>`},
    bot:{k:'pants',c:'#efe8da',cuff:'#c8302a'},shoe:{k:'bare'},acc:'bird',hands:[[30.4,37.4]],
    hx:`<path d="M34.7 8.8Q40 6.6 45.3 8.8L45.2 11Q40 9 34.8 11Z" fill="#c8302a"/><path d="M37.4 8.2l1.1 1.1l-1.1 1.1l-1.1 -1.1zM42.6 8.2l1.1 1.1l-1.1 1.1l-1.1 -1.1z" fill="#fbf6ea"/>`,
    front:`<path d="M27.6 22Q20.6 37 27.6 52.6" stroke="#7a4a26" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M27.6 22V52.6" stroke="#d9cfc0" stroke-width=".55"/><ellipse cx="30.4" cy="37.4" rx="1.75" ry="1.9" fill="${SK.t}"/>`},
  w_sister:{skin:SK.m,hc:'#5a524a',style:'bald',mouth:'open',top:{k:'polo',c:'#7a8a9a',sl:'short'},bot:{k:'pants',c:'#4a4a55'},shoe:{k:'shoe',c:'#3b2a1a'},belt:'#3b2a1a',
    acc:'photo',hands:[[31.6,36.4]],
    front:`<g transform="translate(26.4,36) rotate(-8)"><rect x="-6.4" y="-5.2" width="12.8" height="10.4" rx="1" fill="#7a4a5a"/><rect x="-5.2" y="-4" width="4.8" height="8" fill="#fbfaf6"/><rect x=".4" y="-4" width="4.8" height="8" fill="#fbfaf6"/><circle cx="-2.8" cy="-.8" r="1.4" fill="#e8c39c"/><circle cx="2.8" cy="-.8" r="1.4" fill="#e8c39c"/><path d="M-4.4 3q1.6 -2 3.2 0M1.2 3q1.6 -2 3.2 0" stroke="#7a8a9a" stroke-width=".7" fill="none"/></g><ellipse cx="31.6" cy="36.4" rx="1.75" ry="1.9" fill="${SK.m}"/><path d="M55.6 17.6l1 -1a.95.95 0 0 1 1.35 1.35L55.6 20.3l-2.35 -2.35A.95.95 0 0 1 54.6 16.6z" fill="#e58aa0"/>`},
  w_tower:{skin:SK.l,hc:'#2b2420',style:'short',top:{k:'shirt',c:'#fbfaf6',sl:'long'},layer:{k:'suit',c:'#2b2b33',hem:42.6,v:30.6},
    bot:{k:'pants',c:'#2b2b33'},shoe:{k:'shoe',c:'#1f1a17'},acc:'card',mouth:'open',
    tdetail:`<path d="M39.3 21.6h1.4l.5 1.3l-.5 6.6l-.7 1.1l-.7 -1.1l-.5 -6.6z" fill="#c9a43a"/>`,
    under:`<g transform="translate(21,44)"><path d="M-7 13h14M-5.6 13V-8h11.2V13" fill="#e8e2d4" stroke="#9a8a76" stroke-width=".8"/><path d="M-7.6 -8h15.2l-2.2 -3.8H-5.4z" fill="#8a5a3a"/><path d="M-6.4 -11.8h12.8l-1.8 -3H-4.6z" fill="#8a5a3a"/><path d="M-3.6 -3h2.8v3.6h-2.8zM.8 -3h2.8v3.6H.8zM-3.6 4h2.8v3.6h-2.8zM.8 4h2.8v3.6H.8z" fill="#5a6a7a"/></g>`},
  w_mlm:{build:'f',skin:SK.l,hc:'#3b2a1a',style:'ponytail',mouth:'open',top:{k:'blouse',c:'#e98aa0',sl:'short',collar:'#fbfaf6'},
    bot:{k:'skirt',c:'#c45a78',len:49.4},shoe:{k:'heel',c:'#c45a78'},acc:'bottle',
    bx:`<path d="M37.6 20.6L40 26.4L42.4 20.6" stroke="#3d86b8" stroke-width=".8" fill="none"/><rect x="38" y="26.4" width="4" height="5" rx=".6" fill="#fbfaf6" stroke="#c9bfa9" stroke-width=".45"/><path d="M38.8 28h2.4M38.8 29.4h2.4" stroke="#3d86b8" stroke-width=".45"/>`,
    under:`<g transform="translate(22,49)"><rect x="-7.4" y="0" width="14.8" height="8" rx="1.2" fill="#d9607a"/><rect x="-5.6" y="-7.4" width="11.2" height="7.4" rx="1.2" fill="#f2a0b4"/><rect x="-3.8" y="-14" width="7.6" height="6.6" rx="1.2" fill="#fbfaf6" stroke="#e58aa0" stroke-width=".6"/><circle cy="-10.7" r="1.6" fill="#d9607a"/></g>`},
  w_survey:{skin:SK.l,hc:'#2b2420',style:'short',mouth:'open',top:{k:'tee',c:'#f2f4ee'},layer:{k:'vest',c:'#5aa04a',hem:41.6},
    bot:{k:'pants',c:'#4a4f5a'},shoe:{k:'sneaker',c:'#5aa04a'},acc:'clipboard',
    bx:`<path d="M37.6 26.6l1.2 2.4l2.6.4l-1.9 1.8l.5 2.6l-2.4 -1.2l-2.3 1.2l.4 -2.6l-1.9 -1.8l2.6 -.4z" fill="#fbfaf6" transform="translate(5.2,-1) scale(.75)"/>`,
    under:`<g transform="translate(22,49)"><path d="M-6.4 -5h12.8l-1.4 12h-10z" fill="#5aa04a"/><ellipse cy="-5" rx="6.4" ry="1.6" fill="#3f7a34"/><path d="M-2.4 -5.6h4.8" stroke="#1f3a1a" stroke-width=".9"/><path d="M0 -1l1.2 2.4l2.6 .4l-1.9 1.8l.5 2.6L0 4l-2.4 1.2l.5 -2.6l-1.9 -1.8l2.6 -.4z" fill="#fbfaf6"/></g>`},
  w_swing:{skin:SK.m,hc:'#d9d4ca',browc:'#bdb7ac',style:'bald',eyes:'happy',mouth:'open',pose:'raise',top:{k:'track',c:'#c8453a',sl:'long',cuff:'#fbfaf6'},
    bot:{k:'pants',c:'#c8453a'},shoe:{k:'sneaker',c:'#c8453a'},
    tdetail:`<path d="M${40-7.2} 23L${40-5.4} 40M${40+7.2} 23L${40+5.4} 40" stroke="#fbfaf6" stroke-width=".9"/>`,
    under:`<path d="M14 18q-6 10 0 22M66 18q6 10 0 22" stroke="#e8913a" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-dasharray="3 2.4"/>`,
    hx:`<path d="M34.6 8.2q5.4 -2 10.8 0l-.3 2.2q-5.1 -1.8 -10.2 0z" fill="#fbfaf6"/>`},
  w_influencer:{build:'f',skin:SK.l,hc:'#6a3a1e',style:'long',hat:'sunhat',hatc:'#f2dca6',mouth:'open',sunglasses:1,top:{k:'dress',c:'#f6e8d8',sl:'short',hemw:9.4,hem:51,pat:'dots'},
    shoe:{k:'heel',c:'#e8913a'},acc:'selfie',belt:'#e8913a',
    under:`<circle cx="21" cy="21" r="7.6" fill="none" stroke="#fbfaf6" stroke-width="2.4"/><circle cx="21" cy="21" r="7.6" fill="none" stroke="#e8c9d2" stroke-width=".7"/><path d="M21 29v26M17 55h8" stroke="#3b3b3b" stroke-width="1.2"/>`},
  w_monk:{skin:SK.m,hc:'#3b2a1a',style:'bald',eyes:'happy',top:{k:'robe',c:'#c9a876',sl:'wide',inner:'#f4e9cc',hemw:10.4},
    shoe:{k:'cloth',c:'#6a5a44'},acc:'bowl',
    tdetail:`<path d="M32 21L49 37.4L46.6 41.4L30.4 26Z" fill="#e8913a"/><path d="M32 21L49 37.4" stroke="#c96a26" stroke-width="1"/><path d="M35.6 26.6l2 -2M40 30.8l2 -2M44.4 35l2 -2" stroke="#c96a26" stroke-width=".55"/>`,
    bx:`<g fill="#7a4a26">${[0,1,2,3,4,5,6,7,8].map(i=>{const a=(-60+i*15)*Math.PI/180;return `<circle cx="${(40+Math.sin(a)*4.4).toFixed(2)}" cy="${(22.6+Math.cos(a)*3.6).toFixed(2)}" r=".66"/>`}).join('')}</g>`},
  ranger:{skin:SK.t,hc:'#2b2420',style:'short',hat:'bucket',hatc:'#a3936a',top:{k:'shirt',c:'#8a8a5a',sl:'rolled'},
    layer:{k:'vest',c:'#6a6a42',hem:41,pockets:1},bot:{k:'pants',c:'#5a5a3a'},shoe:{k:'boot',c:'#5a4030'},acc:'binoculars',
    under:`<path d="M55 50L64.4 18" stroke="#7a5a36" stroke-width="1.4" stroke-linecap="round"/><circle cx="64.8" cy="14.6" r="6" fill="#cfe4ec" opacity=".55" stroke="#7a9aaa" stroke-width="1"/><path d="M60.4 12q4.4 2.6 8.8 0M60.4 17.2q4.4 -2.6 8.8 0" stroke="#9ab2c4" stroke-width=".55" fill="none"/><g transform="translate(20,53)"><ellipse rx="3" ry="2.4" fill="#7a5a3a"/><circle cx="-2.6" cy="-2.6" r="1" fill="#7a5a3a"/><circle cx="0" cy="-3.4" r="1" fill="#7a5a3a"/><circle cx="2.6" cy="-2.6" r="1" fill="#7a5a3a"/></g>`},
  volcano:{skin:SK.l,hc:'#2b2420',style:'bob',hat:'hardhat',hatc:'#f2c14e',top:{k:'tee',c:'#3a3a46'},layer:{k:'jacket',c:'#3a3a46',hem:42,v:24},
    bot:{k:'pants',c:'#4a4a55'},shoe:{k:'boot',c:'#3b3028'},acc:'tablet',
    bx:`<path d="M${40-6.2} 29.2H38.4M41.6 29.2H${40+6.2}M${40-6} 35.6H38.4M41.6 35.6H${40+6}" stroke="#e86f4e" stroke-width="1.6"/>`,
    under:`<g transform="translate(20,47) scale(1.15)"><path d="M-10 9.6L-3 -6h6l7 15.6z" fill="#6a5a52"/><path d="M-3 -6h6l-1.4 3.6h-3.2z" fill="#e86f3a"/><path d="M0 -6q-1 -4 1 -7M-1.6 -6q-3 -3 -1 -7M1.6 -6q3 -3 1 -7" stroke="#e86f3a" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`},
  consort:{build:'f',skin:SK.l,hc:'#1f1a22',style:'bun',top:{k:'robe',c:'#a3589a',sl:'wide',collar:'mandarin',trim:'#f2c14e',hemw:9.8,pat:'floral',band:'#7d3f76'},
    shoe:{k:'pot',c:'#7d3f76'},acc:'hourglass',hands:[[31,37.4]],
    hx:`<path d="M28.6 7.6Q28 1.8 33.4 1.2H46.6Q52 1.8 51.4 7.6Q40 5.4 28.6 7.6Z" fill="#231c2e"/><circle cx="34" cy="4" r="1.7" fill="#e0607a"/><circle cx="46" cy="4" r="1.7" fill="#e0607a"/><circle cx="40" cy="3.6" r="2.2" fill="#f08aa8"/><path d="M50.6 7.4q1.8 6 .8 12.6M52.2 7q2.4 6 1.6 11.4" stroke="#c8453a" stroke-width=".9" fill="none"/>`,
    front:`<g transform="translate(26.4,36.6) rotate(-22) scale(1.05)"><path d="M0 8L-7.6 -7Q0 -11 7.6 -7Z" fill="#f6d9e2"/><path d="M0 8L-5 -7.8M0 8V-9.2M0 8L5 -7.8" stroke="#c98aa0" stroke-width=".7"/><circle cy="-5" r="1.7" fill="#e0607a"/></g><ellipse cx="31" cy="37.4" rx="1.75" ry="1.9" fill="${SK.l}"/>`},
  kungfu:{skin:SK.m,hc:'#3e3832',browc:'#231d18',style:'buzz',hat:'band',hatc:'#c8453a',mustache:'#3e3832',beard:'#3e3832',
    top:{k:'tang',c:'#26262e',sl:'long',btn:'#f2efe6',cuff:'#f2efe6',collar:'#f2efe6',hem:42.4},bot:{k:'wide',c:'#26262e'},shoe:{k:'cloth',c:'#1f1a17'},
    pose:'wave',belt:'#f2efe6',buckle:'#f2efe6',
    under:`<g transform="translate(60,40)"><rect x="-2.6" y="-16" width="5.2" height="30" rx="2" fill="#a8763e"/><path d="M-2.6 -8h-6M2.6 -4h6M-2.6 4h-5.4" stroke="#8a5f30" stroke-width="2.4" stroke-linecap="round"/><path d="M0 14v4M-5 18h10" stroke="#7a4a26" stroke-width="2"/></g>`},
};
for(const k in FIG){ if(PEOPLE[k]) PEOPLE[k].art = figure(FIG[k]); }
PEOPLE.w_couple.art = `<g transform="translate(-12,3) scale(.94)">${figure({build:'f',skin:SK.l,hc:'#3b2a1a',style:'ponytail',mouth:'open',
    top:{k:'blouse',c:'#e98aa0',sl:'short',pat:'floral'},bot:{k:'skirt',c:'#8a5a7a'},shoe:{k:'shoe',c:'#c45a78'},pose:'hips',
    hx:`<path d="M36.1 10.1l2.7 1.1M43.9 10.1l-2.7 1.1" stroke="#3b2a1a" stroke-width=".9" stroke-linecap="round"/>`})}</g>`
  + `<g transform="translate(22,4) scale(.92)">${figure({skin:SK.m,hc:'#2b2420',style:'short',top:{k:'shirt',c:'#5b86c0',sl:'rolled'},bot:{k:'pants',c:'#3a3f47'},shoe:{k:'sneaker',c:'#3a6396'},
    pose:'hips'})}</g>`
  + `<g transform="translate(40,18)"><path d="M-1 5Q-9 -2 -6 -7Q-3 -10 0 -6L-1.6 -2L1.4 -4L-.6 0L1.8 1.4Z" fill="#e0607a"/><path d="M1 5Q9 -2 6 -7Q3 -10 0 -6L1.4 -4L-.6 0L1.8 1.4Z" fill="#c8455e"/></g>`
  + `<path d="M15.4 6.2q1.8 0 1.8 -1.8M18.8 4.4q0 1.8 1.8 1.8M20.6 7.8q-1.8 0 -1.8 1.8M17.2 9.6q0 -1.8 -1.8 -1.8M59.4 5.2q1.8 0 1.8 -1.8M62.8 3.4q0 1.8 1.8 1.8M64.6 6.8q-1.8 0 -1.8 1.8M61.2 8.6q0 -1.8 -1.8 -1.8" stroke="#d6403a" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;

/* 旅行貓阿奇：跟人物同比例的全身坐姿，脖子綁紅領巾掛鈴鐺，身旁一只小行李箱 */
PEOPLE.cat.art = (()=>{
  const fur='#f6a94e', dark='#dd8434', cream='#fdf4e4', sh='#e3913c';
  return `<ellipse cx="41" cy="58.7" rx="13" ry="1.4" fill="#3b2a1a" opacity=".1"/>`
  + `<path d="M48.6 56.4Q58.6 57.6 59.4 49.4Q60 43.2 55.4 40.6" stroke="${fur}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M57.8 52.2l-2.6 -1.2M59.6 46.6l-2.8 .2M57.4 42.2l-2.2 1.6" stroke="${dark}" stroke-width="1.2" stroke-linecap="round"/>`
  + `<path d="M30.6 57.8Q28.4 44.6 33.4 33.6Q36.4 27.4 40 27.4Q43.6 27.4 46.6 33.6Q51.6 44.6 49.4 57.8Z" fill="${fur}"/>`
  + `<path d="M43.4 30Q48.4 38 49.4 50Q49.6 55 49.2 57.8H45Q47.4 44 43.4 30Z" fill="${sh}" opacity=".7"/>`
  + `<ellipse cx="40" cy="45" rx="5.4" ry="9.6" fill="${cream}"/>`
  + `<ellipse cx="32.4" cy="53.4" rx="4.4" ry="4.8" fill="${fur}"/><ellipse cx="47.6" cy="53.4" rx="4.4" ry="4.8" fill="${sh}"/><path d="M29.8 50.6q1.6 -1.2 3.2 -.4M47 50.2q1.6 -.8 3.2 .4" stroke="${dark}" stroke-width="1" fill="none" stroke-linecap="round"/>`
  + `<rect x="34.8" y="42" width="3.6" height="15.4" rx="1.8" fill="${fur}"/><rect x="41.6" y="42" width="3.6" height="15.4" rx="1.8" fill="${sh}"/>`
  + `<ellipse cx="36.6" cy="57.4" rx="2.4" ry="1.4" fill="${cream}"/><ellipse cx="43.4" cy="57.4" rx="2.4" ry="1.4" fill="${cream}"/><path d="M35.8 57v.9M37.4 57v.9M42.6 57v.9M44.2 57v.9" stroke="#d9c4a4" stroke-width=".4"/>`
  + `<path d="M32.2 13.4L30.8 3.8L38 9.8Z" fill="${fur}"/><path d="M47.8 13.4L49.2 3.8L42 9.8Z" fill="${sh}"/><path d="M33.2 11.8L32.6 6.6L36.4 9.8Z" fill="#f8c3c3"/><path d="M46.8 11.8L47.4 6.6L43.6 9.8Z" fill="#f8c3c3"/>`
  + `<ellipse cx="40" cy="17.4" rx="10" ry="8.4" fill="${fur}"/><path d="M44.4 9.8Q50.6 12.6 49.8 18.6Q49.2 23.6 44.6 25.4Q48 21.4 47.6 17Q47.2 12.4 44.4 9.8Z" fill="${sh}" opacity=".6"/>`
  + `<path d="M37.4 9.6l.6 3.2M40 9.2v3.6M42.6 9.6l-.6 3.2M30.2 17.6h2.6M47.2 17.6h2.6M30.8 20.2l2.4 -.4M49.2 20.2l-2.4 -.4" stroke="${dark}" stroke-width="1.2" stroke-linecap="round"/>`
  + `<ellipse cx="40" cy="21" rx="4.6" ry="3" fill="${cream}"/>`
  + `<g class="eye"><ellipse cx="36.2" cy="17.2" rx="1.25" ry="1.7" fill="#3a2c22"/><circle cx="36.6" cy="16.5" r=".45" fill="#fff"/></g><g class="eye"><ellipse cx="43.8" cy="17.2" rx="1.25" ry="1.7" fill="#3a2c22"/><circle cx="44.2" cy="16.5" r=".45" fill="#fff"/></g>`
  + `<path d="M39 19.6h2l-1 1.1z" fill="#e87a92"/><path d="M40 20.8q-1.1 1.4 -2.3 .6M40 20.8q1.1 1.4 2.3 .6" stroke="#8a3a2a" stroke-width=".6" fill="none" stroke-linecap="round"/>`
  + `<path d="M35.6 20.8l-6.2 -1.2M35.6 21.9l-6.2 .6M44.4 20.8l6.2 -1.2M44.4 21.9l6.2 .6" stroke="#b08a5e" stroke-width=".4" stroke-linecap="round"/>`
  + `<ellipse cx="33.4" cy="20.4" rx="1.6" ry="1" fill="#f49a94" opacity=".45"/><ellipse cx="46.6" cy="20.4" rx="1.6" ry="1" fill="#f49a94" opacity=".45"/>`
  + `<path d="M33.4 26.4Q40 29.6 46.6 26.4L45.8 28.8Q40 31.6 34.2 28.8Z" fill="#d65a4e"/><path d="M38.6 29.4l1.4 4.4l1.4 -4.4z" fill="#c4483d"/><circle cx="40" cy="31.4" r="1.6" fill="#f2c14e"/><circle cx="39.5" cy="30.9" r=".45" fill="#fff" opacity=".75"/>`
  + `<g transform="translate(58.4,51.6)"><rect x="-6" y="-5.4" width="12" height="11" rx="2" fill="#4f88b5"/><path d="M-2.6 -5.4v-2.2h5.2v2.2" stroke="#2f5f8a" stroke-width="1.1" fill="none"/><path d="M-6 -.2h12" stroke="#3d72a0" stroke-width=".9"/><rect x="-4.4" y="-4" width="3.6" height="2.4" rx=".5" fill="#f2c14e"/><circle cx="2.6" cy="2.6" r="1.4" fill="#e58aa0"/><circle cx="-3.6" cy="5.8" r=".9" fill="#2b2b33"/><circle cx="3.6" cy="5.8" r=".9" fill="#2b2b33"/></g>`;
})();
if(typeof ABIL!=='undefined' && ABIL.cat_squeeze) ABIL.cat_squeeze.fig = `<g transform="translate(8,6) scale(.86)">${PEOPLE.cat.art}</g>`;
// 頭像與棋子的取景：一般人物取頭肩；貓與情侶另外取景
PEOPLE.cat.crop='26 2.4 28 28'; PEOPLE.cat.pcrop=[22,2,36,36];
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
<path d="M31 41L22.4 54.6L27.8 56.4L34.6 44.6Z" fill="#1d2030"/>
<path d="M41.4 42.4L49.6 53.8L44.6 56L37.4 45.4Z" fill="#232636"/>
<path d="M24.4 51.4l4.6 1.6M45.2 52.6l4.4-1.4" stroke="#c8453a" stroke-width="1.5"/>
<path d="M19.6 57.2q3.4-2.2 7.6-.8l.6 1.9q-4.6 1-8.6-.2z" fill="#2b2b33"/><path d="M19.4 58.2q4.4 1 8.4.1" stroke="#f2efe6" stroke-width="1"/>
<path d="M43.2 57.6q4-1.8 7.8.2l-.4 1.9q-4.2.4-7.8-1z" fill="#2b2b33"/><path d="M43 58.6q3.8 1.2 7.6.9" stroke="#f2efe6" stroke-width="1"/>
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
<ellipse cx="31.7" cy="13" rx="1" ry="1.6" fill="#f0c49c"/><ellipse cx="42.3" cy="13" rx="1" ry="1.6" fill="#f0c49c"/>
<path d="M31.8 11.2Q31.8 5.2 37 5Q42.2 5.2 42.2 11.2Q42.2 16.6 39.6 18.4Q37 19.7 34.4 18.4Q31.8 16.6 31.8 11.2Z" fill="#f0c49c"/>
<path d="M31.9 10.6Q32.4 5 37 4.8Q41.6 5 42.1 10.6Q39.6 8.8 37 8.9Q34.4 8.8 31.9 10.6Z" fill="#3e3832"/>
<!-- 紅頭巾＋飄尾 -->
<path d="M31.6 8.8Q37 6.8 42.4 8.8L42.3 10.9Q37 9.1 31.7 10.9Z" fill="#c8453a"/>
<circle cx="37" cy="8.6" r="1.05" fill="#f2c14e"/><path d="M37 7.8v1.6M36.2 8.6h1.6" stroke="#a8322a" stroke-width=".5"/>
<path d="M31.8 9.2Q26.6 8.6 22.8 11.6Q27 12.4 31.6 11.4Z" fill="#c8453a"/>
<path d="M31.9 11Q27.4 12 24.6 15.6Q28.6 15 31.8 13.2Z" fill="#a8322a"/>
<!-- 臉：正常對稱、專注眉、微笑、鬍鬚 -->
<path d="M33.1 11.6q1.3-.8 2.6-.3M38.3 11.3q1.3-.5 2.6.3" stroke="#231d18" stroke-width=".85" fill="none" stroke-linecap="round"/>
<g class="eye"><ellipse cx="34.4" cy="13" rx=".66" ry="1" fill="#33261c"/><circle cx="34.62" cy="12.65" r=".22" fill="#fff"/></g>
<g class="eye"><ellipse cx="39.6" cy="13" rx=".66" ry="1" fill="#33261c"/><circle cx="39.78" cy="12.65" r=".22" fill="#fff"/></g>
<path d="M37.25 14.1q.35.8-.15 1.25" stroke="#c98a5a" stroke-width=".5" fill="none" stroke-linecap="round"/>
<ellipse cx="33.1" cy="15.1" rx="1.2" ry=".7" fill="#f49a94" opacity=".3"/><ellipse cx="40.9" cy="15.1" rx="1.2" ry=".7" fill="#f49a94" opacity=".3"/>
<path d="M34.9 15.55q1.05-.75 2.1-.1q1.05-.65 2.1.1q-.95.75-2.1.15q-1.15.6-2.1-.15z" fill="#3e3832"/>
<path d="M35.7 16.5q1.3 1 2.6 0" stroke="#8a3a2e" stroke-width=".75" fill="none" stroke-linecap="round"/>
<path d="M33.4 16Q33.2 20.6 37 22.3Q40.8 20.6 40.6 16Q39.6 19 37 19.3Q34.4 19 33.4 16Z" fill="#3e3832" opacity=".92"/>
<path d="M35.4 19.6q.3 1.3-.2 2.2M38.6 19.6q-.3 1.3.2 2.2" stroke="#26221e" stroke-width=".45" fill="none" opacity=".7"/>`;
