/* Door & Window Sensors Card - door and window contacts with animated doors and windows that swing open,
 * alarm shields and batteries. Styles: futuristic, industrial, sport, retro. auto: true picks up newly paired sensors.
 * Before this repository the card was called sensori-porta-card. That element name is still registered as an alias. */
const SPC_VERSION = "1.0.0";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();

const SPC_T = {
  it:{title:'Sensori porta',all:'Tutto chiuso',o1:'aperta',oN:'aperte',cN:'chiuse',s1:'sensore',sN:'sensori',u1:'non disponibile',uN:'non disponibili',
    allU:'Sensori non disponibili',chk:'Controlla batterie e rete',none:'Nessun sensore trovato',noneS:'Aggiungi entities oppure auto: true',
    O:'Aperta',C:'Chiusa',U:'Non disponibile',arm:'Allarme inserito',dis:'Allarme disinserito',trg:'Allarme in corso',alU:'Allarme non disponibile',
    inc:'nell\'allarme',incT:'Incluso nell\'allarme',lb1:'batteria scarica',lbN:'batterie scariche',bat:'Batteria',ago:'Ultimo cambio',now:'adesso',d:'g',
    open:'APERTE',closed:'CHIUSO'},
  en:{title:'Door sensors',all:'All closed',o1:'open',oN:'open',cN:'closed',s1:'sensor',sN:'sensors',u1:'unavailable',uN:'unavailable',
    allU:'Sensors unavailable',chk:'Check batteries and network',none:'No sensors found',noneS:'Add entities or auto: true',
    O:'Open',C:'Closed',U:'Unavailable',arm:'Alarm armed',dis:'Alarm disarmed',trg:'Alarm triggered',alU:'Alarm unavailable',
    inc:'in the alarm',incT:'Included in the alarm',lb1:'low battery',lbN:'low batteries',bat:'Battery',ago:'Last change',now:'now',d:'d',
    open:'OPEN',closed:'CLOSED'}
};

/* Card look per style (same family values as shutter-card / water-leak-card) */
const SPC_RIV=['14px 14px','calc(100% - 14px) 14px','14px calc(100% - 14px)','calc(100% - 14px) calc(100% - 14px)'].map(p=>`radial-gradient(circle at ${p},#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,#0000 5px)`).join(',');
const SPC_S = {
  futuristic:{f:'Orbitron,"Segoe UI",Roboto,sans-serif',n:'Orbitron,ui-monospace,Menlo,monospace',tx:'#dff8ff',dim:'#86aec4',arm:'#C77DFF',
    ok:'#3DFFA8',op:'#FFC24D',al:'#FF3B5C',off:'#6f8aa3',okf:'#3DFFA8',opf:'#FFC24D',alf:'#FF3B5C',offf:'#6f8aa3',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,#0000 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'repeating-linear-gradient(0deg,#ffffff06 0 1px,#0000 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,#0000 1px 18px)',
    bd:'1px solid #00E5FF66',r:'18px',sh:'0 0 14px #00E5FF2a'},
  industrial:{f:'"Arial Black","Arial Bold",Arial,sans-serif',n:'"Courier New",Courier,monospace',tx:'#f3e7c4',dim:'#c2b48e',arm:'#6fd35c',
    ok:'#6fd35c',op:'#ffc21a',al:'#ff4b3a',off:'#a39c8a',okf:'#4fb83e',opf:'#E0A800',alf:'#c0161c',offf:'#77736a',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',deco:SPC_RIV+',repeating-linear-gradient(90deg,#ffffff05 0 2px,#0000 2px 6px)',
    bd:'3px solid #6b6e74',r:'10px',sh:'0 4px 16px #0009'},
  sport:{f:'Rajdhani,"Segoe UI",Roboto,sans-serif',n:'Orbitron,ui-monospace,Menlo,monospace',tx:'#ffffff',dim:'#a8a8a8',arm:'#22DD5F',
    ok:'#22DD5F',op:'#FF8A1F',al:'#FF2A2A',off:'#8a8a8a',okf:'#1fc455',opf:'#FF6A00',alf:'#FF2A2A',offf:'#555555',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'repeating-linear-gradient(45deg,#ffffff07 0 4px,#0000 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,#0000 4px 8px),linear-gradient(180deg,#0000 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),#0000 calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),#0000 calc(100% - 5px))',
    bd:'1px solid #FF2A2A88',r:'14px',sh:'0 0 14px #FF2A2A2a'},
  retro:{f:'Righteous,"Trebuchet MS",sans-serif',n:'Righteous,"Trebuchet MS",sans-serif',tx:'#3d2b1f',dim:'#76604c',arm:'#1f7a6f',
    ok:'#1f7a6f',op:'#9a5b0c',al:'#c0412a',off:'#7d6e60',okf:'#2a9d8f',opf:'#d4962a',alf:'#e76f51',offf:'#9a8f80',
    bg:'linear-gradient(170deg,#f3e9d2,#e6d9bb)',deco:'radial-gradient(130% 70% at 50% -10%,#ffffff80,#0000 60%)',
    bd:'3px solid #c9ccd1',r:'22px',sh:'0 10px 26px #3d2b1f4d,0 2px 6px #3d2b1f26,inset 0 0 0 1px #ffffffb0'}
};

const spEsc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const spP2=n=>String(n).padStart(2,'0');
const spAgo=(ms,T)=>{ const s=Math.max(0,Math.floor(ms/1e3)),m=Math.floor(s/60),h=Math.floor(m/60),d=Math.floor(h/24);
  return s<60?T.now:m<60?`${m} min`:h<24?`${h} h ${spP2(m%60)}`:`${d} ${T.d} ${h%24} h`; };
const spGlob=g=>new RegExp('^'+String(g).trim().replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$','i');
const spXY=(r,a)=>{ const d=a*Math.PI/180; return [(45+r*Math.sin(d)).toFixed(2),(45-r*Math.cos(d)).toFixed(2)]; };
const spArc=(r,a0,a1)=>{ const p=spXY(r,a0),q=spXY(r,a1); return `M${p[0]} ${p[1]}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${q[0]} ${q[1]}`; };
const spM='color-mix(in srgb,';
const SPC_SUF=/_(contact|contatto|window|door|opening|finestra|porta)$/;
const SPC_LEAD=/^(sensore|sensor|contatto|contact)\s+/i, SPC_TAIL=/\s+(porta|door|window|finestra|contatto|contact|apertura|opening|sensore|sensor)$/i;
/* "sensore portafinestra bagno Porta" -> "Portafinestra bagno" */
const spName=(st,e)=>{ let f=String((st&&st.attributes&&st.attributes.friendly_name)||e.split('.').pop().replace(SPC_SUF,'').replace(/_/g,' ')).trim();
  for(let i=0;i<2;i++){ f=f.replace(SPC_LEAD,'').replace(SPC_TAIL,''); } return f.charAt(0).toUpperCase()+f.slice(1); };
/* d door, w window, f French window: name first, then device_class, then entity id */
const spKind=(n,e,dc)=>{ const t=s=>/porta ?finestr|french|patio/.test(s)?'f':/finestr|window|lucernar|vasistas|skylight|velux/.test(s)?'w':/porta|door|portone|portoncino|cancell|gate|ingresso|garage|basculant/.test(s)?'d':'';
  return t(String(n).toLowerCase())||(dc==='window'?'w':dc==='door'||dc==='garage_door'?'d':'')||t(e.toLowerCase())||'d'; };
const SPC_SH='M12 2.4l8.2 3.1v6.1c0 5.1-3.5 8.8-8.2 10.1-4.7-1.3-8.2-5-8.2-10.1V5.5z';
const SPC_CLK='<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.9" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6 3.2V6l1.9 1.3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const SPC_OFF='<svg viewBox="0 0 24 24" width="10" height="10"><path d="M2.5 9a14 14 0 0 1 19 0M6 12.5a9 9 0 0 1 12 0M9.4 16a4 4 0 0 1 5.2 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="19.5" r="1.9" fill="currentColor"/><path d="M4 3l16 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>';
const spLock=(c,w)=>`<path d="M38.5 43.5v-6a6.5 6.5 0 0 1 13 0v6" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><rect x="34" y="43" width="22" height="16.5" rx="3" fill="${c}" fill-opacity=".22" stroke="${c}" stroke-width="${(w*.85).toFixed(2)}"/><circle cx="45" cy="49.6" r="2.3" fill="${c}"/><path d="M45 51v4.2" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;

/* shared gradients/patterns, one hidden <svg> per card */
const SPC_DEFS = {
  futuristic:'',
  industrial:'<linearGradient id="im" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a9ea5"/><stop offset=".5" stop-color="#6e7279"/><stop offset="1" stop-color="#4b4e54"/></linearGradient><linearGradient id="ib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a1"/><stop offset=".45" stop-color="#c9a03c"/><stop offset="1" stop-color="#6e5214"/></linearGradient><radialGradient id="lh" cx=".38" cy=".32" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="ld" r=".5"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>',
  sport:'<pattern id="scf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#141414"/><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#222"/></pattern><linearGradient id="sgl" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="sr" x2="1"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient>',
  retro:'<linearGradient id="rc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset=".55" stop-color="#9ea3ab"/><stop offset="1" stop-color="#e9ebee"/></linearGradient><radialGradient id="rbk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#2b1a10"/></radialGradient>'
};

/* ---- header emblem, one per style.  I = {o: open, t: total} ---- */
const SPC_EM = {
  futuristic(lv,c,I,T){
    let tk=''; for(let i=0;i<24;i++){ const a=spXY(40,i*15),b=spXY(i%6?42:44.5,i*15); tk+=`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; }
    const mid=lv==='ok'?`<g class="gl">${spLock(c,2.6)}</g>`:lv==='off'?`<text x="45" y="53" text-anchor="middle" font-family="Orbitron,monospace" font-weight="900" font-size="22" fill="${c}">—</text>`
      :`<text class="gl" x="45" y="53" text-anchor="middle" font-family="Orbitron,monospace" font-weight="900" font-size="${I.o>9?21:26}" fill="${c}">${I.o}</text><text x="45" y="63.5" text-anchor="middle" font-family="Orbitron,monospace" font-weight="700" font-size="5.4" letter-spacing=".8" fill="${c}" opacity=".85">${T.open}</text>`;
    return `<svg viewBox="0 0 90 90" style="color:${c}"><path d="${tk}" stroke="${c}" stroke-opacity=".5"/><g class="rot"><circle cx="45" cy="45" r="36" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="16 7 3 7" opacity=".85"/></g>
<g class="rot2"><path d="${spArc(32,-50,50)}" fill="none" stroke="#C77DFF" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></g><circle class="pr" cx="45" cy="45" r="28" fill="none" stroke="${c}" stroke-width="1.4"/><circle cx="45" cy="45" r="28" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-opacity=".6"/>${mid}</svg>`;
  },
  industrial(lv,c,I){
    const rv=[[11,11],[79,11],[11,79],[79,79]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#c4c8ce" stroke="#2a2b2e"/><path d="M${x-1.8} ${y+1}l3.6-2" stroke="#55595f"/>`).join('');
    const g=lv==='ok'?spLock('#1d1d1d',2.9):lv==='off'?'':`<text x="45" y="${I.o>9?54:56}" text-anchor="middle" font-family="'Courier New',monospace" font-weight="700" font-size="${I.o>9?24:32}" fill="${lv==='al'?'#fff':'#111'}"${lv==='al'?' stroke="#2a0503" stroke-width="2.2" paint-order="stroke"':''}>${I.o}</text>`;
    return `<svg viewBox="0 0 90 90"><rect x="2" y="2" width="86" height="86" rx="7" fill="url(#im)" stroke="#1a1a1a" stroke-width="2"/>${rv}
<circle cx="45" cy="45" r="33" fill="url(#ib)" stroke="#1a1a1a" stroke-width="1.5"/><circle cx="45" cy="45" r="27.5" fill="#111"/>
<g class="lp${lv==='al'?' fl':''}" style="color:${c}"><circle cx="45" cy="45" r="24.5" fill="${lv==='off'?'#3a3a3a':c}"/></g><circle cx="45" cy="45" r="24.5" fill="url(#ld)"/>${g}<circle cx="45" cy="45" r="24.5" fill="url(#lh)"/></svg>`;
  },
  sport(lv,c,I,T){
    const n=10,lit=lv==='off'?0:lv==='op'?Math.max(2,Math.min(n,Math.round(n*I.o/Math.max(1,I.t)))):n; let L='';
    for(let i=0;i<n;i++) L+=`<path class="${i<lit?'ld':''}" style="animation-delay:-${(i*.08).toFixed(2)}s" d="M${(13.4+i*6.6).toFixed(1)} 13h4.6l-1 6.4h-4.6z" fill="${i<lit?c:'#2a2a2a'}"${i<lit?` filter="drop-shadow(0 0 2px ${c})"`:''}/>`;
    const big=lv==='ok'?'OK':lv==='off'?'—':String(I.o);
    return `<svg viewBox="0 0 90 90"><g transform="translate(5 0) skewX(-7)"><rect x="4" y="5" width="82" height="80" rx="9" fill="url(#scf)" stroke="#3a3a3a" stroke-width="1.5"/><rect x="4" y="5" width="82" height="80" rx="9" fill="url(#sgl)"/>${L}
<rect x="12" y="25" width="66" height="40" rx="3" fill="#050505" stroke="#2c2c2c"/><text x="45" y="56" text-anchor="middle" font-family="Orbitron,monospace" font-style="italic" font-weight="900" font-size="${big.length>1?26:30}" fill="${c}" style="filter:drop-shadow(0 0 5px ${c}88)">${big}</text>
<text x="45" y="77" text-anchor="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="9.5" letter-spacing="1.6" fill="#cfcfcf">${lv==='op'||lv==='al'?T.open:lv==='ok'?T.closed:''}</text><path d="M58 85l14-14h5L63 85zM66 85l14-14h4L70 85z" fill="url(#sr)"/></g></svg>`;
  },
  retro(lv,c,I,T,a0,a1){
    let tk=''; for(let a=-120;a<=120;a+=20){ const p=spXY(31.5,a),q=spXY(a%60?28.5:27,a); tk+=`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; }
    const zn=[[-120,-30,'#2a9d8f'],[-30,30,'#e9c46a'],[30,120,'#e76f51']].map(([a,b,k])=>`<path d="${spArc(25,a,b)}" stroke="${k}"/>`).join('');
    return `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="44" fill="url(#rc)" stroke="#8e939b" stroke-width=".6"/><circle cx="45" cy="45" r="38" fill="#fffaf0" stroke="#cfc4aa"/>
<g fill="none" stroke-width="4.2">${zn}</g><path d="${tk}" stroke="#3d2b1f" stroke-width="1"/>
<rect x="35.5" y="60" width="19" height="13" rx="3" fill="#3d2b1f"/><text x="45" y="70.4" text-anchor="middle" font-family="Righteous,'Trebuchet MS',sans-serif" font-size="10.5" fill="${lv==='ok'?'#7fd6c9':lv==='off'?'#b9ab98':'#ffd38a'}">${lv==='off'?'—':I.o}</text>
<g class="nd${a0!==a1?' sw':''}" style="--a0:${a0}deg;--a1:${a1}deg"><g class="${lv==='al'?'wb':''}"><path d="M43.7 48L45 15.5L46.3 48Z" fill="#c0412a"/><path d="M44.1 48h1.8l-.4 7h-1z" fill="#3d2b1f"/></g></g>
<circle cx="45" cy="45" r="6.5" fill="url(#rbk)"/><circle cx="45" cy="45" r="2.2" fill="url(#rc)"/><path d="M14 42A31 31 0 0 1 57 12.5A35 35 0 0 0 14 42Z" fill="#fff" opacity=".5"/></svg>`;
  }
};
const spNeedle=(lv,o)=>lv==='ok'?-95:lv==='off'?-120:lv==='al'?78:-18+10*Math.min(4,Math.max(0,o-1));

/* alarm strip icon per style (a = armed) */
const SPC_AI = {
  futuristic:(a,c)=>`<svg viewBox="0 0 24 24"><path d="${SPC_SH}" fill="${a?c:'none'}" fill-opacity="${a?.25:0}" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/>${a?`<path d="M8.4 12.2l2.5 2.5 4.8-5.2" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`:''}</svg>`,
  industrial:a=>`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="url(#ib)" stroke="#1a1a1a"/><circle cx="12" cy="12" r="8" fill="#141414"/><g transform="rotate(${a?45:-45} 12 12)"><rect x="10.5" y="5" width="3" height="14" rx="1" fill="url(#ib)" stroke="#000" stroke-width=".5"/></g><circle cx="12" cy="12" r="1.4" fill="#1a1a1a"/></svg>`,
  sport:(a,c)=>`<svg viewBox="0 0 24 24"><path d="${SPC_SH}" fill="${a?c:'#2a2a2a'}" stroke="${a?c:'#777'}" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 15.5L17 7.5" stroke="${a?'#111':'#555'}" stroke-width="2.4"/></svg>`,
  retro:a=>`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.4" fill="url(#rc)"/><circle cx="12" cy="12" r="8.8" fill="url(#rbk)"/><g transform="rotate(${a?40:-40} 12 12)"><path d="M12 4.4v5.4" stroke="#fffaf0" stroke-width="2.3" stroke-linecap="round"/></g><circle cx="12" cy="12" r="2.4" fill="url(#rc)"/></svg>`
};

/* ---- per-style CSS: card, rows and the drawing of the doors/windows ---- */
const SPC_CSS = {
futuristic:`
ha-card::after{content:'';position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,#0000,${spM}var(--lv) 8%,#0000),#0000);animation:spScan 5s linear infinite;pointer-events:none}
ha-card.al{border-color:#FF3B5C;background:radial-gradient(120% 90% at 0% 0%,#FF3B5C2e 0%,#0000 55%),linear-gradient(160deg,#120a1f,#1a0d2c 60%,#0a0614)}
.nm{color:#9fdcf0}
.hl{font-size:19px;letter-spacing:1px;text-transform:uppercase;text-shadow:0 0 12px var(--lv)}
.hn{font-size:11px;letter-spacing:.6px;text-transform:uppercase;color:#cfefff;line-height:1.4}
.sb{font-size:10.5px;letter-spacing:.4px}
.em .gl{filter:drop-shadow(0 0 5px currentColor)}
.bn{height:1px;background:linear-gradient(90deg,#0000,#00E5FF 20%,#C77DFF 80%,#0000);box-shadow:0 0 8px #00E5FF}
.as{border:1px solid ${spM}var(--ac) 55%,#0000);border-radius:10px;background:linear-gradient(90deg,${spM}var(--ac) 16%,#0000),#0000 75%);box-shadow:inset 0 0 16px ${spM}var(--ac) 10%,#0000)}
.as b{font-size:11px;letter-spacing:1.6px;text-shadow:0 0 8px var(--ac)}
.as .ai svg{filter:drop-shadow(0 0 4px var(--ac))}
.as .ac{font-size:10px;letter-spacing:.5px}
.r{background:linear-gradient(160deg,#10264cb0,#071229c8);border:1px solid #00E5FF2e;border-radius:10px;box-shadow:inset 0 0 18px #00E5FF0c}
.r::before{content:'';position:absolute;left:-1px;top:12px;bottom:12px;width:2px;border-radius:2px;background:var(--k);box-shadow:0 0 8px var(--k)}
.r.o{border-color:${spM}var(--k) 60%,#0000);background:linear-gradient(160deg,${spM}var(--k) 12%,#10264cb0),#071229c8)}
.rn{font-size:11.5px;letter-spacing:.9px;text-transform:uppercase;color:#e6fbff}
.ch{font:700 9px/1 var(--n);letter-spacing:1.3px;text-transform:uppercase;color:var(--k);border:1px solid var(--k);background:${spM}var(--k) 14%,#0000);padding:4px 7px;border-radius:20px;text-shadow:0 0 6px var(--k)}
.ag,.ba{font-size:9.5px;letter-spacing:.3px}
.sd svg{filter:drop-shadow(0 0 3px var(--sc))}
.fr{border:1.5px solid #00E5FF;border-radius:3px 3px 0 0;border-bottom:0;box-shadow:0 0 6px #00E5FF88,inset 0 0 5px #00E5FF44}
.w .fr{border-bottom:1.5px solid #00E5FF;border-radius:3px}
.gp{background:#020814}
.ic.o .gp{background:radial-gradient(90% 75% at 50% 55%,var(--k),${spM}var(--k) 22%,#020814) 75%);box-shadow:0 0 12px ${spM}var(--k) 70%,#0000)}
.lf{background:linear-gradient(160deg,#16407a,#0a1d40 70%);border:1px solid #00E5FFb0;box-shadow:inset 0 0 7px #00E5FF30}
.d .lf::before{content:'';position:absolute;inset:5px 4px 6px;border:1px solid #00E5FF40;border-radius:1px;background:linear-gradient(90deg,#0000 45%,#C77DFF55 50%,#0000 55%)}
.d .lf b{right:2.5px;top:calc(50% - 4px);width:2.6px;height:8px;border-radius:2px;background:#C77DFF;box-shadow:0 0 5px #C77DFF}
.w .lf,.f .lf{background:linear-gradient(135deg,#00E5FF55,#0b2348 45%,#071a3a 70%,#00E5FF2a)}
.w .lf::before,.f .lf::before{content:'';position:absolute;left:0;right:0;top:48%;height:1px;background:#00E5FF;box-shadow:0 0 4px #00E5FF}
.f .lf::after{content:'';position:absolute;left:0;right:0;top:24%;height:1px;background:#00E5FF88}
.lf.a b{right:1px} .lf.b b{left:1px}
.w .lf b,.f .lf b{top:calc(50% - 3px);width:2px;height:6px;background:#C77DFF;box-shadow:0 0 4px #C77DFF}
.sl{height:1.5px!important;background:#00E5FF;box-shadow:0 0 6px #00E5FF}
.w .sl{height:2px!important;top:44px!important}`,
industrial:`
ha-card{padding:20px 20px 22px}
.nm{display:inline-block;max-width:100%;box-sizing:border-box;background:linear-gradient(#f3d77f,#b88a2a);color:#1a1a1a;padding:4px 12px 3px;border:1px solid #111;border-radius:3px;box-shadow:inset 0 1px 0 #fff9,0 2px 0 #000a;opacity:1;font-size:11px;letter-spacing:2px;text-shadow:0 1px 0 #fff6}
.hl{font-size:20px;margin-top:8px;text-transform:uppercase;letter-spacing:.5px;text-shadow:0 1px 0 #000,0 0 10px ${spM}var(--lv) 40%,#0000)}
.hn{font:700 13.5px/1.3 var(--n);color:#f3e7c4}
.sb{font-family:var(--n);font-weight:700;color:#d8cba6;font-size:12.5px}
.em svg{filter:drop-shadow(0 3px 4px #000a)}
.lp{filter:drop-shadow(0 0 9px currentColor)}
.off .lp{filter:none}
.bn{height:8px;border-radius:2px;background:linear-gradient(#111,#2a2b2e);box-shadow:inset 0 1px 2px #000,0 1px 0 #ffffff14}
.op .bn,.al .bn{background:repeating-linear-gradient(-45deg,#E0A800 0 7px,#111 7px 14px);background-size:20px 8px;animation:spHz 1s linear infinite}
.as{background:#141416;border:3px solid #0b0b0c;border-radius:4px;box-shadow:inset 0 2px 6px #000d,0 1px 0 #ffffff1c}
.al .as{border-color:#0000;background:linear-gradient(#141416,#141416) padding-box,repeating-linear-gradient(-45deg,#E0A800 0 7px,#111 7px 14px) border-box}
.as b{font:700 14px var(--n);letter-spacing:1px;color:var(--ac);text-shadow:0 0 7px ${spM}var(--ac) 65%,#0000)}
.as .ac{font:700 12px var(--n);color:#c2b48e}
.r{padding-right:16px;background:repeating-linear-gradient(90deg,#ffffff06 0 2px,#0000 2px 5px),linear-gradient(165deg,#5e6167,#45484d 55%,#36383c);border:2px solid #1f2023;border-radius:5px;box-shadow:inset 0 1px 0 #ffffff30,0 3px 7px #000a}
.r::after{content:'';position:absolute;right:4px;top:4px;bottom:4px;width:6px;pointer-events:none;background:radial-gradient(circle at 3px 3px,#c4c8ce 0 1.7px,#2a2b2e 2.1px,#0000 2.6px),radial-gradient(circle at 3px calc(100% - 3px),#c4c8ce 0 1.7px,#2a2b2e 2.1px,#0000 2.6px)}
.r.o::before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:repeating-linear-gradient(-45deg,#E0A800 0 4px,#111 4px 8px);border-right:1px solid #111}
.r.o{padding-left:14px}
.r.al{border-color:#ff4b3a}
.rn{font-size:12.5px;letter-spacing:.7px;text-transform:uppercase;text-shadow:0 1px 0 #000}
.ch{font:900 9.5px/1 "Arial Black",Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#111;background:linear-gradient(${spM}var(--kf) 70%,#fff),var(--kf) 55%,${spM}var(--kf) 75%,#000));padding:4px 7px 3px;border:1px solid #111;border-radius:2px;box-shadow:inset 0 1px 0 #ffffff55,0 2px 0 #000a}
.r.al .ch,.r.u .ch{color:#fff;text-shadow:0 1px 0 #0009}
.ag,.ba{font:700 12px var(--n);color:#e8dcb8}
.fr{border:3px solid #17181a;border-bottom:0;border-radius:2px 2px 0 0;box-shadow:inset 0 0 0 1px #7d8188,0 0 0 1px #ffffff18}
.w .fr{border-bottom:3px solid #17181a;border-radius:2px}
.gp{background:#0b0b0c}
.ic.o .gp{background:radial-gradient(85% 65% at 50% 55%,var(--k),#1a1206 78%)}
.lf{background:repeating-linear-gradient(90deg,#ffffff0d 0 1px,#0000 1px 3px),linear-gradient(160deg,#a9adb4,#73777e 55%,#4b4e54);border:1px solid #111}
.d .lf::before{content:'';position:absolute;inset:1px;background:radial-gradient(circle at 3px 3px,#e2e5e8 0 .9px,#2a2b2e 1.3px,#0000 1.7px),radial-gradient(circle at calc(100% - 3px) 3px,#e2e5e8 0 .9px,#2a2b2e 1.3px,#0000 1.7px)}
.d .lf::after{content:'';position:absolute;left:2px;right:2px;bottom:2px;height:8px;background:repeating-linear-gradient(-45deg,#E0A800 0 3px,#111 3px 6px);border:1px solid #111}
.d .lf b{right:2.5px;top:calc(50% - 5px);width:3px;height:10px;border-radius:1px;background:linear-gradient(90deg,#fbe7a1,#b88a2a);border:1px solid #3a2a08}
.w .lf,.f .lf{border:2px solid #2a2b2e;background:linear-gradient(#ffffff1c 1px,#0000 1px) 0 0/5px 5px,linear-gradient(90deg,#ffffff1c 1px,#0000 1px) 0 0/5px 5px,linear-gradient(160deg,#6b8a9b,#2d404c)}
.f .lf::after{content:'';position:absolute;left:0;right:0;bottom:0;height:11px;background:linear-gradient(160deg,#9a9ea5,#5b5f66);border-top:2px solid #2a2b2e}
.lf.a b{right:1px} .lf.b b{left:1px}
.w .lf b,.f .lf b{top:calc(50% - 3px);width:2.4px;height:7px;background:#c9a03c;border:.5px solid #3a2a08}
.sl{background:repeating-linear-gradient(-45deg,#E0A800 0 4px,#111 4px 8px);border:1px solid #111;height:4px!important}
.d .sl,.f .sl{top:50px!important}`,
sport:`
ha-card{padding:16px 16px 28px}
.nm{font-size:14px;letter-spacing:2px;font-style:italic;opacity:.75}
.hl{font-size:29px;font-style:italic;text-transform:uppercase;letter-spacing:.5px;line-height:1;text-shadow:0 0 14px ${spM}var(--lv) 45%,#0000)}
.hn{font-size:15.5px;font-weight:700;color:#ececec;line-height:1.2}
.sb{font-size:14px;font-weight:700;color:#bdbdbd}
.bn{height:4px;background:linear-gradient(90deg,var(--lvf),#FF6A00 40%,#ffffff26 40.4%,#ffffff08);transform:skewX(-30deg)}
.as{background:linear-gradient(135deg,#262626,#111);border-left:6px solid var(--ac);border-radius:3px;transform:skewX(-8deg);box-shadow:0 4px 10px #000b}
.as>*{transform:skewX(8deg)}
.as b{font:italic 700 16px/1 var(--f);letter-spacing:1.4px}
.as .ac{font:italic 700 13px var(--f);color:#c8c8c8}
.r{overflow:hidden;background:linear-gradient(160deg,#222,#0d0d0d);border:1px solid #2f2f2f;border-radius:8px;box-shadow:inset 0 1px 0 #ffffff14,0 4px 10px #000b;padding-left:12px}
.r::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--k);box-shadow:0 0 10px var(--k)}
.r::after{content:'';position:absolute;right:-10px;bottom:0;width:64px;height:3px;background:linear-gradient(90deg,#FF2A2A,#FF6A00);transform:skewX(-40deg)}
.r.al{border-color:#FF2A2A}
.rn{font-size:16.5px;font-style:italic;letter-spacing:.5px;text-transform:uppercase;line-height:1.05}
.ch{font:700 12px/1 var(--f);letter-spacing:1.2px;text-transform:uppercase;color:#fff;background:linear-gradient(135deg,var(--kf),${spM}var(--kf) 55%,#000));padding:4px 9px 3px;transform:skewX(-12deg);border-radius:2px}
.r.c .ch{background:#1c1c1c;color:var(--k);box-shadow:inset 0 0 0 1px ${spM}var(--k) 70%,#0000)}
.ag,.ba{font:italic 700 10.5px var(--n)}
.ic{transform:skewX(-6deg)}
.fr{border:2px solid #0000;border-bottom:0;border-radius:3px 3px 0 0;background:linear-gradient(135deg,#f4f4f4,#7a7a7a 50%,#e2e2e2) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0)}
.w .fr{border-bottom:2px solid #0000;border-radius:3px}
.gp{background:#050505}
.ic.o .gp{background:radial-gradient(85% 70% at 50% 55%,var(--k),${spM}var(--k) 18%,#050505) 78%);box-shadow:0 0 12px ${spM}var(--k) 60%,#0000)}
.lf{background:repeating-linear-gradient(45deg,#2c2c2c 0 2px,#151515 2px 4px);border:1px solid #4a4a4a}
.d .lf::before{content:'';position:absolute;inset:0;background:linear-gradient(118deg,#0000 38%,#FF2A2A 38% 50%,#0000 50% 56%,#FF6A00 56% 62%,#0000 62%)}
.d .lf b{right:2.5px;top:calc(50% - 4px);width:3px;height:8px;border-radius:1px;background:#e6e6e6}
.w .lf,.f .lf{background:linear-gradient(150deg,#ffffff30,#0000 38%),linear-gradient(160deg,#303030,#0c0c0c);border:1px solid #5a5a5a}
.w .lf::after,.f .lf::after{content:'';position:absolute;left:0;right:0;bottom:3px;height:2px;background:linear-gradient(90deg,#FF2A2A,#FF6A00)}
.lf.a b{right:1px} .lf.b b{left:1px}
.w .lf b,.f .lf b{top:calc(50% - 3px);width:2px;height:6px;background:#FF6A00}
.sl{background:linear-gradient(90deg,#FF2A2A,#FF6A00);height:3px!important;transform:skewX(-30deg)}`,
retro:`
ha-card{padding:18px 18px 20px}
.nm{font-size:14px;letter-spacing:.6px;text-transform:none;opacity:1;color:#7a6450;font-weight:400}
.hl{font-size:26px;font-weight:400;line-height:1.05}
.hn{font-size:14.5px;color:#4e3a2b}
.sb{font-size:13px}
.em svg{filter:drop-shadow(0 2px 3px #3d2b1f55)}
.bn{height:7px;border-radius:4px;overflow:hidden;background:linear-gradient(#fff,#dfe2e6 35%,#9ea3aa 55%,#c9ccd1 75%,#f4f5f7);box-shadow:0 1px 2px #3d2b1f40}
.bn::after,.as::after{content:'';position:absolute;top:0;bottom:0;width:70px;left:-70px;background:linear-gradient(90deg,#0000,#ffffffcc,#0000);animation:spGt 7s ease-in-out infinite;pointer-events:none}
.as>*{position:relative;z-index:1}
.as{overflow:hidden;padding:5px 16px 5px 6px;border-radius:999px;background:linear-gradient(#fff,#e4e6e9 35%,#aeb2b9 55%,#cfd2d6 75%,#f6f7f8);box-shadow:0 2px 5px #3d2b1f40,inset 0 1px 0 #fff}
.as .ai{width:28px;height:28px;filter:drop-shadow(0 1px 1px #3d2b1f66)}
.as b{font-weight:400;font-size:15px;letter-spacing:.4px;text-transform:none;color:var(--ac)}
.as .ac{font-size:13px;color:#3d2b1f}
.r{background:linear-gradient(170deg,#fffaf0,#f3e8cf);border:2px solid #c9ccd1;border-radius:16px;box-shadow:inset 0 1px 0 #fff,0 3px 8px #3d2b1f2e}
.r.o{border-color:var(--kf)}
.rn{font-size:15.5px;font-weight:400;line-height:1.12}
.ch{font-size:10.5px;letter-spacing:1px;text-transform:uppercase;color:#fffaf0;background:var(--kf);padding:4px 10px 3px;border-radius:12px;box-shadow:inset 0 1px 0 #ffffff70,inset 0 -2px 0 #00000026}
.ag,.ba{font:400 12px var(--n);color:#76604c}
.sd svg{filter:drop-shadow(0 1px 1px #3d2b1f55)}
.fr{border:3px solid #aeb2b9;border-bottom:0;border-radius:13px 13px 0 0;box-shadow:inset 0 1px 0 #ffffffcc,0 0 0 1px #8e939b,0 1px 3px #3d2b1f40;background:none}
.f .fr{border-radius:16px 16px 0 0}
.w .fr{border-bottom:3px solid #aeb2b9;border-radius:9px}
.gp{background:#4b3a2c;border-radius:10px 10px 0 0}
.f .gp{border-radius:13px 13px 0 0} .w .gp{border-radius:6px}
.ic.o .gp{background:radial-gradient(90% 70% at 50% 60%,#fff3c4,var(--kf) 85%)}
.d .lf{border-radius:10px 10px 1px 1px;background:linear-gradient(170deg,#3cbcac,#22867a);box-shadow:inset 0 1px 0 #ffffff80,inset -2px 0 0 #0000001a}
.d .lf::before{content:'';position:absolute;left:50%;top:7px;width:11px;height:11px;margin-left:-7.5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#f2fbf9,#9fd3ca);border:2px solid #e6e8eb;box-shadow:0 0 0 1px #8e939b}
.d .lf b{right:2.5px;top:calc(52% - 2.5px);width:5px;height:5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#8e939b)}
.w .lf,.f .lf{background:linear-gradient(150deg,#ffffffb0,#0000 36%),linear-gradient(#a9dcd3,#6fb9ad);border:2px solid #fffaf0;box-shadow:inset 0 0 0 1px #8e939b,0 0 0 1px #8e939b}
.w .lf.a{border-radius:6px 0 0 6px} .w .lf.b{border-radius:0 6px 6px 0}
.f .lf.a{border-radius:13px 0 0 0} .f .lf.b{border-radius:0 13px 0 0}
.f .lf::after{content:'';position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(#f6edd6,#e2d3b0);border-top:2px solid #fffaf0}
.lf.a b{right:1px} .lf.b b{left:1px}
.w .lf b,.f .lf b{top:calc(50% - 2.5px);width:4px;height:5px;border-radius:2px;background:radial-gradient(circle at 35% 30%,#fff,#8e939b)}
.sl{background:linear-gradient(#fbfcfd,#9ea3ab);border-radius:3px;height:4px!important}`
};

class SensoriPortaCard extends HTMLElement {
  static getStubConfig(){ return {auto:true}; }
  setConfig(c){
    if(!c||typeof c!=='object') throw new Error('Invalid configuration');
    let es=c.entities;
    if(es!=null&&!Array.isArray(es)) throw new Error('entities must be a list: entity ids or {entity, name, type}');
    es=(es||[]).map((x,i)=>{ const o=typeof x==='string'?{entity:x}:x&&typeof x==='object'?Object.assign({},x):null;
      if(!o||typeof o.entity!=='string'||!o.entity.includes('.')) throw new Error(`entities[${i}]: entity is required (e.g. binary_sensor.porta_ingresso)`); return o; });
    const au=c.auto==null?!es.length:c.auto; let A=null;
    if(au){ const o=typeof au==='object'?au:{},ar=v=>v==null?[]:Array.isArray(v)?v:[v],dc=ar(o.device_classes).map(String);
      A={dc:dc.length?dc:['door','window','garage_door','opening'],ex:ar(o.exclude).map(spGlob),inc:ar(o.include).map(spGlob)}; }
    const bl=parseFloat(c.battery_low),ip=c.include_prefix;
    this.c=Object.assign({style:'futuristic',lang:'it',sort:'state'},c,{entities:es,_a:A,battery_low:isFinite(bl)?bl:20,
      include_prefix:ip===false||ip===''||ip===null?'':typeof ip==='string'?ip:'input_boolean.allarme_'});
    if(!this.shadowRoot){ this.attachShadow({mode:'open'});
      this.shadowRoot.addEventListener('click',e=>this._click(e));
      this.shadowRoot.addEventListener('keydown',e=>{ if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-e]')){ e.preventDefault(); this._click(e); } });
    }
    this._k=null; this._pv={}; this._na=null;
    if(this._h) this._render();
  }
  getCardSize(){ const n=this._n!=null?this._n:(this.c&&this.c.entities.length)||6; return 3+Math.ceil(n*1.3); }
  getGridOptions(){ return {columns:12,rows:'auto'}; }
  connectedCallback(){ this._go(); }
  disconnectedCallback(){ clearInterval(this._iv); this._iv=null; }
  _go(){ if(!this._iv&&this.isConnected&&this._h) this._iv=setInterval(()=>this._ago(),10000); }
  set hass(h){ this._h=h; if(!this.c) return; this._render(); this._go(); }

  /* ---- readings ---- */
  _list(){
    const c=this.c,S=this._h.states,seen=new Set(),L=[];
    c.entities.forEach(o=>{ if(!seen.has(o.entity)){ seen.add(o.entity); L.push(o); } });
    if(c._a){ const A=c._a,E=this._h.entities||{},ad=[];
      for(const id in S){ if(seen.has(id)||!id.startsWith('binary_sensor.')) continue;
        const st=S[id],dc=st&&st.attributes&&st.attributes.device_class; if(!A.dc.includes(dc)) continue;
        if(A.ex.some(r=>r.test(id))||(A.inc.length&&!A.inc.some(r=>r.test(id)))) continue;
        const re=E[id]; if(re&&(re.hidden||re.hidden_by)) continue; seen.add(id); ad.push({entity:id,_n:spName(st,id)}); }
      ad.sort((a,b)=>a._n.localeCompare(b._n,'it')); L.push(...ad); }
    return L;
  }
  _devBat(){ const h=this._h,E=h.entities; if(!E) return null; if(this._bm&&this._bmE===E) return this._bm;
    const m={}; for(const id in E){ const r=E[id]; if(!r||!r.device_id) continue; const d=id.split('.')[0];
      if((d==='sensor'||d==='binary_sensor')&&(/batter/i.test(id)||((h.states[id]||{}).attributes||{}).device_class==='battery')) (m[r.device_id]=m[r.device_id]||[]).push(id); }
    Object.values(m).forEach(l=>l.sort((a,b)=>(a.startsWith('sensor.')?0:1)-(b.startsWith('sensor.')?0:1)));
    this._bm=m; this._bmE=E; return m; }
  _bat(o){
    if(o.battery===false) return null; const h=this._h,S=h.states; let id=o.battery;
    if(!id){ const r=h.entities&&h.entities[o.entity];
      if(r&&r.device_id){ const l=((this._devBat()||{})[r.device_id])||[]; id=l.find(x=>S[x]&&(S[x].attributes||{}).unit_of_measurement==='%')||l[0]; }
      if(!id){ const ob=o.entity.split('.')[1]||'',b=ob.replace(SPC_SUF,''); id=[`sensor.${ob}_battery`,`sensor.${b}_battery`,`sensor.${b}_batteria`].find(x=>S[x]); } }
    if(!id) return null; const st=S[id]; if(!st) return {v:null};
    const v=String(st.state).toLowerCase(),n=parseFloat(v);
    if(isFinite(n)) return {v:Math.round(n),lo:n<this.c.battery_low};
    if(id.startsWith('binary_sensor.')) return v==='on'?{v:null,lo:true}:v==='off'?{v:null,ok:true}:{v:null};
    return {v:null,lo:['low','critical','empty'].includes(v)};
  }
  _inc(o){ if(o.alarm_switch===false) return null; const S=this._h.states; let id=o.alarm_switch;
    if(!id){ const p=this.c.include_prefix; if(!p) return null; const ob=o.entity.split('.')[1]||''; id=[p+ob,p+ob.replace(SPC_SUF,'')].find(x=>S[x]); if(!id) return null; }
    const st=S[id]; return !st?null:st.state==='on'?1:st.state==='off'?0:null; }
  _alarm(){ const id=this.c.alarm; if(!id||typeof id!=='string') return null; const st=this._h.states[id]; if(!st) return {u:1,id};
    const v=String(st.state); if(v==='unavailable'||v==='unknown') return {u:1,id};
    return {a:v==='on'||v.startsWith('armed')||v==='triggered'||v==='pending'||v==='arming',tr:v==='triggered',id}; }
  _rows(){
    const S=this._h.states,al=this._alarm(),armed=!!(al&&al.a);
    const R=this._list().map((o,i)=>{ const st=S[o.entity],v=st?String(st.state).toLowerCase():'',k=v==='on'||v==='open'?'o':v==='off'||v==='closed'?'c':'u';
      const n=o.name!=null&&o.name!==''?String(o.name):o._n||spName(st,o.entity),dc=st&&st.attributes?st.attributes.device_class:'';
      const ty={d:'d',w:'w',f:'f',door:'d',porta:'d',window:'w',finestra:'w',french:'f',portafinestra:'f'}[String(o.type||'').toLowerCase()]||spKind(n,o.entity,dc);
      const t=st?Date.parse(st.last_changed):NaN,inc=this._inc(o);
      return {e:o.entity,n,ty,k,t:isFinite(t)?t:null,b:this._bat(o),inc,al:k==='o'&&armed&&inc!==0,i}; });
    const s=this.c.sort,rk={a:0,o:1,u:2,c:3};
    if(s==='name') R.sort((a,b)=>a.n.localeCompare(b.n,'it')); else if(s!=='config'&&s!=='none') R.sort((a,b)=>(rk[a.al?'a':a.k]-rk[b.al?'a':b.k])||a.i-b.i);
    return {R,al};
  }

  /* ---- actions ---- */
  _click(e){ const el=e.target.closest&&e.target.closest('[data-e]'); if(!el||!el.dataset.e||!this._h) return;
    const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:el.dataset.e}; this.dispatchEvent(ev); }

  /* ---- view ---- */
  _render(){
    const h=this._h,c=this.c; if(!h||!c) return;
    const T=SPC_T[c.lang]||SPC_T.it,{R,al}=this._rows(); this._n=R.length;
    const O=R.filter(r=>r.k==='o'),A=R.filter(r=>r.al),U=R.filter(r=>r.k==='u');
    const lv=!R.length?'none':A.length?'al':O.length?'op':U.length===R.length?'off':'ok';
    const title=c.title!=null&&c.title!==''?String(c.title):c.name!=null&&c.name!==''?String(c.name):T.title;
    const k=JSON.stringify([c.style,c.lang,c.columns,title,lv,al&&[al.a,al.u,al.tr],R.map(r=>[r.e,r.n,r.ty,r.k,r.t,r.inc,r.al,r.b&&[r.b.v,r.b.lo,r.b.ok]])]);
    if(k!==this._k){ const an={},first=this._k==null;
      R.forEach(r=>{ const p=this._pv[r.e]; if(!first&&p==='c'&&r.k==='o') an[r.e]='sw'; else if(!first&&p==='o'&&r.k==='c') an[r.e]='cl'; });
      this._pv={}; R.forEach(r=>{ this._pv[r.e]=r.k; }); this._k=k; this._paint(R,O,U,A,al,lv,title,T,an); }
    this._ago();
  }
  _ago(){ const sr=this.shadowRoot; if(!sr||!this.c) return; const T=SPC_T[this.c.lang]||SPC_T.it,now=Date.now();
    sr.querySelectorAll('[data-t]').forEach(x=>{ const v=spAgo(now-Number(x.dataset.t),T); if(x.lastChild&&x.lastChild.nodeType===3){ if(x.lastChild.data!==v) x.lastChild.data=v; } else x.append(v); }); }
  _paint(R,O,U,A,al,lv,title,T,an){
    const c=this.c,st=SPC_S[c.style]?c.style:'futuristic',S=SPC_S[st];
    const col={ok:S.ok,op:S.op,al:S.al,off:S.off,none:S.off}[lv],fil={ok:S.okf,op:S.opf,al:S.alf,off:S.offf,none:S.offf}[lv];
    const armed=!!(al&&al.a),inc=R.filter(r=>r.inc===1).length,lb=R.filter(r=>r.b&&r.b.lo);
    let hl,hn='';
    if(lv==='none'){ hl=T.none; hn=T.noneS; }
    else if(lv==='off'){ hl=T.allU; hn=T.chk; }
    else if(O.length){ hl=`${O.length} ${O.length>1?T.oN:T.o1}`; hn=O.map(r=>spEsc(r.n)).join(', '); }
    else hl=T.all;
    const sb=[];
    if(R.length) sb.push(`${R.length} ${R.length>1?T.sN:T.s1}`);
    if(O.length&&R.length-O.length-U.length>0) sb.push(`${R.length-O.length-U.length} ${T.cN}`);
    if(U.length&&lv!=='off') sb.push(`<em>${U.length} ${U.length>1?T.uN:T.u1}</em>`);
    if(lb.length) sb.push(`<em>${lb.length} ${lb.length>1?T.lbN:T.lb1}</em>`);
    if(!al&&inc) sb.push(`${inc} ${T.inc}`);
    const na=spNeedle(lv,O.length),a0=this._na==null?-120:this._na; this._na=na;
    const em=SPC_EM[st](lv==='none'?'off':lv,col,{o:O.length,t:R.length},T,a0,na);
    const emE=al?al.id:(O[0]||R[0]||{}).e||'';
    let strip=`<div class="bn"></div>`;
    if(al){ const ac=al.u?S.off:A.length||al.tr?S.al:armed?S.arm:S.dim;
      const lab=al.u?T.alU:al.tr?T.trg:armed?T.arm:T.dis;
      strip=`<div class="as${armed?' on':''}" style="--ac:${ac}" data-e="${spEsc(al.id)}" role="button" tabindex="0"><span class="ai">${SPC_AI[st](armed,ac)}</span><b>${lab}${A.length?` · ${A.length} ${A.length>1?T.oN:T.o1}`:''}</b>${inc?`<span class="ac">${this._sh(st,S,armed,armed?ac:S.dim,'')}${inc} ${T.inc}</span>`:''}</div>`; }
    const cols=parseInt(c.columns,10),fx=cols>=1&&cols<=4;
    const rows=R.map(r=>{ const kc=r.al?S.al:r.k==='o'?S.op:r.k==='c'?S.ok:S.off,kf=r.al?S.alf:r.k==='o'?S.opf:r.k==='c'?S.okf:S.offf;
      const ch=r.k==='o'?T.O:r.k==='c'?T.C:T.U;
      const ic=`<div class="ic ${r.ty} ${r.k}${an[r.e]?' '+an[r.e]:''}" aria-hidden="true"><i class="gp"></i><i class="fr"></i><i class="sl"></i><i class="lf a"><b></b></i>${r.ty!=='d'?'<i class="lf b"><b></b></i>':''}${r.al?'<i class="bd">!</i>':r.k==='u'?`<i class="bd u">${SPC_OFF}</i>`:''}</div>`;
      const ag=r.t!=null?`<span class="ag" title="${T.ago}" data-t="${r.t}">${SPC_CLK}</span>`:'';
      return `<div class="r ${r.k}${r.al?' al':''}" style="--k:${kc};--kf:${kf}" data-e="${spEsc(r.e)}" role="button" tabindex="0" aria-label="${spEsc(r.n)}: ${ch}">${ic}<div class="rt"><div class="rn">${spEsc(r.n)}</div><div class="rm"><span class="ch">${ch}</span>${ag}${r.b?this._batH(r.b,T):''}</div></div>${r.inc===1?`<span class="sd" title="${T.incT}">${this._sh(st,S,armed,r.al?S.al:armed?S.arm:'',r.al?'al':'')}</span>`:''}</div>`; }).join('');
    const body=R.length?`<div class="wr"><div class="gr${fx?'':' au'}"${fx?` style="--c:${cols}"`:''}>${rows}</div></div>`:'';
    const _cm=[...this.shadowRoot.children].filter(x=>x.localName==='card-mod');
    this.shadowRoot.innerHTML=`<style>${this._css(S,col,fil)}${SPC_CSS[st]}</style><ha-card class="${st} ${lv}" lang="${c.lang==='en'?'en':'it'}"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${SPC_DEFS[st]}</defs></svg>
<div class="hd"><div class="em"${emE?` data-e="${spEsc(emE)}" role="button" tabindex="0"`:''} aria-label="${spEsc(hl)}">${em}</div><div class="hi"><div class="nm">${spEsc(title)}</div><div class="hl">${hl}</div>${hn?`<div class="hn">${hn}</div>`:''}${sb.length?`<div class="sb">${sb.map(x=>`<span>${x}</span>`).join('')}</div>`:''}</div></div>
${strip}${body}${st==='industrial'&&(lv==='op'||lv==='al')?'<span class="hz"></span>':''}</ha-card>`;
    _cm.forEach(x=>this.shadowRoot.appendChild(x));
  }
  /* shield mark: filled when the alarm is armed, outline otherwise */
  _sh(st,S,armed,fc,cl){
    const base={futuristic:'#00E5FF',industrial:'#E0A800',sport:'#e6e6e6',retro:'#2a9d8f'}[st],c=fc||base,f=armed||cl==='al';
    const ck=f?`<path d="M8.4 12.1l2.5 2.5 4.8-5.2" fill="none" stroke="${st==='retro'||st==='futuristic'?'#fff':'#111'}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`:'';
    return `<svg viewBox="0 0 24 24" style="--sc:${c}" aria-hidden="true"><path d="${SPC_SH}" fill="${f?c:'none'}" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>${ck}</svg>`;
  }
  _batH(b,T){
    const w=b.v!=null?Math.max(1.2,13.4*Math.min(1,b.v/100)):b.lo?2:b.ok?13.4:0,tx=b.v!=null?b.v+'%':b.lo?'!':b.ok?'OK':'—';
    return `<span class="ba${b.lo?' lo':''}${b.v==null&&!b.lo&&!b.ok?' na':''}" title="${T.bat} ${tx}"><svg viewBox="0 0 21 10" aria-hidden="true"><rect x=".75" y=".75" width="17" height="8.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="18.6" y="3" width="2" height="4" rx=".8" fill="currentColor"/>${w?`<rect x="2.5" y="2.5" width="${w.toFixed(1)}" height="5" rx=".8" fill="currentColor"/>`:''}</svg>${tx}</span>`;
  }
  _css(S,lc,lf){ return `:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;box-sizing:border-box;padding:16px;color:${S.tx};font-family:${S.f};background:${S.bg};border:${S.bd};border-radius:${S.r};box-shadow:${S.sh};container-type:inline-size;
 --tx:${S.tx};--dim:${S.dim};--op:${S.op};--al:${S.al};--n:${S.n};--f:${S.f};--lv:${lc};--lvf:${lf};--sh:${S.sh}}
ha-card::before{content:'';position:absolute;inset:0;background:${S.deco};pointer-events:none}
ha-card.ok{animation:spGo 4.5s ease-in-out infinite}
ha-card.al{animation:spGa 1.2s ease-in-out infinite}
@keyframes spGo{50%{box-shadow:var(--sh),0 0 22px ${spM}var(--lvf) 35%,#0000)}}
@keyframes spGa{50%{box-shadow:var(--sh),0 0 34px ${spM}var(--lvf) 75%,#0000),inset 0 0 26px ${spM}var(--lvf) 22%,#0000)}}
.hd,.bn,.as,.wr{position:relative;z-index:1}
.hd{display:flex;align-items:center;gap:14px}
.em,.as,.r{cursor:pointer;outline:none;-webkit-tap-highlight-color:#0000}
.em{flex:none;width:84px;height:84px}
.em svg{width:100%;height:100%;display:block;overflow:visible}
.hi{flex:1;min-width:0}
.nm{font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hl{margin-top:5px;font-size:21px;line-height:1.1;font-weight:700;color:var(--lv);overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}
.hn{margin-top:4px;font-size:13.5px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sb{margin-top:6px;font-size:12px;color:var(--dim);display:flex;flex-wrap:wrap;row-gap:2px;line-height:1.3}
.sb span:not(:last-child)::after{content:'·';margin:0 6px;opacity:.7;color:var(--dim)}
.sb em{font-style:normal;color:var(--op)}
.bn{margin:14px 0 12px}
.as{display:flex;align-items:center;gap:10px;margin:14px 0 12px;padding:7px 12px;min-height:38px;box-sizing:border-box}
.as .ai{flex:none;width:22px;height:22px}
.as svg{display:block;width:100%;height:100%}
.as b{flex:1;min-width:0;font-size:13px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ac)}
.al .as .ai{animation:spBl 1s ease-in-out infinite}
.as .ac{flex:none;display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--dim);white-space:nowrap}
.as .ac svg{width:13px;height:15px}
.wr{container:sp/inline-size}
.gr{display:grid;gap:8px;grid-template-columns:repeat(var(--c,1),minmax(0,1fr))}
@container sp (min-width:540px){.gr.au{--c:2}}
@container sp (min-width:960px){.gr.au{--c:3}}
.r{position:relative;display:flex;align-items:center;gap:11px;min-width:0;min-height:66px;padding:6px 10px 6px 9px;box-sizing:border-box}
.r:focus-visible,.em:focus-visible,.as:focus-visible{outline:2px solid var(--lv);outline-offset:2px}
.r.al{animation:spRa 1.1s ease-in-out infinite}
@keyframes spRa{50%{box-shadow:0 0 18px ${spM}var(--al) 70%,#0000),inset 0 0 16px ${spM}var(--al) 28%,#0000)}}
.rt{flex:1;min-width:0}
.rn{font-weight:700;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}
.rm{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin-top:5px}
.ch{white-space:nowrap;flex:none}
.ag,.ba{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-weight:700;font-family:var(--n);color:var(--dim)}
.ag svg{width:11px;height:11px;flex:none}
.ba svg{width:18px;height:9px;flex:none}
.ba.lo{color:var(--al);animation:spBl 1.4s ease-in-out infinite}
.ba.na{opacity:.6}
.sd{flex:none;width:17px;height:20px}
.sd svg{display:block;width:100%;height:100%}
.ic{position:relative;flex:none;width:46px;height:54px;perspective:130px}
.ic>i{position:absolute;display:block;box-sizing:border-box;font-style:normal}
.ic .lf{transform-origin:0 50%}
.ic .lf.b{transform-origin:100% 50%}
.ic .lf b{position:absolute;display:block}
.d .fr{left:7px;top:2px;width:32px;height:49px}
.d .gp,.d .lf{left:10px;top:5px;width:26px;height:46px}
.f .fr{left:5px;top:2px;width:36px;height:49px}
.f .gp{left:8px;top:5px;width:30px;height:46px}
.f .lf{top:5px;width:15px;height:46px}
.f .lf.a{left:8px}.f .lf.b{left:23px}
.d .sl,.f .sl{left:2px;top:51px;width:42px;height:3px}
.w .fr{left:4px;top:7px;width:38px;height:36px}
.w .gp{left:7px;top:10px;width:32px;height:30px}
.w .lf{top:10px;width:16px;height:30px}
.w .lf.a{left:7px}.w .lf.b{left:23px}
.w .sl{left:1px;top:43px;width:44px;height:4px}
.ic.o .lf.a{transform:rotateY(-62deg);animation:spSa 5s ease-in-out infinite}
.ic.o .lf.b{transform:rotateY(62deg);animation:spSb 5s ease-in-out infinite}
.ic.o.sw .lf.a{animation:spOp 1.1s cubic-bezier(.3,1.35,.5,1) both,spSa 5s ease-in-out 1.1s infinite}
.ic.o.sw .lf.b{animation:spOp 1.1s cubic-bezier(.3,1.35,.5,1) both,spSb 5s ease-in-out 1.1s infinite}
.ic.c.cl .lf.a{animation:spCa .8s cubic-bezier(.55,0,.4,1.25) both}
.ic.c.cl .lf.b{animation:spCb .8s cubic-bezier(.55,0,.4,1.25) both}
.ic.o .gp{animation:spLt 2.8s ease-in-out infinite}
.ic.u{filter:grayscale(1);opacity:.5}
.ic .bd{right:-4px;top:-3px;width:17px;height:17px;border-radius:50%;background:var(--al);color:#fff;font:900 12px/17px Arial,sans-serif;text-align:center;z-index:3;box-shadow:0 0 8px var(--al);animation:spBd .9s ease-in-out infinite}
.ic .bd.u{background:#6d6d6d;box-shadow:0 1px 3px #0008;animation:none;display:flex;align-items:center;justify-content:center}
.em .rot{transform-origin:45px 45px;animation:spRot 14s linear infinite}
.em .rot2{transform-origin:45px 45px;animation:spRot 9s linear infinite reverse}
.al .em .rot{animation-duration:2.6s}
.em .pr{transform-origin:45px 45px;animation:spPr 3.2s ease-out infinite}
.al .em .pr{animation-duration:1.1s}
.off .em .pr,.off .em .rot,.off .em .rot2,.none .em .pr,.none .em .rot{animation:none}
.lp.fl{animation:spLf .9s ease-in-out infinite}
@keyframes spLf{50%{opacity:.5}}
.ok .lp{animation:spBl 3.6s ease-in-out infinite}
.ld{animation:spBl 2.4s ease-in-out infinite}
.al .ld{animation:spFl .5s steps(2) infinite}
.nd{transform-origin:45px 45px;transform:rotate(var(--a1))}
.nd.sw{animation:spSwg 1.5s cubic-bezier(.3,1.5,.5,1) both}
.wb{transform-origin:45px 45px;animation:spWb .7s ease-in-out infinite}
.hz{position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);background-size:28px 7px;animation:spHz 1s linear infinite;z-index:2}
@keyframes spOp{from{transform:rotateY(0)}}
@keyframes spCa{from{transform:rotateY(-62deg)}}
@keyframes spCb{from{transform:rotateY(62deg)}}
@keyframes spSa{50%{transform:rotateY(-53deg)}}
@keyframes spSb{50%{transform:rotateY(53deg)}}
@keyframes spLt{50%{filter:brightness(1.25)}}
@keyframes spBd{50%{transform:scale(1.18);box-shadow:0 0 16px var(--al),0 0 0 4px ${spM}var(--al) 30%,#0000)}}
@keyframes spBl{50%{opacity:.45}}
@keyframes spFl{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes spRot{to{transform:rotate(360deg)}}
@keyframes spPr{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.5);opacity:0}}
@keyframes spSwg{from{transform:rotate(var(--a0))}to{transform:rotate(var(--a1))}}
@keyframes spWb{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes spScan{to{top:110%}}
@keyframes spHz{to{background-position:28px 0}}
@keyframes spGt{55%,100%{left:100%}}
@container (max-width:420px){.em{width:68px;height:68px}.hd{gap:12px}.hl{font-size:19px}}
@media (prefers-reduced-motion:reduce){ha-card,ha-card *,ha-card::after,ha-card *::after{animation:none!important;transition:none!important}}
`; }
}

if(!customElements.get('door-window-sensors-card')) customElements.define('door-window-sensors-card',SensoriPortaCard);
/* Old element name: alias, only if no other file has defined it. A subclass is needed: one class cannot have two names. */
if(!customElements.get('sensori-porta-card')) customElements.define('sensori-porta-card',class SensoriPortaCardAlias extends SensoriPortaCard{});
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='door-window-sensors-card')) window.customCards.push({type:'door-window-sensors-card',name:'Door & Window Sensors Card',description:'Door and window sensors: animated doors and windows that swing open, time since last change, battery, alarm shields, auto-discovery. Styles: futuristic, industrial, sport, retro.',preview:true,documentationURL:'https://github.com/airox2001/door-window-sensors-card'});
console.info(`%c DOOR-WINDOW-SENSORS-CARD %c v${SPC_VERSION} `,'color:#020814;background:#FFC24D;font-weight:700','color:#FFC24D;background:#020814');
