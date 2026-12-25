// 조사: 받침에 따라 은/는, 이/가 등을 고릅니다.
const bat=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c<11172?c%28:0};
const J=(w,p)=>{const b=bat(w);return w+({은:b?'은':'는',이:b?'이':'가',을:b?'을':'를',과:b?'과':'와',로:b&&b!==8?'으로':'로',도:'도',에게:'에게',아:b?'아':'야'})[p]};
// 부르는 말: 하늘이 → 하늘아
const call=n=>n.length>2&&n.endsWith('이')&&bat(n[n.length-2])?n.slice(0,-1)+'아':J(n,'아');
const fill=(t,n)=>t.replace(/\{(은|이|을|과|도|에게|야|n)\}/g,(_,p)=>p==='n'?n:p==='야'?call(n):J(n,p));
const sents=t=>t.match(/[^.!?]+[.!?]+["”]?\s*/g).reduce((a,x)=>{const o=a.at(-1);if(o&&((o.match(/"/g)||[]).length%2||/^(하고|라고)/.test(x)))a[a.length-1]=o+x;else a.push(x);return a},[]).map(x=>x.trim());
// 정해진 이야기에서 고른 행동에 답하는 첫 문장
const REACT={make:'{은} 소매를 걷어붙이고 뚝딱뚝딱 도왔어요.',search:'{은} 눈을 동그랗게 뜨고 요리조리 살펴보았어요.',sing:'{은} 랄랄라 노래하며 힘을 주었어요.',run:'{은} 다다다다 힘차게 달려갔어요.',dance:'{은} 덩실덩실 신나게 함께했어요.',draw:'{은} 붓을 들고 쓱쓱 그려 보았어요.',swim:'{은} 첨벙첨벙 헤엄쳐 갔어요.',fly:'{은} 두 팔을 활짝 펴고 두둥실 떠올랐어요.',stand:'{은} 귀를 쫑긋 세우고 들었어요.'};
const WAYS={make:'내가 도와줄래',search:'가까이서 살펴볼래',sing:'힘내라고 응원할래',run:'얼른 달려갈래',dance:'신나게 같이 할래',draw:'그림으로 그려 볼래'};
const ASK='이제 어떻게 할까?',SAMPLE='안녕? 나는 이야기를 읽어 주는 목소리야. 오늘은 어떤 이야기를 만나 볼까?';
// 인물마다 어울리는 말투: 녹음 목소리(v)와 기기 목소리의 높낮이(p)
const TONE={me:['F2',1.2],sejong:['M3',.86],yisunsin:['M1',.8],jang:['M2',.9],davinci:['M4',.82],heungbu:['M2',.92],mozart:['M5',1.12],hong:['M5',1.05],pinocchio:['F2',1.2],nutcracker:['M4',.95],saimdang:['F5',.98],yugwansun:['F4',1.05],curie:['F5',.96],earhart:['F4',1],redhood:['F2',1.2],cinderella:['F3',1.08],alice:['F2',1.18],mermaid:['F4',1.12],simcheong:['F3',1.08]};
Object.assign(TONE,MORE_TONE);
// 미리 녹음하는 글: [글, 인물(대사일 때)]
function fixedLines(n){
 const out=new Map(),add=(t,f='')=>t&&!out.has(t)&&out.set(t,f);
 [ASK,SAMPLE,'내 책장','소리를 켰어요','내 모습을 꾸며 봐','이제 끝낼래'].forEach(t=>add(t));
 Object.values(REACT).forEach(t=>add(fill(t,n)));Object.values(WAYS).forEach(t=>add(t));
 Object.values(REACT_STAR).forEach(t=>add(fill(t,n)));Object.values(WAYS_STAR).forEach(t=>add(t));add(LULU);
 PLAYS.forEach(p=>{add(playLine(p.id));add(p.d);add(p.say||'')});Object.values(MOVES).forEach(t=>add(t));add(NEXT);
 for(const f of FIGS){const F=PEOPLE[f];add(`오늘은 ${J(F.name,'을')} 만나요!`);add(`${J(F.name,'을')} 만나요!`);add(F.intro);add(F.real);F.ch.forEach(c=>add(c[0]));
  F.open.forEach(t=>{t=fill(t,n);add(t,t.startsWith('"')?f:'')});PLOTS[f].forEach((_,i)=>sents(fill(beat(f,i).t,n)).forEach(t=>add(t)));
  add(starLabel(f));add(friendLabel(f));openOf(f).forEach(t=>{t=fill(t,n);add(t,t.startsWith('"')?'me':'')});STAR[f].ch.forEach(c=>add(c[0]));STAR[f].b.forEach(t=>sents(fill(t,n)).forEach(t=>add(t)))}
 return[...out];
}
