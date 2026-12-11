'use strict';
/* 台灣道 — 角色造型（修長身形・長衣梯形剪影・微側臉極簡五官・服裝大色塊辨識身分）
   借鑑東海道式人物美感原則，全部原創程序化繪製，台灣在地題材。
   人物站在淡色圓前，頭小頸長，臉只留一兩筆，靠髮型/帽子/服裝/標誌配件辨識。 */

function figHair(st, hc){
  const dk = hc ? shade(hc,.18) : '#000';
  switch(st){
    case 'long': return `<path d="M34.6 12Q33.8 4.6 40 4.2Q46.2 4.6 45.4 12L47 34Q45.6 36.4 43.8 34.6L43.4 16Q40 13.4 36.6 16L36.2 34.6Q34.4 36.4 33 34Z" fill="${hc}"/><path d="M35.4 14Q34.8 24 35.6 32M44.6 14Q45.2 24 44.4 32" stroke="${dk}" stroke-width=".55" fill="none" opacity=".6"/>`;
    case 'bob': return `<path d="M34.4 13Q34 4.8 40 4.4Q46 4.8 45.6 13L46.2 20.6Q44.8 22 43.6 20.4L43.2 13.4Q40 11.6 36.8 13.4L36.4 20.4Q35.2 22 33.8 20.6Z" fill="${hc}"/>`;
    case 'ponytail': return `<path d="M45.2 6.4Q51.4 7.4 50.6 17Q50.2 24 47.8 27.4Q46.6 18 44.6 10Z" fill="${hc}"/><path d="M34.8 11.6Q35.2 4.8 40 4.6Q44.8 4.8 45.2 11.6Q42.6 9.2 40 9.4Q37 9.2 34.8 11.6Z" fill="${hc}"/><circle cx="45.4" cy="6.8" r="1.25" fill="#d65a4e"/>`;
    case 'bun': return `<circle cx="40" cy="3.6" r="2.9" fill="${hc}"/><path d="M34.8 11.8Q35.2 4.8 40 4.6Q44.8 4.8 45.2 11.8Q42.4 9.4 40 9.6Q37.4 9.4 34.8 11.8Z" fill="${hc}"/>`;
    case 'curly': { let s=''; for(let a=175;a<=365;a+=24){ const r=a*Math.PI/180; s+=`<circle cx="${(40+Math.cos(r)*5).toFixed(1)}" cy="${(10.6+Math.sin(r)*5.4).toFixed(1)}" r="2.7" fill="${hc}"/>`; } return s; }
    case 'messy': return `<path d="M34.6 12.4L35.4 6.8L37.4 8.6L38.6 4.6L40.6 7.6L42.8 4.8L43.8 8.2L45.6 6.6L45.4 12.4Q42.8 10 40 10.2Q37 10 34.6 12.4Z" fill="${hc}"/>`;
    case 'buzz': return `<path d="M34.9 11.4Q35.4 5.2 40 5Q44.6 5.2 45.1 11.4Q42.6 9.4 40 9.5Q37.2 9.4 34.9 11.4Z" fill="${hc}"/>`;
    case 'bald': return `<path d="M34.7 13.6Q34.2 8.6 36.4 6.2Q35.6 10 36 13.8Z" fill="${hc}"/><path d="M45.3 13.6Q45.8 8.6 43.6 6.2Q44.4 10 44 13.8Z" fill="${hc}"/>`;
    case 'short': return `<path d="M34.6 12.6Q34.8 4.8 40 4.5Q45.2 4.8 45.4 12.6Q43.4 9.8 40.6 9.9Q36.8 10 34.6 12.6Z" fill="${hc}"/><path d="M36.4 7.2Q39.4 5.6 42.8 6.6" stroke="#fff" stroke-width=".8" fill="none" opacity=".22" stroke-linecap="round"/>`;
    default: return '';
  }
}
function figHat(hat, c){
  switch(hat){
    case 'cap': return `<path d="M34.6 10.4Q35.2 4.6 40 4.4Q44.8 4.6 45.4 10.4Q40 8.6 34.6 10.4Z" fill="${c}"/><path d="M40 9.6Q46.4 8.8 49.6 10.8Q46.4 12 40 11.4Z" fill="${shade(c,.16)}"/>`;
    case 'helmet': return `<path d="M34.2 11Q34.4 3.8 40 3.6Q45.6 3.8 45.8 11Q40 9.2 34.2 11Z" fill="${c}"/><path d="M37.4 4.4Q36.8 7 37 9.8M42.6 4.4Q43.2 7 43 9.8" stroke="#fff" stroke-width="1" fill="none" opacity=".65"/><path d="M34.6 11.4Q34.2 15 35.4 17.4M45.4 11.4Q45.8 15 44.6 17.4" stroke="#3b2a1a" stroke-width=".6" fill="none"/>`;
    case 'straw': return `<path d="M27.5 11.6L40 3.4L52.5 11.6Q40 14.4 27.5 11.6Z" fill="#e3cf9e"/><path d="M32.4 9.6L40 4.4M47.6 9.6L40 4.4M36.4 10.8L40 4.6M43.6 10.8L40 4.6" stroke="#c9ab6e" stroke-width=".45"/><path d="M34.8 10.6Q40 12 45.2 10.6" stroke="#c0392b" stroke-width=".9" fill="none"/>`;
    case 'bucket': return `<path d="M35 10.6Q35.4 4.8 40 4.6Q44.6 4.8 45 10.6Z" fill="${c}"/><path d="M32.8 10.6Q40 13.2 47.2 10.6L46.6 12.6Q40 14.8 33.4 12.6Z" fill="${shade(c,.14)}"/>`;
    case 'beret': return `<ellipse cx="40.6" cy="6.4" rx="6.4" ry="2.5" fill="${c}"/><circle cx="40.6" cy="4.2" r=".8" fill="${shade(c,.2)}"/>`;
    case 'band': return `<path d="M34.7 8.8Q40 6.6 45.3 8.8L45.2 10.8Q40 8.8 34.8 10.8Z" fill="${c}"/>`;
    case 'hardhat': return `<path d="M34.4 10.8Q34.8 4.4 40 4.2Q45.2 4.4 45.6 10.8Z" fill="${c}"/><path d="M32.8 10.8Q40 12.8 47.2 10.8L47 12.4Q40 14.2 33 12.4Z" fill="${shade(c,.12)}"/><rect x="38.8" y="4" width="2.4" height="5" rx="1" fill="${shade(c,.1)}"/>`;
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
function figure(o){
  const sk=o.skin||SK.l, robe=o.robe, dk=shade(robe,.16), sash=o.sash||shade(robe,.3);
  const hem=o.wide?15.5:13.5, sh=8.6; // 半寬：肩 / 衣襬
  let s=o.back||'';
  if(o.style==='long'||o.style==='bob'||o.style==='ponytail'||o.style==='curly') s+=figHair(o.style,o.hc);
  // 手臂（寬袖垂墜）
  if(o.pose==='raise'){
    s+=`<path d="M${40-sh+1} 24Q${40-sh-6.4} 20 ${40-sh-6.8} 12.6L${40-sh-3.4} 11.6Q${40-sh-2.6} 18 ${40-sh+2.4} 21.4Z" fill="${dk}"/><path d="M${40+sh-1} 24Q${40+sh+6.4} 20 ${40+sh+6.8} 12.6L${40+sh+3.4} 11.6Q${40+sh+2.6} 18 ${40+sh-2.4} 21.4Z" fill="${dk}"/>`;
    s+=`<circle cx="${40-sh-5.2}" cy="11.4" r="2" fill="${sk}"/><circle cx="${40+sh+5.2}" cy="11.4" r="2" fill="${sk}"/>`;
  } else if(o.pose==='pray'){
    s+=`<path d="M${40-sh+1} 24Q${40-sh-3.4} 33 ${37.4} 37.4L40 35.4Q${40-sh+3} 30 ${40-sh+3.4} 22.6Z" fill="${dk}"/><path d="M${40+sh-1} 24Q${40+sh+3.4} 33 ${42.6} 37.4L40 35.4Q${40+sh-3} 30 ${40+sh-3.4} 22.6Z" fill="${dk}"/>`;
  } else {
    s+=`<path d="M${40-sh+.6} 23.4Q${40-sh-3.2} 32 ${40-sh-2.2} 42.4L${40-sh+2.6} 43.4Q${40-sh+2.2} 33 ${40-sh+3.2} 24.6Z" fill="${dk}"/>`;
    s+=`<path d="M${40+sh-.6} 23.4Q${40+sh+3.2} 32 ${40+sh+2.2} 42.4L${40+sh-2.6} 43.4Q${40+sh-2.2} 33 ${40+sh-3.2} 24.6Z" fill="${dk}"/>`;
    s+=`<circle cx="${40-sh-.4}" cy="44.4" r="2" fill="${sk}"/><circle cx="${40+sh+.4}" cy="44.4" r="2" fill="${sk}"/>`;
  }
  // 長衣梯形
  s+=`<path d="M${40-sh} 56.4Q${40-sh+1.2} 34 ${40-sh+2.6} 23.4Q${40-sh+3.4} 20.2 40 20Q${40+sh-3.4} 20.2 ${40+sh-2.6} 23.4Q${40+sh-1.2} 34 ${40+hem} 56.4Q40 58.6 ${40-hem} 56.4Z" fill="${robe}"/>`;
  s+=`<path d="M${40+hem} 56.4Q${40+sh-1.2} 34 ${40+sh-2.6} 23.4Q${40+sh-4.6} 34 ${40+hem-3.4} 56.8Q${40+hem-1} 57 ${40+hem} 56.4Z" fill="${dk}" opacity=".38"/>`;
  // 衣紋垂墜線
  s+=`<path d="M${40-hem*.52} 38Q${40-hem*.6} 47 ${40-hem*.66} 55.6M${40+hem*.52} 38Q${40+hem*.6} 47 ${40+hem*.66} 55.6" stroke="${dk}" stroke-width=".6" fill="none" opacity=".45"/>`;
  // 腰帶與衣襟
  s+=`<path d="M${40-hem*.78} 33.6Q40 35 ${40+hem*.78} 33.6L${40+hem*.84} 37.4Q40 38.8 ${40-hem*.84} 37.4Z" fill="${sash}"/>`;
  s+=`<path d="M36.4 20.4L40 27.4L43.6 20.4" fill="none" stroke="${o.trim||dk}" stroke-width="1.5" stroke-linejoin="round"/>`;
  s+=`<path d="M40 27.4V33.8" stroke="${dk}" stroke-width=".65" opacity=".55"/>`;
  if(o.apron) s+=`<path d="M${40-hem*.62} 37.6L${40+hem*.62} 37.6L${40+hem*.8} 56.2Q40 57.8 ${40-hem*.8} 56.2Z" fill="${o.apron}"/><rect x="36.4" y="46" width="7.2" height="4.6" rx=".8" fill="${shade(o.apron,.07)}"/>`;
  if(o.pattern) s+=o.pattern;
  // 鞋
  s+=`<ellipse cx="36.4" cy="57.8" rx="3" ry="1.35" fill="#4a3a30"/><ellipse cx="43.6" cy="57.8" rx="3" ry="1.35" fill="#4a3a30"/>`;
  // 脖子與頭（微側臉）
  s+=`<path d="M38.5 16.4h3.4l.3 4.6q-2 1 -4 0z" fill="${shade(sk,.1)}"/>`;
  s+=`<path d="M34.9 11.6Q34.7 5.6 39.8 5.3Q44.9 5.6 45.1 10.8Q46.2 12.2 45.3 13.2Q45.7 14.6 44.6 15.4Q44.7 17.8 42.4 18.8Q39.8 19.8 37.4 18.5Q34.9 16.9 34.9 11.6Z" fill="${sk}"/>`;
  if(o.style&&!['long','bob','ponytail','curly'].includes(o.style)) s+=figHair(o.style,o.hc);
  if(o.hat) s+=figHat(o.hat,o.hatc||robe);
  // 五官：一兩筆
  if(o.sunglasses) s+=`<path d="M37.2 10.9h3.4a1.3 1.3 0 0 1 0 2.6h-1.8a1.6 1.6 0 0 1 -1.6 -2.6Z M41.8 10.9h3.4a1.6 1.6 0 0 1 -1.6 2.6h-1.8a1.3 1.3 0 0 1 0 -2.6Z" fill="#2b2b33"/><path d="M40.6 11.5h1.2" stroke="#2b2b33" stroke-width=".7"/>`;
  else if(o.eyes==='happy') s+=`<path d="M38.2 12.3q1.1 -1.3 2.2 0M42.2 12.3q1.1 -1.3 2.2 0" stroke="#3a2c22" stroke-width=".85" fill="none" stroke-linecap="round"/>`;
  else s+=`<ellipse cx="43.1" cy="12" rx=".72" ry="1.05" fill="#33261c"/><circle cx="43.35" cy="11.6" r=".24" fill="#fff"/><ellipse cx="39.7" cy="12" rx=".55" ry=".9" fill="#33261c" opacity=".55"/>`;
  s+=`<path d="M42.1 9.9q1.2 -.6 2.4 -.1" stroke="${o.browc||o.hc||'#3b2a1a'}" stroke-width=".8" fill="none" stroke-linecap="round"/>`;
  if(o.mouth==='open') s+=`<ellipse cx="43.7" cy="15.9" rx=".95" ry="1.15" fill="#8a3a2e"/>`;
  else if(o.mouth!=='none') s+=`<path d="M42.9 15.7q1 .8 2 .1" stroke="#8a3a2e" stroke-width=".7" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="41.6" cy="14.6" rx="1.5" ry=".9" fill="#f49a94" opacity=".32"/>`;
  if(o.glasses) s+=`<g fill="#fff" fill-opacity=".13" stroke="${o.glasses}" stroke-width=".7"><circle cx="39.7" cy="12" r="2.2"/><circle cx="43.2" cy="12" r="2.2"/></g><path d="M41.9 11.8h-.4M37.5 11.6l-2 -.7M45.4 11.6l1.6 -.6" stroke="${o.glasses}" stroke-width=".7" fill="none"/>`;
  if(o.mustache) s+=`<path d="M41.6 15.1q1.4 -1 2.8 -.2q1.2 -.7 2.2 .2q-1.2 .8 -2.4 .1q-1.4 .7 -2.6 -.1z" fill="${o.mustache}"/>`;
  if(o.beard) s+=`<path d="M38.6 17.6Q40.6 21.4 44 18.6Q44.4 21.8 41.8 23Q38.8 22 38.6 17.6Z" fill="${o.beard}"/>`;
  if(o.freckles) s+=`<g fill="#c98a5a" opacity=".65"><circle cx="41.4" cy="14" r=".32"/><circle cx="42.6" cy="14.4" r=".32"/><circle cx="44" cy="14" r=".32"/></g>`;
  s+=o.extra||'';
  if(o.acc&&FIG_ACC[o.acc]) s+=FIG_ACC[o.acc];
  return s;
}
const FIG = {
  photo:{skin:SK.l,hc:'#2b2420',style:'messy',robe:'#71804c',sash:'#8a5a3a',acc:'camera'},
  courier:{skin:SK.l,style:'none',hat:'cap',hatc:'#f08a3e',robe:'#f08a3e',sash:'#f6d58a',wide:1,
    back:`<rect x="44.5" y="18" width="16" height="16" rx="2.4" fill="#f2a65a"/><rect x="44.5" y="18" width="16" height="4" rx="1.6" fill="#d97a2f"/><path d="M48.5 26.4h8" stroke="#fbe2c4" stroke-width="1.2"/>`},
  foodie:{skin:SK.l,hc:'#5a3826',style:'long',robe:'#f0a3b4',sash:'#d65a7e',mouth:'open',acc:'phone',
    extra:`<path d="M58 16l1 -1a.95.95 0 0 1 1.35 1.35L58 18.7l-2.35 -2.35A.95.95 0 0 1 57 15z" fill="#e58aa0"/>`},
  chief:{skin:SK.m,hc:'#9a948a',style:'bald',robe:'#f2ede0',sash:'#c8453a',trim:'#c9bfa9',glasses:'#5a4a3a',mouth:'open',acc:'megaphone',
    pattern:`<path d="M30.5 46L49.5 38.4L50.6 41.4L31.6 49Z" fill="#c8453a"/>`},
  grandpa:{skin:SK.m,hc:'#efefe9',browc:'#c9c4bc',style:'bald',robe:'#c9b48c',sash:'#8a6f4a',glasses:'#7a6a4a',eyes:'happy',mustache:'#efefe9',acc:'cup'},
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
  boss:{skin:SK.t,hc:'#1f1a17',style:'buzz',robe:'#2b2b33',sash:'#c9a43a',sunglasses:0,acc:'envelope',
    extra:`<path d="M36.8 20.6Q40 24.4 43.2 20.6" stroke="#e2b84a" stroke-width="1.3" fill="none" stroke-dasharray="1.4 .8"/><path d="M36.4 9.8h3.2a1.2 1.2 0 0 1 0 2.4h-1.7a1.5 1.5 0 0 1 -1.5 -2.4Z M40.8 9.8h3.2a1.5 1.5 0 0 1 -1.5 2.4h-1.7a1.2 1.2 0 0 1 0 -2.4Z" fill="#2b2b33"/>`},
  keeper:{skin:SK.m,hc:'#b5b0a6',style:'buzz',robe:'#34507a',sash:'#e2c98a',eyes:'happy',beard:'#e9e6df',acc:'lantern'},
  dance:{skin:SK.t,hc:'#1f1a17',style:'long',hat:'band',hatc:'#c8453a',robe:'#c8453a',sash:'#f2c14e',eyes:'happy',pose:'raise',wide:1,
    pattern:`<path d="M28.6 44Q40 46.4 51.4 44M27.8 49.4Q40 52 52.2 49.4" stroke="#f2c14e" stroke-width="1.2" fill="none" stroke-dasharray="2.6 1.4"/>`},
  taxi:{skin:SK.m,hc:'#2b2420',style:'short',robe:'#eef2f5',sash:'#c9d3da',acc:'steering',
    back:`<g transform="translate(17,12)"><rect x="-8.6" y="-3.8" width="17.2" height="7.6" rx="1.8" fill="#f2c14e"/><text y="1.9" text-anchor="middle" font-size="5.4" font-weight="700" font-family="sans-serif" fill="#3b2a1a">TAXI</text></g>`},
  punk:{skin:SK.m,hc:'#e0b04a',browc:'#3b2a1a',style:'buzz',robe:'#f4f1ea',sash:'#3d6a8a',acc:'drink',
    pattern:`<path d="M31.4 21.6L34.4 33.6L31.8 34.4L29.4 24Z M48.6 21.6L45.6 33.6L48.2 34.4L50.6 24Z" fill="#3d6a8a"/><path d="M27.6 38q2.6 -3 5 -.8" stroke="#3d6a8a" stroke-width="1.1" fill="none"/>`},
  cyclist:{skin:SK.t,style:'none',hat:'helmet',hatc:'#e86f4e',robe:'#2f8fa0',sash:'#f2c14e',sunglasses:1,acc:'wheel'},
  fortune:{skin:SK.m,hc:'#d9d6cc',browc:'#d9d6cc',style:'bald',robe:'#5a4a7a',sash:'#3f3358',eyes:'happy',mustache:'#efefe9',beard:'#efefe9',acc:'banner',
    extra:`<path d="M35.4 9.8Q36 4.6 40 4.4Q44 4.6 44.6 9.8Q40 8.4 35.4 9.8Z" fill="#2b2b33"/><circle cx="40" cy="4" r="1.1" fill="#c8453a"/>`},
  santaizi:{skin:'#fbe3d6',hc:'#2b2420',style:'bun',robe:'#c8453a',sash:'#f2c14e',mouth:'open',sunglasses:1,wide:1,
    extra:`<circle cx="33.8" cy="5.4" r="2.6" fill="#2b2420"/><circle cx="46.2" cy="5.4" r="2.6" fill="#2b2420"/><path d="M33.4 2.8V.8M46.6 2.8V.8" stroke="#c8453a" stroke-width="1.3"/><path d="M34.6 9.4Q40 7 45.4 9.4L45 11.2Q40 9.2 35 11.2Z" fill="#f2c14e"/><circle cx="40" cy="8.4" r="1.2" fill="#5aa04a"/><ellipse cx="40" cy="24.6" rx="6.4" ry="2" fill="none" stroke="#f2c14e" stroke-width="1.8"/>`},
  backpacker:{skin:SK.l,hc:'#b5652d',style:'short',hat:'cap',hatc:'#3d86b8',robe:'#7a9a5a',sash:'#3b3b3b',beard:'#b5652d',mustache:'#b5652d',
    back:`<rect x="24" y="20" width="32" height="26" rx="7" fill="#d9774b"/><rect x="28" y="17.4" width="24" height="5.4" rx="2.6" fill="#c4683e"/>`,
    pattern:`<path d="M33.6 21.4L32.4 33.6M46.4 21.4L47.6 33.6" stroke="#3b3b3b" stroke-width="2.2"/>`},
  auntie:{skin:SK.m,hc:'#3b2a1a',style:'curly',hat:'band',hatc:'#d65a4e',robe:'#8d7bb8',sash:'#fbfaf6',eyes:'happy',apron:'#fbfaf6',acc:'spoon'},
  teafarmer:{skin:SK.t,style:'none',hat:'straw',robe:'#5f9472',sash:'#d6403a',eyes:'happy',
    back:`<path d="M49 22h14l-1.8 20H50.8z" fill="#d9b47a"/><path d="M49.8 27h12.4M50.4 32h11.2M51 37h10" stroke="#b8935a" stroke-width=".7"/><path d="M52 22q1.6 -5 4.4 -3.4q.8 -3.4 3.4 -1.8q2.6 -2.4 3.4 1.8" fill="#6aa35a"/>`,
    extra:`<path d="M33.2 12.4Q31.8 20 34.4 26L36.4 24Q34.8 18 35.6 13Z" fill="#d6403a"/><path d="M46.8 12.4Q48.2 20 45.6 26L43.6 24Q45.2 18 44.4 13Z" fill="#d6403a"/>`},
  mazu:{skin:SK.m,style:'none',hat:'cap',hatc:'#f2c14e',robe:'#f2c14e',sash:'#c8453a',acc:'flag',
    pattern:`<path d="M33 21.4L35.4 33.6L32.6 34.4L30.6 24Z M47 21.4L44.6 33.6L47.4 34.4L49.4 24Z" fill="#fbfaf6"/>`},
  migrant:{skin:SK.t,hc:'#2b2420',style:'short',hat:'cap',hatc:'#4f6b45',robe:'#4a5866',sash:'#e2d24a',acc:'phone',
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
  kungfu:{skin:SK.m,hc:'#3e3832',browc:'#231d18',style:'buzz',hat:'band',hatc:'#c8453a',robe:'#26262e',sash:'#f2efe6',mustache:'#3e3832',beard:'#3e3832',acc:'shuttlecock',
    pattern:`<path d="M40 27.4V56" stroke="#f2efe6" stroke-width=".6" opacity=".7"/>${[30,36,42,48].map(y=>`<path d="M37.8 ${y}h4.4" stroke="#f2efe6" stroke-width="1" stroke-linecap="round"/>`).join('')}`},
};
for(const k in FIG){ if(PEOPLE[k]) PEOPLE[k].art = figure(FIG[k]); }
PEOPLE.w_couple.art = `<g transform="translate(-11,4) scale(.93)">${figure({skin:SK.l,hc:'#3b2a1a',style:'ponytail',robe:'#e98aa0',sash:'#c45a78',mouth:'open',
  extra:`<path d="M37.4 9.6l3.2 1.2M45.6 9.6l-3.2 1.2" stroke="#3b2a1a" stroke-width=".9" stroke-linecap="round"/>`})}</g>`
  + `<g transform="translate(22,7) scale(.89)">${figure({skin:SK.m,hc:'#2b2420',style:'short',robe:'#5b86c0',sash:'#3a6396'})}</g>`;
