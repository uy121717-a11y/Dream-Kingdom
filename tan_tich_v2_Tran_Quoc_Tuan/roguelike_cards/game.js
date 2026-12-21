(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const screen = $('#screen');
const SAVE_KEY = 'tanTichSaveV2';
const META_KEY = 'tanTichMetaV2';
const MAP_ROWS = 14; // 13 route layers + boss
const MAP_COLS = 7;

const cards = [
  {name:'Chém nhanh',cost:0,type:'attack',icon:'⚔️',desc:'Gây 6 sát thương.',up:'Gây 9 sát thương.'},
  {name:'Đòn nặng',cost:2,type:'attack',icon:'🪓',desc:'Gây 14 sát thương.',up:'Gây 18 sát thương.'},
  {name:'Đâm chính xác',cost:1,type:'attack',icon:'🗡️',desc:'Gây 9 sát thương.',up:'Gây 12 sát thương.'},
  {name:'Quét ngang',cost:1,type:'attack',icon:'🌪️',desc:'Gây 5 sát thương lên tất cả kẻ địch.',up:'Gây 8 sát thương lên tất cả kẻ địch.'},
  {name:'Liên kích',cost:1,type:'attack',icon:'⚔️',desc:'Gây 3 sát thương 3 lần.',up:'Gây 4 sát thương 3 lần.'},
  {name:'Phá giáp',cost:1,type:'attack',icon:'⛏️',desc:'Gây 7 sát thương và phá 4 giáp.',up:'Gây 10 sát thương và phá 6 giáp.'},
  {name:'Kết liễu',cost:2,type:'attack',icon:'☠️',desc:'Gây 10 sát thương; nếu mục tiêu dưới nửa máu, gây 18.',up:'Gây 13 sát thương; nếu mục tiêu dưới nửa máu, gây 22.'},
  {name:'Ném dao',cost:0,type:'attack',icon:'🔪',desc:'Gây 4 sát thương.',up:'Gây 6 sát thương.'},
  {name:'Đánh trả',cost:1,type:'attack',icon:'🛡️',desc:'Gây 6 sát thương. Nhận 4 giáp.',up:'Gây 9 sát thương. Nhận 6 giáp.'},
  {name:'Tập trung',cost:1,type:'skill',icon:'🧠',desc:'Rút 2 lá bài.',up:'Rút 3 lá bài.'},
  {name:'Thủ thế',cost:1,type:'skill',icon:'🛡️',desc:'Nhận 7 giáp.',up:'Nhận 10 giáp.'},
  {name:'Dựng khiên',cost:2,type:'skill',icon:'🏰',desc:'Nhận 13 giáp.',up:'Nhận 17 giáp.'},
  {name:'Né tránh',cost:0,type:'skill',icon:'💨',desc:'Nhận 3 giáp.',up:'Nhận 5 giáp.'},
  {name:'Hít thở',cost:1,type:'skill',icon:'🍃',desc:'Nhận 5 giáp và hồi 2 máu.',up:'Nhận 7 giáp và hồi 4 máu.'},
  {name:'Tìm sơ hở',cost:1,type:'skill',icon:'🎯',desc:'Khiến mục tiêu Dễ tổn thương trong 2 lượt.',up:'Khiến mục tiêu Dễ tổn thương trong 3 lượt.'},
  {name:'Làm suy yếu',cost:1,type:'skill',icon:'🌫️',desc:'Khiến mục tiêu Suy yếu trong 2 lượt.',up:'Khiến mục tiêu Suy yếu trong 3 lượt.'},
  {name:'Tăng tốc',cost:1,type:'skill',icon:'⚡',desc:'Rút 1 lá và nhận 1 năng lượng.',up:'Rút 2 lá và nhận 1 năng lượng.'},
  {name:'Chuẩn bị',cost:0,type:'skill',icon:'🃏',desc:'Rút 1 lá bài.',up:'Rút 2 lá bài.'},
  {name:'Phản đòn',cost:1,type:'skill',icon:'🔰',desc:'Nhận 5 giáp và phản lại 5 sát thương trong lượt này.',up:'Nhận 7 giáp và phản lại 7 sát thương.'},
  {name:'Bẫy gai',cost:1,type:'skill',icon:'🌵',desc:'Phản lại 4 sát thương khi bị đánh trong 2 lượt.',up:'Phản lại 6 sát thương trong 3 lượt.'},
  {name:'Đốt cháy',cost:1,type:'attack',icon:'🔥',desc:'Gây 5 sát thương và 3 Thiêu đốt.',up:'Gây 7 sát thương và 4 Thiêu đốt.'},
  {name:'Nọc độc',cost:1,type:'attack',icon:'☠️',desc:'Gây 3 sát thương và 4 Độc.',up:'Gây 5 sát thương và 5 Độc.'},
  {name:'Băng giá',cost:1,type:'attack',icon:'❄️',desc:'Gây 5 sát thương và khiến mục tiêu Suy yếu 1 lượt.',up:'Gây 7 sát thương và Suy yếu 2 lượt.'},
  {name:'Lời nguyền',cost:1,type:'skill',icon:'🕯️',desc:'Gây 2 sát thương và 2 Độc lên tất cả kẻ địch.',up:'Gây 4 sát thương và 3 Độc lên tất cả kẻ địch.'},
  {name:'Hỏa cầu',cost:2,type:'attack',icon:'🔥',desc:'Gây 12 sát thương và 2 Thiêu đốt.',up:'Gây 16 sát thương và 3 Thiêu đốt.'},
  {name:'Bóng ma',cost:1,type:'skill',icon:'👻',desc:'Nhận 8 giáp và rút 1 lá.',up:'Nhận 11 giáp và rút 1 lá.'},
  {name:'Hồi phục',cost:1,type:'skill',icon:'💚',desc:'Hồi 6 máu.',up:'Hồi 9 máu.'},
  {name:'Cuồng nộ',cost:1,type:'power',icon:'💢',desc:'Sức mạnh tăng 2 trong phần còn lại của trận.',up:'Sức mạnh tăng 3.'},
  {name:'Da sắt',cost:1,type:'power',icon:'🪨',desc:'Mỗi lượt bắt đầu, nhận thêm 3 giáp.',up:'Mỗi lượt bắt đầu, nhận thêm 5 giáp.'},
  {name:'Thiền định',cost:1,type:'power',icon:'☯️',desc:'Cuối mỗi lượt, hồi 1 máu.',up:'Cuối mỗi lượt, hồi 2 máu.'},
  {name:'Triệu hồi quạ',cost:2,type:'skill',icon:'🐦‍⬛',desc:'Triệu hồi quạ gây 4 sát thương cuối lượt trong 3 lượt.',up:'Quạ gây 5 sát thương trong 4 lượt.'},
  {name:'Linh thú hộ vệ',cost:2,type:'skill',icon:'🐺',desc:'Nhận 10 giáp và phản lại 2 sát thương trong 2 lượt.',up:'Nhận 14 giáp và phản lại 3 sát thương trong 3 lượt.'},
  {name:'Sét đánh',cost:1,type:'attack',icon:'⚡',desc:'Gây 7 sát thương; có 50% gây thêm 5.',up:'Gây 9 sát thương; có 50% gây thêm 5.'},
  {name:'Hút sinh lực',cost:2,type:'attack',icon:'🩸',desc:'Gây 8 sát thương và hồi 4 máu.',up:'Gây 12 sát thương và hồi 6 máu.'},
  {name:'Xuyên thấu',cost:1,type:'attack',icon:'🏹',desc:'Gây 8 sát thương, bỏ qua giáp.',up:'Gây 11 sát thương, bỏ qua giáp.'},
  {name:'Bùng nổ',cost:2,type:'attack',icon:'💥',desc:'Gây 10 sát thương lên tất cả và 2 Thiêu đốt.',up:'Gây 13 sát thương lên tất cả và 3 Thiêu đốt.'},
  {name:'Độc vân',cost:2,type:'skill',icon:'☣️',desc:'Gây 3 Độc lên tất cả kẻ địch.',up:'Gây 4 Độc lên tất cả kẻ địch.'},
  {name:'Thức tỉnh',cost:0,type:'skill',icon:'✨',desc:'Nhận 2 năng lượng và rút 1 lá.',up:'Nhận 2 năng lượng và rút 2 lá.'},
  {name:'Vết chém sâu',cost:1,type:'attack',icon:'🩸',desc:'Gây 6 sát thương và 2 Chảy máu.',up:'Gây 9 sát thương và 3 Chảy máu.'},
  {name:'Khiên phản lực',cost:1,type:'skill',icon:'🔰',desc:'Nhận 6 giáp và phản lại 4 sát thương trong lượt này.',up:'Nhận 9 giáp và phản lại 6 sát thương.'}
];

const enemies = [
  {name:'Chuột hang',icon:'🐀',hp:24,atk:6,role:'quick',desc:'Sinh vật đói khát trong bóng tối.'},
  {name:'Kẻ móc túi',icon:'🗡️',hp:28,atk:7,role:'trickster',desc:'Tên cướp chuyên đánh vào sơ hở.'},
  {name:'Chó hoang',icon:'🐕',hp:26,atk:6,role:'quick',desc:'Nanh sắc và chuyển động nhanh.'},
  {name:'Xác sống',icon:'🧟',hp:34,atk:7,role:'brute',desc:'Thứ đáng lẽ đã nằm yên dưới đất.'},
  {name:'Nhện độc',icon:'🕷️',hp:25,atk:5,role:'poison',desc:'Nọc độc chảy dọc chân.'},
  {name:'Lính đào ngũ',icon:'🪖',hp:38,atk:8,role:'guard',desc:'Vẫn còn biết cách cầm kiếm.'},
  {name:'Dơi máu',icon:'🦇',hp:23,atk:6,role:'quick',desc:'Lao xuống từ mái vòm.'},
  {name:'Tượng canh gác',icon:'🗿',hp:45,atk:9,role:'guard',desc:'Đá cổ biết chuyển động.'},
  {name:'Phù thủy tàn lụi',icon:'🧙',hp:32,atk:7,role:'caster',desc:'Thì thầm những lời nguyền.'},
  {name:'Kẻ hành hình',icon:'🪓',hp:48,atk:10,role:'brute',desc:'Không còn nhớ mình từng là ai.'},
  {name:'Bọ giáp',icon:'🪲',hp:42,atk:6,role:'guard',desc:'Lớp vỏ cứng như thép.'},
  {name:'Hồn ma lạc lối',icon:'👻',hp:30,atk:8,role:'caster',desc:'Không thể tìm thấy đường về.'},
  {name:'Thợ săn',icon:'🏹',hp:40,atk:9,role:'trickster',desc:'Đã chọn bạn làm con mồi.'},
  {name:'Quỷ tro',icon:'😈',hp:44,atk:9,role:'caster',desc:'Tàn lửa bám trên da thịt.'},
  {name:'Kỵ sĩ rỗng',icon:'🛡️',hp:52,atk:11,role:'brute',desc:'Bộ giáp không có người bên trong.'}
];
const bosses = [
  {name:'Đồ tể dưới hầm',icon:'🪓',hp:108,atk:12,role:'boss',desc:'Lưỡi rìu của hắn đã gỉ máu.'},
  {name:'Nữ tu tro tàn',icon:'🔥',hp:132,atk:13,role:'bossCaster',desc:'Tín đồ méo mó của ngọn lửa.'},
  {name:'Vua không ngai',icon:'👑',hp:162,atk:15,role:'boss',desc:'Chủ nhân cuối cùng của tàn tích.'}
];
const relics = [
  {id:'coin',name:'Đồng xu nứt',icon:'🪙',desc:'Nhận thêm 8 vàng khi bắt đầu mỗi trận.'},
  {id:'fang',name:'Răng sói',icon:'🐺',desc:'Đòn đánh đầu tiên mỗi trận gây thêm 3 sát thương.'},
  {id:'vial',name:'Bình máu cũ',icon:'🧪',desc:'Sau mỗi trận, hồi 3 máu.'},
  {id:'plate',name:'Mảnh giáp',icon:'🛡️',desc:'Bắt đầu mỗi trận với 4 giáp.'},
  {id:'feather',name:'Lông quạ',icon:'🪶',desc:'Lượt đầu tiên của trận có thêm 1 năng lượng.'},
  {id:'ash',name:'Nhẫn tro',icon:'💍',desc:'Kẻ địch bắt đầu trận với 2 Thiêu đốt.'},
  {id:'owl',name:'Mắt cú',icon:'🦉',desc:'Rút thêm 1 lá khi bắt đầu trận.'},
  {id:'amulet',name:'Bùa hộ mệnh',icon:'📿',desc:'Một lần mỗi trận, ngăn đòn đánh khiến bạn gục ngã.'},
  {id:'silver',name:'Dao găm bạc',icon:'🔪',desc:'Gây thêm 2 sát thương lên tinh anh và boss.'},
  {id:'seed',name:'Hạt giống xanh',icon:'🌱',desc:'Sau mỗi trận, hồi 2 máu.'},
  {id:'whetstone',name:'Đá mài',icon:'🪨',desc:'Lá tấn công đầu tiên mỗi trận không tốn năng lượng.'},
  {id:'mask',name:'Mặt nạ sứ',icon:'🎭',desc:'Nhận thêm 3 vàng sau mỗi trận.'},
  {id:'bell',name:'Chuông đồng',icon:'🔔',desc:'Đầu mỗi lượt, nhận 2 giáp.'},
  {id:'heart',name:'Tim quỷ',icon:'❤️‍🔥',desc:'Tăng 8 máu tối đa; mất 1 máu sau mỗi trận.'},
  {id:'jar',name:'Bình tro',icon:'🏺',desc:'Mỗi khi dùng kỹ năng, có 15% rút thêm 1 lá.'},
  {id:'claw',name:'Móng vuốt',icon:'🐾',desc:'Độc gây thêm 1 sát thương mỗi lần kích hoạt.'},
  {id:'badge',name:'Huy hiệu cũ',icon:'🎖️',desc:'Nhận 10 vàng khi mở cửa hàng lần đầu.'},
  {id:'charm',name:'Bùa lửa',icon:'🔥',desc:'Kẻ địch bắt đầu trận với thêm 2 Thiêu đốt.'},
  {id:'cloak',name:'Vải choàng',icon:'🧥',desc:'Giảm 1 sát thương từ mỗi đòn đánh nhận vào.'},
  {id:'hourglass',name:'Đồng hồ cát',icon:'⌛',desc:'Lượt đầu tiên mỗi trận có thêm 1 năng lượng.'}
];
const nodeInfo = {
  battle:{icon:'⚔️',name:'Quái thường'}, elite:{icon:'☠️',name:'Tinh anh'}, event:{icon:'?',name:'Sự kiện'},
  shop:{icon:'⚖️',name:'Cửa hàng'}, rest:{icon:'🔥',name:'Lửa trại'}, treasure:{icon:'◆',name:'Kho báu'}, boss:{icon:'👑',name:'Boss'}
};
const mapTypes=['battle','battle','battle','event','event','elite','shop','rest','treasure'];
let G = null;

const rand = (a) => a[Math.floor(Math.random()*a.length)];
const randInt = (min,max) => Math.floor(Math.random()*(max-min+1))+min;
const shuffle = (a) => { const out=[...a]; for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];} return out; };
const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
const escapeHTML = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const createCard = (id,upgraded=false) => ({id,upgraded});
const cardDef = (card) => cards[typeof card==='number'?card:card.id] || cards[0];
const cardUpgrade = (card) => Boolean(typeof card==='object' && card.upgraded);
const cardDescription = (card) => cardUpgrade(card) ? cardDef(card).up : cardDef(card).desc;
const isAlive = (enemy) => enemy.hp>0;
const aliveEnemies = () => G.battle.enemies.filter(isAlive);
const firstAlive = () => aliveEnemies()[0] || null;
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(G));}catch(e){console.warn('Không thể lưu tiến trình',e);}}
function load(){try{return JSON.parse(localStorage.getItem(SAVE_KEY)||'null');}catch(e){return null;}}
function getMeta(){try{return JSON.parse(localStorage.getItem(META_KEY)||'{"legacyGold":0}');}catch(e){return {legacyGold:0};}}
function setMeta(m){try{localStorage.setItem(META_KEY,JSON.stringify(m));}catch(e){}}
function updateHeader(){if(!G){$('#runInfo').textContent='Hành trình chưa bắt đầu';return;}$('#runInfo').textContent=`Chương ${G.act} · ${G.hp}/${G.maxHp} HP · ${G.gold} vàng`;}

function newRun(){
  const meta=getMeta();const legacyGold=Math.max(0,Number(meta.legacyGold)||0);meta.legacyGold=0;setMeta(meta);
  G={version:2,screen:'map',act:1,hp:72,maxHp:72,gold:55+legacyGold,deck:[...Array(5).fill(0),...Array(4).fill(10),2,14].map(id=>createCard(id)),relics:[],floor:0,wins:0,available:[],visited:[],map:[],currentNode:null,battle:null,pendingReward:null,currentRoom:null,legacyBonus:legacyGold};
  generateMap();
  G.available=G.map.filter(n=>n.row===0).map(n=>n.id);
  save();renderMap();
}
function generateMap(){
  const nodes={}; let columns=[1,3,5];
  for(let row=0;row<13;row++){
    if(row>0) columns=G._nextColumns || [3];
    columns=[...new Set(columns)].sort((a,b)=>a-b);
    for(const col of columns){
      let type;
      if(row===0) type='battle';
      else if(row===12) type='rest';
      else if(row===1||row===2) type=rand(['battle','battle','event','elite']);
      else type=rand(mapTypes);
      nodes[`${row}-${col}`]={id:`${row}-${col}`,row,col,type,next:[],visited:false};
    }
    if(row<12){
      const nextSet=new Set();
      for(const col of columns){
        const candidates=[col-1,col,col+1].filter(x=>x>=0&&x<MAP_COLS);
        const chosen=rand(candidates);
        nextSet.add(chosen);
        if(candidates.length>1&&Math.random()<0.5){
          const other=rand(candidates.filter(x=>x!==chosen)); nextSet.add(other);
        }
      }
      const nextCols=[...nextSet].sort((a,b)=>a-b);
      for(const col of columns){
        const candidate=nextCols.filter(n=>Math.abs(n-col)<=1);
        const linked=candidate.length?candidate: [nextCols.reduce((best,n)=>Math.abs(n-col)<Math.abs(best-col)?n:best,nextCols[0])];
        nodes[`${row}-${col}`].next=linked.map(n=>`${row+1}-${n}`);
      }
      // Every node in the next layer must have at least one incoming connection.
      for(const ncol of nextCols){
        const incoming=columns.filter(c=>Math.abs(c-ncol)<=1);
        if(incoming.length && !incoming.some(c=>nodes[`${row}-${c}`].next.includes(`${row+1}-${ncol}`))){
          const parent=incoming[0]; nodes[`${row}-${parent}`].next.push(`${row+1}-${ncol}`);
        }
      }
      G._nextColumns=nextCols;
    }
  }
  const boss={id:'13-3',row:13,col:3,type:'boss',next:[],visited:false};
  nodes[boss.id]=boss;
  const lastCols=G._nextColumns||[3];
  lastCols.forEach(c=>{if(nodes[`12-${c}`])nodes[`12-${c}`].next=['13-3'];});
  G.map=Object.values(nodes).sort((a,b)=>a.row-b.row||a.col-b.col);
  delete G._nextColumns;
}
function nodeById(id){return G.map.find(n=>n.id===id);}
function renderMap(){
  G.screen='map';save();updateHeader();
  const height=MAP_ROWS*62+44;
  const nodeMap=G.map.map(n=>{
    const x=(n.col+0.5)*(700/7), y=n.row*62+28;
    return {...n,x,y};
  });
  const pointById=Object.fromEntries(nodeMap.map(n=>[n.id,n]));
  const lines=[];
  nodeMap.forEach(n=>n.next.forEach(nextId=>{
    const t=pointById[nextId];if(!t)return;
    const active=G.visited.includes(n.id)||G.available.includes(n.id);
    lines.push(`<line class="${active?'active':''}" x1="${n.x}" y1="${n.y+3}" x2="${t.x}" y2="${t.y-3}"/>`);
  }));
  const mapNodes=nodeMap.map(n=>{
    const info=nodeInfo[n.type];const available=G.available.includes(n.id);const visited=G.visited.includes(n.id);
    const selected=G.currentNode===n.id;
    const state=available?'available':visited?'visited':'locked';
    return `<button class="map-node ${state} ${selected?'selected':''}" style="left:${(n.col+0.5)/7*100}%;top:${n.row*62+5}px" data-node="${n.id}" ${available?'':'disabled'} title="Tầng ${n.row+1}: ${info.name}" aria-label="${info.name}, tầng ${n.row+1}">${info.icon}<small>${n.row===13?'Trùm':`Tầng ${n.row+1}`}</small></button>`;
  }).join('');
  screen.innerHTML=`<div class="map-heading"><div><div class="eyebrow">CHƯƠNG ${G.act} · LỘ TRÌNH ${G.floor+1}/14</div><h2>Con đường xuyên tàn tích</h2><p>Chọn một nút sáng để tiếp tục. Các đường nối thể hiện những lối đi có thể mở ra sau lựa chọn hiện tại.</p></div><div class="map-stats"><span class="pill">♥ ${G.hp}/${G.maxHp}</span><span class="pill">◆ ${G.gold} vàng</span><span class="pill">♜ ${G.relics.length} di vật</span></div></div>
  <div class="map-layout"><section class="map-main"><div class="map-scroll"><div class="map-canvas" style="height:${height}px"><svg class="map-lines" viewBox="0 0 700 ${height}" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>${mapNodes}</div></div></section>
  <aside class="map-side"><div class="panel"><div class="eyebrow">TRẠNG THÁI</div><h3>Kẻ sống sót</h3><div class="side-stat"><div class="stat-box"><span>Máu</span><b>♥ ${G.hp}/${G.maxHp}</b></div><div class="stat-box"><span>Vàng</span><b>◆ ${G.gold}</b></div><div class="stat-box"><span>Bộ bài</span><b>▤ ${G.deck.length} lá</b></div><div class="stat-box"><span>Chiến thắng</span><b>⚔ ${G.wins}</b></div></div><div class="action-row"><button id="deckBtn">Xem bộ bài</button><button id="relicBtn">Di vật</button></div></div>
  <div class="panel"><div class="eyebrow">CHÚ GIẢI BẢN ĐỒ</div><div class="map-key">${Object.entries(nodeInfo).map(([k,v])=>`<span><i>${v.icon}</i>${v.name}</span>`).join('')}</div></div>
  <div class="panel"><div class="eyebrow">MẸO HÀNH TRÌNH</div><p class="muted" style="font-size:11px;line-height:1.6;margin-bottom:0">Lửa trại cho phép hồi máu hoặc nâng cấp bài. Tinh anh khó hơn nhưng có cơ hội nhận di vật. Hãy cân nhắc đường đi trước khi tiến vào boss.</p></div></aside></div>`;
  screen.querySelectorAll('[data-node]').forEach(b=>b.addEventListener('click',()=>enterNode(b.dataset.node)));
  $('#deckBtn').onclick=showDeck;$('#relicBtn').onclick=showRelics;
}
function enterNode(id){
  if(!G.available.includes(id))return;
  const node=nodeById(id);if(!node)return;
  G.currentNode=id;node.visited=true;if(!G.visited.includes(id))G.visited.push(id);G.floor=node.row+1;G.available=[];
  if(node.type==='battle'||node.type==='elite'||node.type==='boss')startBattle(node.type);
  else if(node.type==='event')openEvent();
  else if(node.type==='shop')openShop();
  else if(node.type==='rest')openRest();
  else if(node.type==='treasure')openTreasure();
  save();
}
function advanceMap(){
  const node=nodeById(G.currentNode);
  if(node&&node.row===13){
    if(G.act>=3){showVictory();return;}
    G.act++;G.hp=Math.min(G.maxHp,G.hp+18);G.gold+=25;G.currentNode=null;G.visited=[];G.floor=0;generateMap();G.available=G.map.filter(n=>n.row===0).map(n=>n.id);renderMap();notify(`Bạn đã vượt qua Chương ${G.act-1}. Hồi 18 máu và nhận 25 vàng.`);return;
  }
  G.available=node?node.next.slice():[];G.currentNode=null;G.battle=null;G.pendingReward=null;G.currentRoom=null;save();renderMap();
}

function cloneEnemy(base,mult=1){
  const hp=Math.round((base.hp+randInt(-2,3))*mult);
  return {name:base.name,icon:base.icon,desc:base.desc||'',role:base.role,hp,maxHp:hp,atk:Math.round(base.atk*mult),block:0,strength:0,weak:0,vulnerable:0,poison:0,burn:0,bleed:0,intent:null,patternStep:0};
}
function buildEncounter(kind){
  if(kind==='boss')return [cloneEnemy(bosses[Math.min(G.act-1,bosses.length-1)],1+(G.act-1)*.04)];
  if(kind==='elite'){
    const base=rand(enemies.filter(e=>['brute','guard','caster','trickster'].includes(e.role)));
    return [cloneEnemy(base,1.48+(G.act-1)*.1)];
  }
  const scale=1+(G.act-1)*.12;
  const first=rand(enemies);const group=[cloneEnemy(first,scale)];
  if(Math.random()<.42){
    let second=rand(enemies.filter(e=>e.name!==first.name));group.push(cloneEnemy(second,scale*.78));
  }
  return group;
}
function chooseIntent(e){
  const r=e.role;let kind;
  if(r==='quick')kind=rand(['attack','attack','multi','defend']);
  else if(r==='trickster')kind=rand(['attack','debuff','attack','buff']);
  else if(r==='poison')kind=rand(['attack','poison','debuff']);
  else if(r==='guard')kind=rand(['defend','attack','heavy','buff']);
  else if(r==='caster')kind=rand(['attack','debuff','poison','buff']);
  else if(r==='boss'||r==='bossCaster')kind=rand(['heavy','attack','buff','debuff','multi']);
  else kind=rand(['attack','heavy','attack','defend']);
  const base=e.atk+e.strength;
  if(kind==='attack')return {type:kind,damage:base,text:`Tấn công ${base} sát thương`,icon:'⚔️'};
  if(kind==='heavy')return {type:kind,damage:base+4+(G.act-1),text:`Đòn nặng ${base+4+(G.act-1)} sát thương`,icon:'💥'};
  if(kind==='multi')return {type:kind,damage:base,hits:2,text:`Tấn công ${base} × 2`,icon:'⚔️'};
  if(kind==='defend')return {type:kind,block:8+(G.act-1)*2,text:`Phòng thủ, nhận ${8+(G.act-1)*2} giáp`,icon:'🛡️'};
  if(kind==='debuff')return {type:kind,text:'Gây Suy yếu 2 lượt',icon:'🌫️'};
  if(kind==='poison')return {type:kind,damage:Math.max(2,base-2),poison:3,text:`Gây ${Math.max(2,base-2)} sát thương và 3 Độc`,icon:'☣️'};
  return {type:'buff',text:'Tăng sức mạnh',icon:'⬆️'};
}
function startBattle(kind){
  let group=buildEncounter(kind);
  const battle={kind,enemies:group,target:0,energy:3,block:0,hand:[],draw:shuffle(G.deck.map(c=>({...c}))),discard:[],exhaust:[],turn:1,weak:0,vulnerable:0,poison:0,burn:0,strength:0,thorns:0,thornsTurns:0,bird:0,birdTurns:0,iron:0,meditate:0,firstAttackBonus:0,firstAttackFree:false,amuletUsed:false,log:'Kẻ địch xuất hiện!'};
  G.battle=battle;G.screen='battle';
  if(G.relics.includes('coin'))G.gold+=8;
  if(G.relics.includes('plate'))battle.block+=4;
  if(G.relics.includes('feather')||G.relics.includes('hourglass'))battle.energy++;
  if(G.relics.includes('owl'))drawCards(1);
  if(G.relics.includes('fang'))battle.firstAttackBonus=3;
  if(G.relics.includes('whetstone'))battle.firstAttackFree=true;
  if(G.relics.includes('ash'))group.forEach(e=>e.burn+=2);
  if(G.relics.includes('charm'))group.forEach(e=>e.burn+=2);
  if(G.relics.includes('silver')&&(kind==='elite'||kind==='boss'))battle.strength+=2;
  group.forEach(e=>e.intent=chooseIntent(e));
  drawCards(5);save();renderBattle();
}
function drawCards(n){
  const b=G.battle;
  for(let i=0;i<n;i++){
    if(!b.draw.length){if(!b.discard.length)break;b.draw=shuffle(b.discard);b.discard=[];}
    const item=b.draw.pop();
    const safe=typeof item==='number'?createCard(item):createCard(item.id,item.upgraded);
    b.hand.push(safe);
  }
}
function setLog(message){G.battle.log=message;}
function statusTags(parts){return parts.filter(Boolean).join('');}
function enemyTags(e){
  return statusTags([
    e.block?`<span class="tag">🛡 ${e.block} giáp</span>`:'',e.poison?`<span class="tag">☠ Độc ${e.poison}</span>`:'',e.burn?`<span class="tag">🔥 Thiêu đốt ${e.burn}</span>`:'',e.weak?`<span class="tag">↓ Suy yếu ${e.weak}</span>`:'',e.vulnerable?`<span class="tag">✕ Dễ tổn thương ${e.vulnerable}</span>`:'',e.bleed?`<span class="tag">🩸 Chảy máu ${e.bleed}</span>`:''
  ]);
}
function playerTags(b){return statusTags([
  b.block?`<span class="tag">🛡 ${b.block} giáp</span>`:'',b.weak?`<span class="tag">↓ Suy yếu ${b.weak}</span>`:'',b.vulnerable?`<span class="tag">✕ Dễ tổn thương ${b.vulnerable}</span>`:'',b.poison?`<span class="tag">☠ Độc ${b.poison}</span>`:'',b.burn?`<span class="tag">🔥 Thiêu đốt ${b.burn}</span>`:'',b.strength?`<span class="tag">💪 Sức mạnh +${b.strength}</span>`:'',b.thornsTurns?`<span class="tag">🌵 Phản ${b.thorns} (${b.thornsTurns})</span>`:'',b.birdTurns?`<span class="tag">🐦 Quạ ${b.birdTurns}</span>`:''
]);}
function renderBattle(){
  if(!G||!G.battle)return;G.screen='battle';updateHeader();const b=G.battle;
  const enemyHTML=b.enemies.map((e,i)=>{
    const intent=e.intent||{text:'Đang chuẩn bị',icon:'…'};const hpPct=clamp(e.hp/e.maxHp*100,0,100);
    return `<button class="enemy-card ${b.target===i?'targeted':''} ${!isAlive(e)?'dead':''}" data-target="${i}" ${!isAlive(e)?'disabled':''} aria-label="Chọn mục tiêu ${escapeHTML(e.name)}">
      <div class="enemy-portrait">${e.icon}</div><div class="enemy-name">${escapeHTML(e.name)}</div>
      <div class="enemy-intent"><span class="intent-icon">${intent.icon}</span>${escapeHTML(intent.text)}</div>
      <div class="hp-line"><span>♥ ${Math.max(0,e.hp)}/${e.maxHp}</span><span>◆ ${e.block||0}</span></div><div class="hpbar"><div class="hpfill" style="width:${hpPct}%"></div></div>
      <div class="status">${enemyTags(e)}</div>
    </button>`;
  }).join('');
  const handHTML=b.hand.map((c,i)=>{
    const d=cardDef(c);const free=b.firstAttackFree&&d.type==='attack'&&b.hand.slice(0,i).every(x=>cardDef(x).type!=='attack');const cost=free?0:d.cost;
    return `<button class="card ${d.type}" data-card="${i}" ${cost>b.energy?'disabled':''} title="${escapeHTML(cardDescription(c))}">
      <span class="energy-gem">${cost}</span>${cardUpgrade(c)?'<span class="upgrade-mark">✦</span>':''}
      <div class="card-art">${d.icon}</div><div class="card-name">${escapeHTML(d.name)}</div><div class="card-desc">${escapeHTML(cardDescription(c))}</div><div class="card-foot">${d.type==='attack'?'Tấn công':d.type==='power'?'Nội tại':'Kỹ năng'}</div>
    </button>`;
  }).join('');
  const kindLabel=b.kind==='boss'?'TRẬN ĐẤU TRÙM':b.kind==='elite'?'KẺ ĐỊCH TINH ANH':'ĐỤNG ĐỘ';
  screen.innerHTML=`<div class="combat"><div class="combat-top"><div class="combat-title"><div class="eyebrow">${kindLabel} · CHƯƠNG ${G.act}</div><h2>${b.kind==='boss'?'Thử thách cuối đường':b.kind==='elite'?'Sinh vật tinh anh':'Cuộc chạm trán'}</h2></div><div class="combat-meters"><span class="meter">Lượt ${b.turn}</span><span class="meter">⚡ Năng lượng ${b.energy}/3</span><span class="meter">◆ ${G.gold} vàng</span></div></div>
    <div class="battle-scene"><div class="combatants"><div class="player-card"><div class="character-icon">🧍</div><div><div class="unit-name">Kẻ sống sót</div><div class="hp-line"><span>♥ ${G.hp}/${G.maxHp}</span><span class="block-line">🛡 ${b.block} giáp</span></div><div class="hpbar"><div class="hpfill" style="width:${clamp(G.hp/G.maxHp*100,0,100)}%"></div></div></div><div class="status">${playerTags(b)}</div></div><div class="enemy-grid">${enemyHTML}</div></div><div class="scene-hint">Chọn kẻ địch để đặt mục tiêu. Ý định hành động của chúng được hiển thị trước.</div></div>
    <div class="battle-log">${escapeHTML(b.log||'Lượt của bạn.')}</div>
    <div class="hand-header"><span>BÀI TRÊN TAY · ${b.hand.length} LÁ</span><span>${G.deck.length} lá trong bộ bài</span></div><div class="hand">${handHTML||'<span class="muted" style="padding:18px">Không còn bài trên tay. Hãy kết thúc lượt.</span>'}</div>
    <div class="battle-bottom"><div class="pile-info"><span>Bài rút: <b>${b.draw.length}</b></span><span>Bài bỏ: <b>${b.discard.length}</b></span><span>Đã dùng: <b>${b.exhaust.length}</b></span></div><div class="battle-buttons"><button id="deckBtn">Bộ bài</button><button id="relicBtn">Di vật</button><button id="endTurn" class="primary end-turn">Kết thúc lượt</button></div></div></div>`;
  screen.querySelectorAll('[data-card]').forEach(btn=>btn.addEventListener('click',()=>playCard(Number(btn.dataset.card))));
  screen.querySelectorAll('[data-target]').forEach(btn=>btn.addEventListener('click',()=>{G.battle.target=Number(btn.dataset.target);save();renderBattle();}));
  $('#endTurn').onclick=endTurn;$('#deckBtn').onclick=showDeck;$('#relicBtn').onclick=showRelics;
}
function dealDamage(enemy,amount,{pierce=false,ignoreStrength=false}={}){
  if(!enemy||!isAlive(enemy))return 0;const b=G.battle;
  let damage=Math.max(0,amount+(ignoreStrength?0:b.strength));
  if(enemy.vulnerable>0)damage=Math.ceil(damage*1.5);
  if(!pierce&&enemy.block>0){const absorbed=Math.min(enemy.block,damage);enemy.block-=absorbed;damage-=absorbed;}
  enemy.hp-=damage;return damage;
}
function hitTarget(target,base,opts={}){
  const b=G.battle;let amount=base;
  if(!opts.ignoreWeak&&b.weak>0)amount=Math.floor(amount*.75);
  if(b.firstAttackBonus>0&&!opts.noFirstBonus){amount+=b.firstAttackBonus;b.firstAttackBonus=0;}
  return dealDamage(target,amount,opts);
}
function hitAll(base,opts={}){
  const amount=!opts.ignoreWeak&&G.battle.weak>0?Math.floor(base*.75):base;
  return aliveEnemies().reduce((sum,e)=>sum+dealDamage(e,amount,opts),0);
}
function addBlock(amount){G.battle.block+=amount;}
function heal(amount){const old=G.hp;G.hp=Math.min(G.maxHp,G.hp+amount);return G.hp-old;}
function targetEnemy(){const b=G.battle;return (b.target!=null&&isAlive(b.enemies[b.target]))?b.enemies[b.target]:firstAlive();}
function applyCardEffect(card,target){
  const b=G.battle;const d=cardDef(card);const up=cardUpgrade(card);const t=target||firstAlive();let message='';
  const dmg=(normal,upgraded=normal)=>hitTarget(t,up?upgraded:normal);
  switch(card.id){
    case 0:dmg(6,9);break;case 1:dmg(14,18);break;case 2:dmg(9,12);break;case 3:hitAll(up?8:5);break;
    case 4:for(let i=0;i<3;i++)hitTarget(t,up?4:3);break;
    case 5:if(t)t.block=Math.max(0,t.block-(up?6:4));dmg(7,10);break;
    case 6:if(t)dmg(t.hp<=t.maxHp/2?(up?22:18):(up?13:10));break;
    case 7:dmg(4,6);break;case 8:dmg(6,9);addBlock(up?6:4);break;
    case 9:drawCards(up?3:2);break;case 10:addBlock(up?10:7);break;case 11:addBlock(up?17:13);break;case 12:addBlock(up?5:3);break;
    case 13:addBlock(up?7:5);heal(up?4:2);break;
    case 14:if(t)t.vulnerable=Math.max(t.vulnerable,up?3:2);break;
    case 15:if(t)t.weak=Math.max(t.weak,up?3:2);break;
    case 16:drawCards(up?2:1);b.energy+=1;break;case 17:drawCards(up?2:1);break;
    case 18:addBlock(up?7:5);b.thorns=up?7:5;b.thornsTurns=1;break;
    case 19:b.thorns=up?6:4;b.thornsTurns=up?3:2;break;
    case 20:dmg(5,7);if(t)t.burn+=up?4:3;break;
    case 21:dmg(3,5);if(t)t.poison+=up?5:4;break;
    case 22:dmg(5,7);if(t)t.weak=Math.max(t.weak,up?2:1);break;
    case 23:hitAll(up?4:2,{ignoreWeak:true});aliveEnemies().forEach(e=>e.poison+=up?3:2);break;
    case 24:dmg(12,16);if(t)t.burn+=up?3:2;break;
    case 25:addBlock(up?11:8);drawCards(1);break;case 26:heal(up?9:6);break;
    case 27:b.strength+=up?3:2;break;case 28:b.iron=Math.max(b.iron,up?5:3);break;case 29:b.meditate=Math.max(b.meditate,up?2:1);break;
    case 30:b.bird=up?5:4;b.birdTurns=up?4:3;break;
    case 31:addBlock(up?14:10);b.thorns=up?3:2;b.thornsTurns=up?3:2;break;
    case 32:dmg(7,9);if(Math.random()<.5)hitTarget(t,5);break;
    case 33:dmg(8,12);heal(up?6:4);break;
    case 34:hitTarget(t,up?11:8,{pierce:true});break;
    case 35:hitAll(up?13:10);aliveEnemies().forEach(e=>e.burn+=up?3:2);break;
    case 36:aliveEnemies().forEach(e=>e.poison+=up?4:3);break;
    case 37:b.energy+=2;drawCards(up?2:1);break;
    case 38:dmg(6,9);if(t)t.bleed+=up?3:2;break;
    case 39:addBlock(up?9:6);b.thorns=up?6:4;b.thornsTurns=1;break;
    default:message='Lá bài chưa có hiệu ứng.';
  }
  if(d.type==='skill'&&G.relics.includes('jar')&&Math.random()<.15){drawCards(1);message=' Bình tro kích hoạt, rút thêm 1 lá.';}
  return message;
}
function playCard(index){
  const b=G.battle;if(!b||index<0||index>=b.hand.length)return;const card=b.hand[index];const def=cardDef(card);
  const free=b.firstAttackFree&&def.type==='attack'&&!b.firstAttackFreeUsed;
  const cost=free?0:def.cost;if(cost>b.energy)return;
  b.energy-=cost;if(free)b.firstAttackFreeUsed=true;
  b.hand.splice(index,1);
  const target=targetEnemy();const bonusMessage=applyCardEffect(card,target);
  if(def.type==='power')b.exhaust.push(card);else b.discard.push(card);
  setLog(`${def.name}: ${cardDescription(card)}${bonusMessage||''}`);
  if(aliveEnemies().length===0){winBattle();return;}
  const idx=b.enemies.indexOf(targetEnemy());if(idx>=0)b.target=idx;
  save();renderBattle();
}
function playerTakeDamage(amount){
  const b=G.battle;let dmg=Math.max(0,amount);
  if(b.vulnerable>0)dmg=Math.ceil(dmg*1.5);
  if(G.relics.includes('cloak'))dmg=Math.max(0,dmg-1);
  if(b.block>0){const absorbed=Math.min(b.block,dmg);b.block-=absorbed;dmg-=absorbed;}
  if(dmg>0&&G.relics.includes('amulet')&&!b.amuletUsed&&dmg>=G.hp){b.amuletUsed=true;dmg=0;setLog('Bùa hộ mệnh phát sáng, chặn đòn chí mạng!');}
  G.hp-=dmg;return dmg;
}
function enemyAct(e){
  if(!isAlive(e))return '';const b=G.battle,intent=e.intent||chooseIntent(e);let text='';
  switch(intent.type){
    case 'attack':{let dmg=e.weak?Math.floor(intent.damage*.75):intent.damage;const received=playerTakeDamage(dmg);text=`${e.name} tấn công, gây ${received} sát thương.`;if(b.thornsTurns>0&&isAlive(e)){dealDamage(e,b.thorns,{ignoreStrength:true});text+=` Phản lại ${b.thorns}.`;}break;}
    case 'heavy':{const dmg=e.weak?Math.floor(intent.damage*.75):intent.damage;const received=playerTakeDamage(dmg);text=`${e.name} tung đòn nặng, gây ${received} sát thương.`;if(b.thornsTurns>0&&isAlive(e))dealDamage(e,b.thorns,{ignoreStrength:true});break;}
    case 'multi':{let total=0;const dmg=e.weak?Math.floor(intent.damage*.75):intent.damage;for(let i=0;i<(intent.hits||2);i++){total+=playerTakeDamage(dmg);if(b.thornsTurns>0&&isAlive(e))dealDamage(e,b.thorns,{ignoreStrength:true});}text=`${e.name} đánh liên tiếp, tổng ${total} sát thương.`;break;}
    case 'defend':e.block+=intent.block;text=`${e.name} dựng thế thủ, nhận ${intent.block} giáp.`;break;
    case 'debuff':b.weak=Math.max(b.weak,2);text=`${e.name} khiến bạn Suy yếu.`;break;
    case 'poison':{const dmg=e.weak?Math.floor(intent.damage*.75):intent.damage;const received=playerTakeDamage(dmg);b.poison+=intent.poison;text=`${e.name} cào trúng bạn (${received} sát thương) và gây ${intent.poison} Độc.`;break;}
    case 'buff':e.strength+=2;text=`${e.name} tăng sức mạnh.`;break;
  }
  e.intent=chooseIntent(e);return text;
}
function tickEnemyStatuses(e){
  if(!isAlive(e))return;
  if(e.poison){const n=e.poison+(G.relics.includes('claw')?1:0);e.hp-=n;e.poison=Math.max(0,e.poison-1);}
  if(e.burn){e.hp-=e.burn;e.burn=Math.max(0,e.burn-1);}
  if(e.bleed){e.hp-=e.bleed;e.bleed=Math.max(0,e.bleed-1);}
}
function endTurn(){
  const b=G.battle;if(!b)return;
  // End-of-player-turn damage over time and summoned companion attacks.
  b.enemies.forEach(tickEnemyStatuses);
  if(b.birdTurns>0){const living=aliveEnemies();if(living.length){const each=Math.max(1,b.bird);living.forEach(e=>dealDamage(e,each,{ignoreStrength:true}));}b.birdTurns--;if(!b.birdTurns)b.bird=0;}
  if(aliveEnemies().length===0){winBattle();return;}
  let messages=[];
  for(const e of aliveEnemies()){
    const result=enemyAct(e);if(result)messages.push(result);
    if(G.hp<=0)break;
  }
  if(b.poison){G.hp-=b.poison;b.poison=Math.max(0,b.poison-1);messages.push(`Độc gây ${b.poison+1} sát thương lên bạn.`);}
  if(b.burn){G.hp-=b.burn;b.burn=Math.max(0,b.burn-1);messages.push('Thiêu đốt gây sát thương lên bạn.');}
  if(G.hp<=0){gameOver();return;}
  if(aliveEnemies().length===0){winBattle();return;}
  b.enemies.forEach(e=>{e.weak=Math.max(0,e.weak-1);e.vulnerable=Math.max(0,e.vulnerable-1);});
  if(b.meditate>0)heal(b.meditate);
  b.hand.forEach(c=>b.discard.push(c));b.hand=[];
  b.weak=Math.max(0,b.weak-1);b.vulnerable=Math.max(0,b.vulnerable-1);
  b.thornsTurns=Math.max(0,b.thornsTurns-1);if(!b.thornsTurns)b.thorns=0;
  b.block=0;b.energy=3;b.turn++;
  if(G.relics.includes('bell'))b.block+=2;
  if(b.iron)b.block+=b.iron;
  drawCards(5);
  b.log=messages.join(' ')||'Kẻ địch đã hành động.';
  save();renderBattle();
}
function winBattle(){
  if(!G.battle||G.screen==='reward')return;
  const battle=G.battle;const earned=battle.kind==='boss'?70:battle.kind==='elite'?35:18;
  G.gold+=earned+(G.relics.includes('mask')?3:0);
  if(G.relics.includes('vial'))heal(3);if(G.relics.includes('seed'))heal(2);if(G.relics.includes('heart'))G.hp=Math.max(1,G.hp-1);
  G.wins++;
  let options=shuffle(cards.map((_,id)=>id).filter(id=>id!==27&&id!==28&&id!==29)).slice(0,3);
  const relicOptions=(battle.kind==='elite'||battle.kind==='boss')?shuffle(relics.filter(r=>!G.relics.includes(r.id))).slice(0,3):[];
  G.pendingReward={cards:options,relics:relicOptions,cardTaken:false,relicTaken:false,earned,kind:battle.kind};
  G.screen='reward';save();renderReward();
}
function renderReward(){
  const r=G.pendingReward;if(!r)return;G.screen='reward';updateHeader();
  let relicSection='';
  if(r.relics.length&&!r.relicTaken){relicSection=`<div class="section-label">${r.kind==='boss'?'DI VẬT BOSS':'DI VẬT TINH ANH'} · CHỌN 1</div><div class="relic-grid">${r.relics.map((x,i)=>`<button class="relic-option" data-relic-reward="${i}"><div class="relic-icon">${x.icon}</div><b>${escapeHTML(x.name)}</b><p>${escapeHTML(x.desc)}</p></button>`).join('')}</div>`;}
  const cardSection=r.cardTaken?'<p class="muted">Bạn đã chọn một lá bài.</p>':`<div class="section-label">PHẦN THƯỞNG · CHỌN 1 LÁ BÀI</div><div class="reward-grid">${r.cards.map(id=>{
    const c=cards[id];return `<button class="reward-card ${c.type}" data-card-reward="${id}"><div class="card-art">${c.icon}</div><strong>${escapeHTML(c.name)} · ${c.cost} năng lượng</strong><p>${escapeHTML(c.desc)}</p><span class="tiny">${c.type==='attack'?'TẤN CÔNG':c.type==='power'?'NỘI TẠI':'KỸ NĂNG'}</span></button>`;
  }).join('')}</div>`;
  const canFinish=r.cardTaken&&(r.relics.length===0||r.relicTaken);
  screen.innerHTML=`<div class="center panel"><div class="screen-title"><div class="hero" style="font-size:clamp(34px,6vw,53px)">CHIẾN THẮNG</div><h2>${r.kind==='boss'?'Kẻ thống trị đã gục ngã':'Bạn đã sống sót'}</h2><p>Nhận ${r.earned} vàng. Hãy chọn phần thưởng để chuẩn bị cho chặng tiếp theo.</p></div>${cardSection}${relicSection}<div class="action-row" style="justify-content:center">${!r.cardTaken?'<button id="skipCard">Không lấy bài</button>':''}${r.relics.length&&!r.relicTaken?'<button id="skipRelic">Bỏ qua di vật</button>':''}${canFinish?'<button id="continueReward" class="primary">Tiếp tục hành trình</button>':''}</div></div>`;
  screen.querySelectorAll('[data-card-reward]').forEach(btn=>btn.onclick=()=>{if(G.pendingReward.cardTaken)return;G.deck.push(createCard(Number(btn.dataset.cardReward)));G.pendingReward.cardTaken=true;save();renderReward();});
  screen.querySelectorAll('[data-relic-reward]').forEach(btn=>btn.onclick=()=>{if(G.pendingReward.relicTaken)return;const item=G.pendingReward.relics[Number(btn.dataset.relicReward)];if(item&&!G.relics.includes(item.id)){G.relics.push(item.id);if(item.id==='heart'){G.maxHp+=8;G.hp+=8;}}G.pendingReward.relicTaken=true;save();renderReward();});
  if($('#skipCard'))$('#skipCard').onclick=()=>{G.pendingReward.cardTaken=true;save();renderReward();};
  if($('#skipRelic'))$('#skipRelic').onclick=()=>{G.pendingReward.relicTaken=true;save();renderReward();};
  if($('#continueReward'))$('#continueReward').onclick=advanceMap;
}

function openEvent(){
  const events=[
    {title:'Bàn thờ nứt',desc:'Một giọng nói vọng lên từ khe đá. Nó đề nghị đổi máu lấy vàng.',options:[{title:'Hiến 8 máu',desc:'Mất 8 máu, nhận 28 vàng.',action:'sacrifice'},{title:'Rời đi',desc:'Không mạo hiểm.',action:'leave'}]},
    {title:'Lữ khách bị thương',desc:'Một người sống sót chìa ra túi thuốc, nhưng muốn được trả công.',options:[{title:'Trả 12 vàng',desc:'Hồi 18 máu nếu đủ vàng.',action:'healPay'},{title:'Đi tiếp',desc:'Giữ lại số vàng.',action:'leave'}]},
    {title:'Hòm khóa gãy',desc:'Trong hòm có những đồng tiền cũ và một cuộn giấy ghi kỹ thuật chiến đấu.',options:[{title:'Lục tìm',desc:'Nhận 22 vàng.',action:'gold'},{title:'Đọc cuộn giấy',desc:'Chọn một lá bài chưa nâng cấp để tôi luyện.',action:'upgrade'}]},
    {title:'Thương nhân mất tích',desc:'Một chiếc xe bỏ hoang nằm bên đường. Hàng hóa vẫn còn nguyên.',options:[{title:'Thu gom hàng',desc:'Nhận 15 vàng, nhưng mất 4 máu vì bẫy.',action:'trapGold'},{title:'Bỏ qua',desc:'Không đụng vào chiếc xe.',action:'leave'}]}
  ];
  G.currentRoom={kind:'event',...rand(events)};renderRoom();
}
function openShop(){
  if(G.relics.includes('badge')&&!G.shopBonus){G.gold+=10;G.shopBonus=true;}
  const cardId=rand(cards.map((_,i)=>i).filter(i=>![27,28,29].includes(i)));
  const relic=rand(relics.filter(r=>!G.relics.includes(r.id)));
  G.currentRoom={kind:'shop',title:'Gian hàng của kẻ lang thang',desc:'Người bán hàng không hỏi bạn đã lấy vàng ở đâu.',options:[
    {title:`Mua ${cards[cardId].name} · 45 vàng`,desc:cards[cardId].desc,action:'buyCard',data:cardId,cost:45},
    ...(relic?[{title:`Mua ${relic.name} · 95 vàng`,desc:relic.desc,action:'buyRelic',data:relic.id,cost:95}]:[]),
    {title:'Loại bỏ một lá bài · 70 vàng',desc:'Xóa một lá bài cơ bản khỏi bộ bài.',action:'removeCard',cost:70},
    {title:'Rời cửa hàng',desc:'Không mua gì.',action:'leave'}
  ]};renderRoom();
}
function openRest(){
  G.currentRoom={kind:'rest',title:'Lửa trại',desc:'Một khoảnh khắc bình yên giữa tàn tích. Bạn có thể hồi sức hoặc tôi luyện bộ bài.',options:[
    {title:'Nghỉ ngơi',desc:`Hồi ${Math.ceil(G.maxHp*.3)} máu.`,action:'restHeal'},
    {title:'Nâng cấp lá bài',desc:'Chọn một lá bài chưa nâng cấp để tăng hiệu quả.',action:'restUpgrade'},
  ]};renderRoom();
}
function openTreasure(){
  const available=relics.filter(r=>!G.relics.includes(r.id));const item=available.length?rand(available):null;
  G.currentRoom={kind:'treasure',title:'Kho báu bị lãng quên',desc:'Một hòm đá được giấu sau bức tường sụp đổ.',options:[
    ...(item?[{title:`Nhận di vật: ${item.name}`,desc:item.desc,action:'takeRelic',data:item.id}]:[]),
    {title:'Lấy 35 vàng',desc:'Một túi tiền nặng nằm trong hòm.',action:'treasureGold'}
  ]};renderRoom();
}
function renderRoom(){
  const r=G.currentRoom;if(!r)return;G.screen='room';updateHeader();
  screen.innerHTML=`<div class="center panel"><div class="screen-title"><div class="eyebrow">ĐIỂM DỪNG · CHƯƠNG ${G.act}</div><div class="hero" style="font-size:45px">${r.kind==='shop'?'⚖':r.kind==='rest'?'🔥':r.kind==='treasure'?'◆':'?'}</div><h2>${escapeHTML(r.title)}</h2><p>${escapeHTML(r.desc)}</p></div><div class="room-options">${r.options.map((o,i)=>{
    const disabled=(o.cost||0)>G.gold|| (o.action==='removeCard'&&G.deck.length<=1) || (o.action==='restUpgrade'&&!G.deck.some(c=>!cardUpgrade(c)));
    return `<button class="room-option" data-room-option="${i}" ${disabled?'disabled':''}><strong>${escapeHTML(o.title)}</strong><span>${escapeHTML(o.desc)}${disabled?' · Không đủ điều kiện':''}</span></button>`;
  }).join('')}</div><div class="muted tiny">♥ ${G.hp}/${G.maxHp} máu · ◆ ${G.gold} vàng</div></div>`;
  screen.querySelectorAll('[data-room-option]').forEach(btn=>btn.onclick=()=>chooseRoomOption(Number(btn.dataset.roomOption)));
}
function chooseRoomOption(index){
  const r=G.currentRoom,o=r&&r.options[index];if(!o)return;if((o.cost||0)>G.gold)return;
  switch(o.action){
    case 'leave':break;
    case 'sacrifice':G.hp=Math.max(1,G.hp-8);G.gold+=28;break;
    case 'healPay':if(G.gold>=12){G.gold-=12;heal(18);}break;
    case 'gold':G.gold+=22;break;
    case 'upgrade':openUpgradePicker('event');return;
    case 'trapGold':G.gold+=15;G.hp=Math.max(1,G.hp-4);break;
    case 'buyCard':G.gold-=o.cost;G.deck.push(createCard(o.data));break;
    case 'buyRelic':{G.gold-=o.cost;const item=relics.find(x=>x.id===o.data);if(item){G.relics.push(item.id);if(item.id==='heart'){G.maxHp+=8;G.hp+=8;}}break;}
    case 'removeCard':G.gold-=o.cost;openRemovePicker();return;
    case 'restHeal':heal(Math.ceil(G.maxHp*.3));break;
    case 'restUpgrade':openUpgradePicker('rest');return;
    case 'takeRelic':{const item=relics.find(x=>x.id===o.data);if(item&&!G.relics.includes(item.id)){G.relics.push(item.id);if(item.id==='heart'){G.maxHp+=8;G.hp+=8;}}break;}
    case 'treasureGold':G.gold+=35;break;
  }
  G.currentRoom=null;advanceMap();
}
function showOverlay(title,body){
  const overlay=document.createElement('div');overlay.className='overlay';overlay.innerHTML=`<div class="modal"><div class="modal-head"><h2>${escapeHTML(title)}</h2><button data-close>Đóng</button></div>${body}</div>`;
  document.body.appendChild(overlay);overlay.querySelector('[data-close]').onclick=()=>overlay.remove();overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove();});return overlay;
}
function showDeck(){
  const sorted=G.deck.map((c,i)=>({...c,index:i})).sort((a,b)=>a.id-b.id);
  const html=`<p class="muted tiny">${G.deck.length} lá bài trong bộ bài. ✦ biểu thị lá đã nâng cấp.</p><div class="deck-list">${sorted.map(c=>{const d=cardDef(c);return `<div class="deck-row"><span>${escapeHTML(d.name)} ${cardUpgrade(c)?'<b style="color:#e2b96c">✦</b>':''}</span><small>${d.cost} năng lượng · ${d.type==='attack'?'Tấn công':d.type==='power'?'Nội tại':'Kỹ năng'}</small></div>`;}).join('')}</div>`;
  showOverlay('Bộ bài',html);
}
function showRelics(){
  const html=G.relics.length?`<div class="relic-grid">${G.relics.map(id=>{const r=relics.find(x=>x.id===id);return r?`<div class="relic-option"><div class="relic-icon">${r.icon}</div><b>${escapeHTML(r.name)}</b><p>${escapeHTML(r.desc)}</p></div>`:'';}).join('')}</div>`:'<p class="muted">Bạn chưa sở hữu di vật nào. Hãy thử đánh bại kẻ địch tinh anh hoặc tìm kho báu.</p>';
  showOverlay(`Di vật · ${G.relics.length}`,html);
}
function openUpgradePicker(source){
  const eligible=G.deck.map((c,i)=>({...c,index:i})).filter(c=>!cardUpgrade(c));
  if(!eligible.length){G.currentRoom=null;advanceMap();return;}
  const overlay=showOverlay('Chọn lá bài để nâng cấp',`<p class="muted tiny">Nâng cấp làm tăng hiệu quả của lá bài. Mỗi lá chỉ nâng cấp một lần.</p><div id="upgradeList"></div>`);
  const list=overlay.querySelector('#upgradeList');list.innerHTML=eligible.map(c=>`<button class="upgrade-choice" data-upgrade="${c.index}"><b>${escapeHTML(cardDef(c).name)}</b><span>${escapeHTML(cardDef(c).desc)} → ${escapeHTML(cardDef(c).up)}</span></button>`).join('');
  list.querySelectorAll('[data-upgrade]').forEach(btn=>btn.onclick=()=>{G.deck[Number(btn.dataset.upgrade)].upgraded=true;overlay.remove();G.currentRoom=null;advanceMap();});
}
function openRemovePicker(){
  const overlay=showOverlay('Loại bỏ một lá bài','<p class="muted tiny">Chọn lá bài muốn xóa vĩnh viễn khỏi bộ bài.</p><div id="removeList"></div>');
  const list=overlay.querySelector('#removeList');list.innerHTML=G.deck.map((c,i)=>`<button class="upgrade-choice" data-remove="${i}"><b>${escapeHTML(cardDef(c).name)}</b><span>${escapeHTML(cardDescription(c))}</span></button>`).join('');
  list.querySelectorAll('[data-remove]').forEach(btn=>btn.onclick=()=>{G.deck.splice(Number(btn.dataset.remove),1);overlay.remove();G.currentRoom=null;advanceMap();});
}
function notify(message){
  const box=document.createElement('div');box.className='overlay';box.innerHTML=`<div class="modal" style="max-width:420px;text-align:center"><p>${escapeHTML(message)}</p><button class="primary" data-ok>Tiếp tục</button></div>`;document.body.appendChild(box);box.querySelector('[data-ok]').onclick=()=>box.remove();
}
function gameOver(){
  const meta=getMeta();const bonus=Math.floor(G.gold*.25);meta.legacyGold=(meta.legacyGold||0)+bonus;setMeta(meta);
  G.screen='dead';save();
  screen.innerHTML=`<div class="center panel screen-title"><div class="hero">TÀN LỤI</div><h2>Hành trình kết thúc</h2><p>Bạn đã đi đến chặng ${G.floor}/14, hạ gục ${G.wins} kẻ địch và thu thập ${G.relics.length} di vật.</p><div class="summary-grid"><span class="pill">♥ ${G.hp} máu</span><span class="pill">⚔ ${G.wins} chiến thắng</span><span class="pill">◆ ${bonus} vàng kế thừa</span></div><p class="muted">Một phần vàng đã được giữ lại cho hành trình sau.</p><button id="again" class="primary">Bắt đầu hành trình mới</button></div>`;
  $('#again').onclick=()=>{newRun();};
}
function showVictory(){
  G.screen='victory';save();
  screen.innerHTML=`<div class="center panel screen-title"><div class="hero">BÌNH MINH</div><h2>Chúa tể tàn tích đã gục ngã</h2><p>Bạn đã vượt qua cả ba chương và chấm dứt lời nguyền bao trùm vùng đất.</p><div class="summary-grid"><span class="pill">⚔ ${G.wins} chiến thắng</span><span class="pill">▤ ${G.deck.length} lá bài</span><span class="pill">♜ ${G.relics.length} di vật</span><span class="pill">♥ ${G.hp}/${G.maxHp} máu</span></div><button id="again" class="primary">Chơi lại</button></div>`;
  $('#again').onclick=newRun;
}
function renderTitle(){
  G=G||{screen:'title'};updateHeader();
  screen.innerHTML=`<div class="screen-title"><div class="eyebrow">MỘT HÀNH TRÌNH ROGUELIKE BẰNG THẺ BÀI</div><div class="hero">TÀN TÍCH</div><p>Những vương quốc đã chết. Những con đường đổ nát vẫn dẫn sâu xuống bóng tối. Hãy xây dựng bộ bài, đọc ý định kẻ thù và tìm đường đến ngai vàng bị nguyền rủa.</p></div><div class="start-grid"><section class="panel"><div class="start-art">⚔️</div><h2>Kẻ sống sót</h2><p class="muted">Bạn bắt đầu với một bộ bài cơ bản, một ít vàng và 72 máu. Mỗi quyết định trên bản đồ có thể tạo nên một hành trình khác nhau.</p><div class="statline"><span>♥ <b>72 máu</b></span><span>⚡ <b>3 năng lượng/lượt</b></span><span>◆ <b>55 vàng</b></span></div><div class="action-row"><button id="start" class="primary">Bắt đầu hành trình</button>${load()&&load().version===2&&load().screen!=='dead'&&load().screen!=='victory'?'<button id="continueBtn">Tiếp tục lượt trước</button>':''}</div></section><aside class="panel"><div class="eyebrow">LUẬT CHƠI</div><h3>Hành trình của bạn</h3><p class="muted" style="font-size:12px;line-height:1.7">• Chọn các nút trên bản đồ phân nhánh.<br>• Mỗi lượt có 3 năng lượng để sử dụng thẻ bài.<br>• Quan sát ý định kẻ địch trước khi kết thúc lượt.<br>• Thu thập thẻ bài, nâng cấp và tìm di vật.<br>• Đánh bại 3 boss để hoàn thành trò chơi.</p><div class="legend"><span>⚔️ Chiến đấu</span><span>☠️ Tinh anh</span><span>🔥 Lửa trại</span><span>👑 Boss</span></div></aside></div>`;
  $('#start').onclick=newRun;
  if($('#continueBtn'))$('#continueBtn').onclick=()=>resumeGame(load());
}
function resumeGame(data){
  if(!data||data.version!==2){renderTitle();return;}G=data;
  if(G.screen==='battle'&&G.battle)renderBattle();
  else if(G.screen==='reward'&&G.pendingReward)renderReward();
  else if(G.screen==='room'&&G.currentRoom)renderRoom();
  else if(G.screen==='map')renderMap();
  else renderTitle();
}
$('#newRunBtn').onclick=()=>{if(confirm('Bắt đầu một hành trình mới? Tiến trình hiện tại sẽ bị xóa.'))newRun();};
const saved=load();
if(saved&&saved.version===2&&['map','battle','reward','room'].includes(saved.screen))resumeGame(saved);else renderTitle();
})();
