export const TYPES=['desk','laptop','chair','display','poster','table','photo','printer','tablet','tv','board','cabinet'];
export const COLORS={entry:'#df9d9d',experience:'#92c2a1',career:'#e1c772',display:'#8dbfe2',photo:'#eab17c',exit:'#b2a1d1',neutral:'#c9b89c'};
export const CATEGORY={entry:'입구 안내',experience:'체험형',career:'진로 관련 전시',display:'전시형',photo:'포토부스',exit:'출구 확인',neutral:'기타'};
export const NAMES={desk:'책상+의자',laptop:'노트북',chair:'의자',display:'전시 패널',poster:'전지 포스터',table:'테이블',photo:'포토부스 배경',printer:'인화기',tablet:'태블릿 거치대',tv:'TV',board:'칠판',cabinet:'수납장'};
export function clone(o){return JSON.parse(JSON.stringify(o))}
export function newObject(type,x=0,z=0){const s={desk:[.86,.58,.74],laptop:[.34,.25,.27],chair:[.45,.45,.85],display:[.83,.28,1.55],poster:[.79,.05,1.09],table:[1.1,.65,.74],photo:[1.9,.16,2.15],printer:[.25,.18,.12],tablet:[.42,.42,1.45],tv:[1.25,.12,.72],board:[5.7,.10,1.25],cabinet:[1.2,.45,1.75]}[type];return{id:globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2),type,x,z,y:0,angle:0,w:s[0],d:s[1],h:s[2],name:NAMES[type],num:'',category:'neutral',color:COLORS.neutral,chair:true,laptop:false}}
export function defaultPart(part='1'){
 const objects=[],teams=part==='2'?['고양이','우당탕 개발사','누룽지','ctrl+cook']:['치동고 인재들','치동fc','조영욱 엔터테인먼트','목아지'];
 // 좌표는 배치도 정규화 값이며, 실측 치수 대신 통로를 남기는 근사값이다.
 const L=-4.50,M=-1.12,R=2.55,spacing=.98;
 const pair=(nums,x,z,category,angle=0,name=CATEGORY[category])=>nums.forEach((n,i)=>{let o=newObject('desk',x+i*spacing,z);Object.assign(o,{id:'desk-'+n,num:String(n),name,category,color:COLORS[category],angle,w:.96,d:.57,chair:category==='experience',laptop:category==='experience'});objects.push(o)});
 pair([6,5],L,-2.75,'experience',180,teams[1]);pair([10,9],L,-2.15,'experience',0,teams[1]);pair([4,3],M,-2.75,'experience',180,teams[0]);pair([8,7],M,-2.15,'experience',0,teams[0]);
 pair([18,17],L,.40,'experience',180,teams[3]);pair([22,21],L,1.0,'experience',0,teams[3]);pair([16,15],M,.40,'experience',180,teams[2]);pair([20,19],M,1.0,'experience',0,teams[2]);
 pair([2,1],R,-4.00,'entry',0,'부스 안내');pair([12,11],R,-2.55,'career');pair([14,13],R,-1.10,'career');pair([24,23],R,.35,'career');pair([26,25],R,1.80,'career');pair([29],L+.50,3.65,'photo');pair([28,27],M,3.42,'exit',0,'도장 확인');
 for(let i=0;i<4;i++){let o=newObject('poster',[M,M+spacing,R,R+spacing][i],5.06);Object.assign(o,{id:'display-'+(i+1),num:'',name:['J','Medical Guide','리그오브레전드','또봇'][i],category:'display',color:COLORS.display,angle:180,y:1.0});objects.push(o)}
 const add=(type,x,z,attrs)=>{const o=newObject(type,x,z);Object.assign(o,attrs);objects.push(o)};
 add('board',0,-5.13,{id:'board',w:5.45,y:1.02,name:'칠판',color:'#36594f'});add('tv',-4.93,-4.66,{id:'tv',w:1.66,h:.94,y:1.95,angle:35,color:'#232d35',name:'75인치 천장 TV'});
 add('table',.58,-4.62,{id:'teacher-desk',w:1.44,d:.57,h:.85,name:'교탁',chair:false,color:'#b99b78'});add('laptop',.58,-4.62,{id:'teacher-laptop',y:.87,name:'TV 송출 노트북',angle:180,chair:false});
 // 포토부스: 책상 한 개만 사용, 인화기는 그 위에 놓고 촬영대는 별도 스탠드.
 add('tablet',L+.50,2.78,{id:'tablet',angle:180,name:'촬영 태블릿',category:'photo'});add('printer',L+.50,3.65,{id:'printer',y:.77,name:'인화기',category:'photo'});
 // Add depth at the front; keep the rear aisles and the two door offsets intact.
 for(const o of objects){if(o.id==='board'||o.id==='tv'||o.category==='entry')o.z-=.7;else if(o.id.startsWith('teacher-'))o.z=-5.0;else o.z+=.7}
 // Entrance guide table shifted down/right; career desks rotated toward the aisle with individual chairs.
 const entry=objects.filter(o=>o.category==='entry');entry.forEach((o,i)=>{o.x=3.35+i*.98;o.z=-3.55});
 const career=objects.filter(o=>o.category==='career');career.forEach((o,i)=>{o.x=3.55+(i%2)*1.38;o.z=-1.72+Math.floor(i/2)*1.72;o.angle=270;o.chair=true;o.laptop=true});
 // Photo station: printer shelf to the side of the tablet toward the rear.
 for(const o of objects){if(o.id==='desk-29'||o.id==='printer'){o.x=-2.65;o.z=4.00}else if(o.id==='tablet')o.angle=0}
 // One centered seat for each two-desk guidance/check station.
 const exit=objects.filter(o=>o.category==='exit');exit.forEach(o=>{o.x+=1.20});
 for(const [pair,category] of [[entry,'entry'],[exit,'exit']]){const [a,b]=pair;add('chair',(a.x+b.x)/2,a.z+a.d/2+.25,{id:category+'-chair',name:a.name,category,color:a.color,angle:0,chair:false})}
 return{room:{w:11.6,d:11.8,h:3.1},objects,guide:[]}
}
export function defaultLayout(){return{parts:{'1':defaultPart('1'),'2':defaultPart('2')}}}
export function normalizeLayout(input){if(!input?.parts)throw Error('배치 데이터 형식이 올바르지 않습니다.');const result={parts:{}};const num=(v,min,max)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw Error('좌표 또는 크기가 범위를 벗어났습니다.');return v};for(const p of ['1','2']){const src=input.parts[p];if(!src?.room||!Array.isArray(src.objects)||src.objects.length>250)throw Error('부별 배치가 올바르지 않습니다.');const room={w:num(src.room.w,6,18),d:num(src.room.d,5,18),h:num(src.room.h??3.1,2.4,5)};const ids=new Set();const objects=src.objects.map(o=>{if(!TYPES.includes(o.type)||typeof o.id!=='string'||o.id.length>100||ids.has(o.id))throw Error('물체 ID 또는 종류가 올바르지 않습니다.');ids.add(o.id);return{id:o.id,type:o.type,x:num(o.x,-20,20),z:num(o.z,-20,20),y:num(o.y??0,0,5),angle:num(o.angle,-36000,36000)%360,w:num(o.w,.05,15),d:num(o.d,.05,15),h:num(o.h,.03,5),name:String(o.name??NAMES[o.type]).slice(0,80),num:String(o.num??'').slice(0,30),category:CATEGORY[o.category]?o.category:'neutral',color:/^#[0-9a-f]{6}$/i.test(o.color)?o.color:COLORS.neutral,chair:!!o.chair,laptop:!!o.laptop}});const guide=Array.isArray(src.guide)?src.guide.slice(0,100).map(q=>{if(!Array.isArray(q)||q.length!==2)throw Error("Invalid guide waypoint");return[num(q[0],-20,20),num(q[1],-20,20)]}):[];result.parts[p]={room,objects,guide}}return result}
export function footprint(o){let a=o.angle*Math.PI/180;let d=o.d+(o.type==='desk'&&o.chair?.54:0);let offset=o.type==='desk'&&o.chair?.27:0;return{x:o.x+Math.sin(a)*offset,z:o.z+Math.cos(a)*offset,w:o.w,d,angle:a}}
export function overlaps(a,b){let A=footprint(a),B=footprint(b);let delta=[B.x-A.x,B.z-A.z];for(const angle of [A.angle,B.angle])for(const t of [0,Math.PI/2]){let q=angle+t,ux=Math.cos(q),uz=-Math.sin(q);const r=o=>Math.abs(ux*Math.cos(o.angle)-uz*Math.sin(o.angle))*o.w/2+Math.abs(ux*Math.sin(o.angle)+uz*Math.cos(o.angle))*o.d/2;if(Math.abs(delta[0]*ux+delta[1]*uz)>=r(A)+r(B)-.018)return false}return true}
export function pointIn(o,x,z,pad=0){let f=footprint(o),dx=x-f.x,dz=z-f.z,c=Math.cos(f.angle),s=Math.sin(f.angle);return Math.abs(dx*c-dz*s)<f.w/2+pad&&Math.abs(dx*s+dz*c)<f.d/2+pad}
export function chairSeat(o){if(!(o.type==='chair'||o.type==='desk'&&o.chair||o.type==='table'&&o.chair))return null;const a=o.angle*Math.PI/180,d=o.type==='chair'?0:o.d/2+.25;return{x:o.x+Math.sin(a)*d,z:o.z+Math.cos(a)*d,yaw:-a,y:o.y+.43}}
// Walk collision uses the actual desk and chair as separate objects; the void between them is not a solid rectangle.
export function blocksWalking(o,x,z,pad=.12){if(o.y>=1.25||['poster','board','tv','printer','laptop'].includes(o.type))return false;if(o.type==='desk'||o.type==='table'){if(pointIn({...o,chair:false},x,z,pad))return true;const s=chairSeat(o);return !!s&&pointIn({type:'chair',x:s.x,z:s.z,w:.43,d:.43,angle:o.angle},x,z,pad)}return pointIn(o,x,z,pad)}

// A booth label represents the entire booth, including attached and separate equipment.
export function boothInventory(part,anchor){const objects=part.objects.filter(o=>anchor.type==='poster'?o.id===anchor.id:anchor.category==='photo'?o.category==='photo':o.category===anchor.category&&o.name===anchor.name);const counts={};const add=type=>counts[type]=(counts[type]||0)+1;for(const o of objects){add(o.type);if(['desk','table'].includes(o.type)){if(o.chair)add('chair');if(o.laptop)add('laptop')}}return {objects,counts}}

// Saved routes are scoped to the event session, independent of the shared layout.
export const routesForPart=(routes,part)=>routes.filter(r=>r.part===part);
export const routeForPart=(route,part)=>route?.part===part?route:null;
export const PLAYBACK_SPEEDS=[.25,.5,.75,1,1.25,1.5,1.75,2];
export const playbackSpeed=value=>PLAYBACK_SPEEDS.includes(Number(value))?Number(value):1;
