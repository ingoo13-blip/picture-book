// 날마다 달라지는 이야기 놀이. 이야기 줄거리는 그대로 두고, 장과 장 사이에 하는 일이 바뀝니다.
const PLAYS=[
 {id:'pick',n:'골라 골라 놀이',d:'다음에 할 일을 그림에서 골라요.'},
 {id:'find',n:'요정 찾기 놀이',d:'그림 속에 숨은 요정을 찾아요.',say:'그림 속에 숨은 요정을 찾아 눌러 봐!'},
 {id:'word',n:'낱말 짝꿍 놀이',d:'글자를 읽고 맞는 그림을 찾아요.',say:'글자를 읽고 맞는 그림을 눌러 봐!'},
 {id:'next',n:'다음 장면 맞히기 놀이',d:'다음에 무슨 일이 생길지 맞혀요.',say:'다음에는 어떤 그림이 나올까?'},
 {id:'move',n:'따라쟁이 놀이',d:'주인공처럼 몸을 움직여요.'},
 {id:'blank',n:'빠진 글자 놀이',d:'쏙 빠진 글자를 찾아요.',say:'빠진 글자를 찾아 눌러 봐!'},
 {id:'order',n:'이야기 순서 놀이',d:'끝까지 읽고 그림을 차례대로 놓아요.',say:'먼저 나온 그림부터 차례대로 눌러 봐!'}];
const MOVES={dance:'빙글빙글 세 바퀴 돌아 봐!',run:'제자리에서 다다다 달려 봐!',fly:'두 팔을 활짝 펴고 날아 봐!',swim:'두 팔로 어푸어푸 헤엄쳐 봐!',sing:'큰 소리로 랄랄라 노래해 봐!',search:'두 손으로 망원경을 만들어 봐!',draw:'손가락으로 커다란 동그라미를 그려 봐!',make:'두 주먹을 콩콩콩 두드려 봐!',eat:'냠냠 맛있게 먹는 흉내를 내 봐!',cook:'커다란 솥을 휘휘 저어 봐!',sleep:'눈을 꼭 감고 셋까지 세어 봐!',hide:'몸을 아주 작게 웅크려 봐!',stand:'발끝으로 서서 다섯까지 세어 봐!'};
const NEXT='다음 이야기를 볼래';
const PLAY=id=>PLAYS.find(p=>p.id===id)||PLAYS[0];
const dayNo=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const todayPlay=d=>PLAYS[dayNo(d)%PLAYS.length].id;
const playLine=id=>`오늘은 ${PLAY(id).n}를 해요.`;
// 같은 책의 같은 장에서는 늘 같은 문제가 나오도록 글자로 씨앗을 만듭니다.
const seeded=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return()=>(h=Math.imul(h^h>>>15,2246822507)+0x9e3779b9>>>0)/4294967296};
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const FAIRIES=Object.keys(CHARS).filter(k=>CHARS[k].fairy),SPOTS=[[405,265],[800,255],[622,440],[625,250]];
// 한 장에서 할 놀이의 문제. 놀이가 없는 장이면 null
function quiz(st,i){
 const p=st.pages[i],last=i===st.pages.length-1,id=st.play;if(!st.fig||!last||p.done||!id||id==='pick')return null;
 const r=seeded(st.id+i);
 if(id==='order')return p.end?(st.pages.length<4?null:{id,say:PLAY(id).say,list:shuffle([0,Math.floor(i/2),i],r)}):null;
 if(p.end)return null;
 if(id==='find')return{id,say:PLAY(id).say,who:FAIRIES[Math.floor(r()*FAIRIES.length)],at:SPOTS[(i+Math.floor(r()*4))%SPOTS.length]};
 if(id==='move')return{id,say:MOVES[p.scene.act]||MOVES.stand,act:p.scene.act||'stand'};
 if(id==='next'){const b=beatOf(st,i);if(!b)return null;const used=new Set(PLOTS[st.fig].map(x=>x.split(',')[0]));used.add(p.scene.bg);const f=shuffle(Object.keys(BGS).filter(k=>!used.has(k)),r)[0],q=shuffle(Object.keys(PROPS).filter(k=>!PLOTS[st.fig].some(x=>x.split('|')[0].endsWith(','+k))),r)[0];
  return{id,say:PLAY(id).say,list:shuffle([{ok:1,bg:b.bg,act:b.act,mood:b.mood,prop:b.prop},{bg:f,act:'dance',mood:'funny',prop:q}],r)}}
 const long=id==='blank',ks=Object.keys(PROPS).filter(k=>!long||PROPS[k].length>1&&!PROPS[k].includes(' ')),k=ks.includes(p.scene.prop)?p.scene.prop:shuffle(ks,r)[0],w=PROPS[k];
 if(id==='word')return{id,say:PLAY(id).say,word:w,k,list:shuffle([k,...shuffle(ks.filter(x=>x!==k),r).slice(0,2)],r)};
 const at=Math.floor(r()*w.length),o=[...new Set(ks.flatMap(x=>[...PROPS[x]]))].filter(c=>!w.includes(c));
 return{id,say:PLAY('blank').say,k,word:w,at,list:shuffle([w[at],...shuffle(o,r).slice(0,2)],r)};
}
