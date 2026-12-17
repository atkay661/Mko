import {ensureCast} from '../kit/cast'
import {WORLD,names,outside} from './world'
import {score} from './score'
import {V,eIO,clamp} from '../engine/core'
import {FACES} from '../engine/face'
import {put,cam,gauss,Shot} from '../tl/common'
import rhythm from './rhythm.json'
import type {Char} from '../engine/char'
const {PI,sin,cos,abs,max,min}=Math
const child=['son','patient','little','oliver','daughter']
const groups:Record<string,string>={
 neighbor:'tenant mother',hallway:'you aide',lift:'aide',roof:'you oliver mother',fly:'you oliver',school:'you oliver',office:'you aide',game:'witness',cab:'mother daughter',river:'you',dock:'you witness',car:'driver son',lunch:'you son',echo:'you shadow',memory:'little father',xmas:'father little mom',lab:'patient doctor',lobby:'you',highway:'you',field:'you son',diner:'driver',bed:'little father',house:'you courier'
}
const positive=['laugh','smile','grin','happy','proud','wave','replay','hug','goofy','embrace','memory','goodbye']
const tense=['angry','threat','heat','strain','fight','shatter','duel','bite','smug']
const worried=['shock','fear','cry','flinch','noise','sad','confess','pulse','hush','shut','alarm','cover','belt','flood','back']
const say='whisper reply ask call doubt confess smile angry proud cry threat laugh report shake sad smug point time hush wave stop hush'.split(' ')
const vec=(x=0,y=0,z=0)=>V(x,y,z)
const shots=score.trim().split('\n').map(line=>{const [seq,label]=line.split('|'),[start,key,focus,beat]=seq.split(' ');return {a:+start,key,focus,beat,label}})
export const rest:Shot[]=shots.map(({a,key,focus,beat,label},i)=>({a,in:i&&shots[i-1].key!==key?'whipR':undefined,f:({st,T,t,u})=>{
 const X=1300+names.indexOf(key)*60,has=(...v:string[])=>v.includes(key),act=(...v:string[])=>v.includes(beat)
 const step=(start:number,dur:number)=>eIO((T-start)/dur),pulse=(start:number,w=.18)=>gauss(T-start,w),pop=(q:number)=>gauss(u-q,.125)
 const night=has('bed','echo','lab','highway','car','cab')||T>696&&T<747,summer=has('roof','fly','school','river','dock')
 const mood=night?'overcast_close':summer?'break_close':has('field','diner','xmas','house')?'sunset_front_warm':i%2?'overcast_soft_key':'sunset_side_long'
 st.lightShot(mood,{focus:V(X,1,0),az:night?-52:summer?38:56})
 const L=WORLD[key](st,T),p=L.parts,flow=sin(T*2.61),rise=sin(T*3.8),ph=i*7.77
 const locate=(name:string,x:number,y:number,z:number,on=true)=>{const m=p[name];if(!m)return;m.visible=on;m.position.set(x,y,z);return m}
 const mark=(v:ReturnType<typeof vec>)=>v.clone().sub(L.origin)
 const near=(name:string,v:ReturnType<typeof vec>,x=0,y=0,z=0)=>{const m=p[name];if(!m)return;m.visible=true;m.position.copy(v).sub(L.origin).add(vec(x,y,z));return m}
 const center=vec(0,1.3,0),aim:Record<string,ReturnType<typeof vec>>={},cast:Record<string,Char>={}
 for(const id of ['phone','pad','coffee','duck1','duck-1','gift','photo','batteries','seat','auto','dog','toy','ship','liberty','heli','board','level','fork','sprinkler'])if(p[id])p[id].visible=false
 const flying=has('fly','school'),inAir=flying||has('highway')&&T>489||has('river')
 const rooftop=has('roof'),early=T<95,flight=T<196||T>779
 const high=has('fly')?1.64+.21*sin(T*1.8):has('school')?.79+.105*flow:0
 const heroY=has('river')?-2.46+2.53*step(273.4,6.51):high
 let ids=groups[key].split(' ')
 if(has('hallway')&&(T<94||T>=109.3&&focus==='you'))ids=['you']
 if(has('roof')&&T>207)ids=['you']
 if(has('lift')&&T>360)ids=[T<400?'son':'you']
 if(has('highway')&&focus==='auto')ids=[]
 if(has('fly')&&!flight)ids=['you']
 if(has('fly')&&focus==='pilot')ids=['pilot']
 if(has('game')&&focus==='courier')ids=['courier']
 if(has('dock')&&T<296.43)ids=beat==='drive'?[]:['mother','daughter','you']
 if(has('river')&&T>=279.76)ids=['captain']
 if(has('memory')&&T>500)ids=['you']
 if(has('house')&&(T<768||T>772.4))ids=['you']
 if(has('bed')&&T>740)ids=['you']
 if(has('xmas')&&T>500&&T<652)ids=['you','patient']
 if(has('xmas')&&T>=738)ids=['patient','little']
 if(has('lab')&&T>541.4&&T<552.9)ids=['you']
 if(has('field')&&T>730.32)ids=['son','driver','you']
 if(has('field')&&T<582.1)ids=['son']
 if(has('lunch')&&T>384.2)ids=['you']
 if(focus==='you'&&!ids.includes('you'))ids.unshift('you')
 if(['heli','ship','liberty'].includes(focus)&&has('fly')||focus==='door'||focus==='dent'||focus==='diner')ids=[]
 if(has('hallway')&&focus==='aide'&&T<101.94)ids=['aide']
 if(has('dock')&&T>296.4&&T<319)ids.push('mother','daughter','driver','courier','pilot','captain')
 const waterline=step(262,5.4),lift=step(274,5.9)
 const rot=act('spin')?(T-471)*3.73:0
 const getPos=(id:string,index:number)=>{
 const lead=id==='you',small=child.includes(id)
 let x=ids.length===1?0:index===0?-.79:index===1?.81:1.96,y=0,z=index===2?-.54:0
 let yaw=x>0?-.52:x<0?.52:0,scale=small?.84:1,walking=false,sit=false
 if(has('neighbor')){x=lead?0:index===0?-.62:.56;sit=index===0&&T<72.67;z=.12;if(index===0){y=-.64*step(72.6,.42);x-=.51*step(72.66,.43)}}
 if(has('hallway')){if(id==='aide'){z=-2.36+2.22*step(101.93,2);walking=T>=102&&T<104;x=.61;yaw=-.36}else{x=T<94?0:-.59;yaw=T<94?0:.5;y=.044*pulse(71.69)+.049*pulse(72.14)}}
 if(has('lift')){z=-.48;if(id==='son'){x=1.2-1.23*step(383,1.77);walking=T<384.73;yaw=walking?-1.18:0}}
 if(has('roof')){
  if(T<195){if(id==='oliver'){sit=T<144.12;x=.84;z=.09;y=max(0,T-145)**2*4}
   if(lead){x=-.81+.99*step(141.74,2.82);y=-.21*pulse(144.87,.28)+max(0,T-145)**2*4;walking=T>141.74&&T<144.44}
  }else if(T<207){x=lead?-.31:id==='mother'?-1.18+.44*step(195.42,.56)-.46*step(199.36,.6):1.05;z=id==='mother'?.23:0;yaw=lead?-1.02:id==='mother'?1.94:-.52;sit=id==='oliver'}
  else if(act('walk')){x=-1.36+2.65*u;walking=true;yaw=1.14}
 }
 if(flying){x=id==='pilot'?0:(lead?ids.length>1?-.39:0:.34);y=high+(small?.48:0);z=small?.18:0;yaw=id==='pilot'?0:lead?.29:-.28
 if(T<194&&id!=='pilot'){x=lead?-.31:.21;z=lead?0:.23;y+=lead?0:-.15}
 if(T>151&&T<154.7)y+=.17*rise
 if(act('goodbye')){x+=1.27*step(799.38,.98);y+=1.57*step(799.38,.98);z-=3.4*step(799.38,.98)}}
 if(has('river')){x=id==='captain'?-.68:act('pull')||act('doubt')?2.75:0;y=id==='captain'?.84:heroY;z=id==='captain'?1:1.52;yaw=x>1?-1.1:0}
 if(has('dock')){
  if(index>1){x=(index-4.5)*.86;z=-1.22-.23*cos(index*4);yaw=-x*.27}
  else if(T>=296){x=lead?-.87+.41*step(308,3):.32;z=lead?.3:0;y=lead?(1.06*step(304.97,1.35)*(1-step(309.43,1.07))+4*step(318.21,1.97)):0;yaw=lead?.87:-.62}
 }
 if(has('lunch')){x=lead?.82:-.81;yaw=lead?-.49:.46;sit=T<379.13;y=sit?(lead?.055:.202):0;if(!lead&&T>380){x-=4.7*step(380.8,2.65);yaw=-1.25;walking=true}}
 if(has('echo')){x*=.84;yaw=lead?.78:-.78}
 if(has('car','cab')){x=index===0?-.79:.79;yaw=.08;sit=true;z=.04}
 if(has('xmas')){if(id==='father'){x=-.89;sit=true;z=0}else if(id==='mom'){x=-1.98;z=-.66;yaw=.75}else{x=lead?-.78:id==='patient'?T>738?-.57:.64:.46;z=.04;yaw=x<0?.45:-.44;sit=T>=738}}
 if(has('memory')){x=id==='father'?1:-.57;walking=act('rewind')}
 if(has('lab')){x=lead?0:id==='patient'?-.39:1.13-.91*step(557,2.54);z=id==='doctor'?-.36:0;walking=id==='doctor'&&T>557&&T<560;yaw=id==='doctor'?-.67:.02}
 if(has('lobby')){x=.62*sin(rot);z=.59*cos(rot);yaw=.47*sin(T*5);y=act('sink')?-.3*step(464.54,.63):.079*abs(sin(7*T));walking=true}
 if(has('highway')){y=T>489?.51+.13*flow:0;x=act('crash')?-.92+2.14*u:0}
 if(has('field')){
  const mini=act('duel','aerial')
  if(T<730.33){x=lead?-1.68:1.53;x+=lead?.71*step(706.18,2.53)-.92*step(728.16,2):.45*step(601.23,1.56)
  if(mini)x*=2.48
  y=lead?3.96*(1-step(582.1,.7))-.13*pulse(582.86):0
  yaw=lead?.76:-.81
  walking=lead&&(T>706.18&&T<708.71||T>728.16&&T<730.16)||!lead&&T>601.23&&T<602.79
  }else{x=lead?-1.86:id==='son'?1.94-5.5*step(730.37,4.86):-3.94;z=id==='son'?.69-.46*step(734.38,.8):0;walking=id==='son'&&T<735.19;yaw=lead?-.41:id==='son'?-1.11:1.15}
 }
 if(has('bed')){
  if(T<740){x=id==='father'?1.09:.04;z=id==='father'?.89:.84;sit=T<689.19||id==='little';y=id==='father'?.38:.46
   if(id==='father'&&T>=689.19){walking=true;x+=3.3*u;yaw=1.29;y=0}}
  else{x=-.19+1.14*step(752.16,1);z=.88+.63*step(752.18,.76);sit=T<751.14||T>753&&T<754.5;y=T<751.14?.34:(.34+.57*step(751.14,.67))*(1-step(752.44,.59))+.19*pulse(752.11,.36);yaw=-.19}
 }
 if(has('bed')&&T>=751.14&&T<754.51){
 y=.33+.46*step(751.14,.69)-.79*step(752.34,.51)+.11*pulse(752.96,.12);sit=false;z=.94+.41*step(751.51,.88);yaw=.04}
 if(has('bed')&&T>754.5)z=1.45
 if(id==='father'&&has('xmas')&&T>=657&&T<663){yaw=.07;z=.24}
 if(has('field')&&act('hug')&&!lead){yaw=id==='son'?-1.31:1.63;z=id==='son'?.14:0}
 
 if(has('house')){if(T<768)y=.535;else if(lead)x=ids.length===1?0:-.57}
 if(has('diner'))sit=T<587.83||T>593
 return {x,y,z,yaw,scale,sit,walking}
 }
 ensureCast(st,ids)
 const speaker=ids.includes(focus)?focus:ids[0]
 const actionVoice=(rhythm[Math.round(T*20)]||0)/100
 for(const [ix,id] of ids.entries()){
 const {x,y,z,yaw,scale,sit,walking}=getPos(id,ix),lead=id==='you',kid=child.includes(id),active=id===speaker
 const isTalking=active&&say.includes(beat)
 const seed=ix*1.78+id.length*.44,gesture=sin(4.73*T+seed),sway=.092*sin(2.47*T+seed),nod=sin(5.2*T+seed)
 const strong=active&&tense.includes(beat),happy=positive.includes(beat)||id==='oliver'&&act('chase','orbit','glide')
 const panic=worried.includes(beat)||has('lab')&&id==='patient'&&!act('proud')||has('field')&&id==='son'&&T<710
 const face=strong?act('smug')?FACES.smug:FACES.angry:happy?act('laugh')?FACES.laugh:FACES.happy:panic?act('shock','alarm','flinch')?FACES.shocked:FACES.worried:act('doubt','ask','shake','time')?FACES.worried:lead&&T>309&&T<326?FACES.smug:FACES.calm
 const closed=has('highway')&&T>489&&T<501||act('focus','cover','still')||act('blink')&&(pulse(367.99,.105)>.48||pulse(368.52,.105)>.48)
 let clip=walking?'Walk_Loop':sit?'Sitting_Idle_Loop':isTalking&&act('reply','shrug','ask','confess','report')?'Idle_Talking_Loop':'Idle_Loop'
 if(has('river')&&lead&&T<273.05)clip='Swim_Idle_Loop'
 const c=put(st,id,L.w(x,y,z),{s:scale,yaw,clip,ct:T*(walking?1.19:.89)+seed,rx:has('bed')&&T>=751.14&&T<754.51?1.41*step(752.4,.55)-1.41*step(753.16,1.22):flying&&id!=='pilot'?-.12+.12*flow:act('fear')?.078:0,
 turn:[sway+(isTalking?.055*nod:0)+(act('sad','cry','eat','repair','look','text','pulse')?.19:0)-(act('hover','glide','launch','rise')?.17:0),.14*sin(T*1.82+seed)+(act('shake')&&active?.24*sin(11*T):0),sway*.65+(act('doubt')?.19:0)],
 face:{...face,heat:has('field')?(lead?step(612.23,1.16)*(1-step(696.75,1.8)):step(621.15,.67)*(1-step(696.75,.66))):0,...(act('sad','cry')?{tear:act('cry')?.98:.18,brow:.71,mouth:'frown' as const}:{}),...(isTalking&&actionVoice>.14?{mouth:'open' as const,jaw:actionVoice*.64}:{}),
 blink:closed?1:gauss((T+seed)%3.79-1.45,.075),look:[clamp(-x*.35+.18*gesture,-.85,.85),act('sad','repair','read')?.52:.14*flow],talk:isTalking?actionVoice:0,wobT:T},
 pre:c=>{
 for(const side of ['L','R'] as const){
 const d=side==='L'?1:-1
 const arm=(ax,ay,az,bx,by,bz,pose:any='relax')=>{c.arm(side,V(d*ax,ay,az),V(d*bx,by,bz));c.hand(side,pose)}
 if(!walking&&!sit&&!isTalking)arm(.16,-1,.05+sway,.09,-.93,.26+sway)
 if(flying&&id!=='pilot'||has('highway')&&T>489){
 arm(.91,.07+.29*flow,.38,.75,.18*rise,.63,'open')
 if(kid||act('glide','orbit','memory','goodbye'))arm(.38,.37,.91,-.11,.31+sway,1,'fist')
 if(act('backwards','invert','crash'))arm(.71,gesture,.23,.35,.83,flow,'open')
 c.leg(side,V(.12*d,-1,-.18),V(.12*d,-.9,-.47+.17*gesture))
 }
 if(act('cover','noise','block','fight','strain')&&active)arm(.61,.22,.47,-.38,1,.11,'open')
 if(act('shrug','hug','embrace','spin')||T>=734.86&&T<738.6&&!lead)arm(.79,.05,.52,-.54,.36+sway,.85,'open')
 if(act('wave','stop','ask','point','threat','hush')&&active&&side==='R')arm(.88,.01,.49,.65*gesture,.97,.29,act('point','threat')?'point':'open')
 if(id==='aide'||act('film','play','repair','eat','text','give','reveal','read','open','bulb','grip')||has('lunch')||has('house')&&T>770)arm(.19,-.86,.52,-.5,.41+.13*nod,.84,'grip')
 if(has('lunch')&&kid&&side==='R')arm(.34,-.77,.39,.17,.12+.53*abs(rise),.97,'grip')
 if(id==='aide')arm(.36,-.93,.25,.02,.18+.13*nod,.99,'grip')
 if(has('dock')&&ix>1&&T>296.4)arm(.24,-.73,.51,-.76+.38*gesture,.46,.52,'open')
 if(id==='aide'&&has('lift')&&side==='L'||lead&&act('call')&&T>754&&side==='L')arm(.46,.1,.65,-.39,1,.06,'grip')
 if(has('house')&&T<768)arm(.11,.65,.74,-.45,1,.4+.25*gesture,'grip')
 if(has('river')&&lead)arm(.33,.96,.38,.23,1,.05,'open')
 if(has('lab')&&id==='doctor'&&side==='R'&&T>559)arm(.21,-.69,.54,-.21,-.25,.84,'relax')
 if(has('highway')&&T>481&&T<489&&lead){
 if(side==='R')arm(.71,.09,.42,.46*gesture,.94,.34,'open')
 else {arm(.77,-.14,.5,.05,.96,.26,'fist');c.bend(/middle_0[123]_l/ ,0,0,0)}
 }
 if(act('heat','duel','angry','flinch','pulse')){arm(.28,-.91,.22,-.14,-.62,.72,'fist')}
 if(act('carry','reach','bite')||has('cab','car'))arm(.22,-.49,.86,-.21,.21,.98,'grip')
 if(flying&&T<194&&id!=='pilot'){
 if(lead&&side==='L')arm(.73,-.69,.18,.95,.37,.44,'grip')
 if(lead&&side==='R')arm(.53,.24+.46*flow,.86,.32,.57*rise,.98,'fist')
 if(kid&&side==='R')arm(.65,-.64,.27,.71,-.5,.34,'grip')
 if(kid&&side==='L')arm(.6,.39+.21*rise,.69,.34,.71,.57,'open')
 }
 if(rooftop&&T>=195.42&&T<199.83&&id!=='oliver')arm(.76,-.13,.76,-.89,.19,.48,'open')
 if(has('river')&&lead&&T>=269.26&&T<273.05)arm(.24,.21,.98,-.12,.34,.94,'grip')
 if(has('field')&&act('hug')&&!lead)arm(.71,id==='son'?.34:-.45,.84,-.92,id==='son'?.17:-.13,.43,'open')
 if(has('xmas')&&id==='father'&&T>657&&T<663&&side==='R')arm(.24,-.86,.42,.02,-.61+.83*step(660.4,.47),.88,'grip')
 if(has('bed')&&T>=751.14&&T<754.51)arm(.64,.32+.48*flow,.76,-.34,.67*flow,.93,'open')
 if(act('grip')&&lead)arm(.06,-.61,.75,-.95,.29,.51,'fist')
 }
 }})
 cast[id]=c;aim[id]=mark(c.headPos())
 }
 const held=(name:string,id:string,side:'L'|'R'='L',z=.09)=>{
 if(!cast[id])return
 const m=near(name,cast[id].handPos(side),0,.045,z)
 if(m){m.rotation.set(-.14,.13*flow,.076*rise);aim[name]=m.position.clone()}}
 const set=(name:string,x:number,y:number,z:number,h=0)=>{
 const m=locate(name,x,y,z);aim[name]=vec(x,y+h,z);return m}
 if(p.door1){
 const open=has('hallway')?step(101.94,1):has('house')?step(767.8,.67):has('lift')&&T>380&&T<400?1-step(387.2,.84):act('open')?eIO(u):0
 for(const d of [-1,1])locate('door'+d,d*(.69+open*1.34),0,-2.91)
 aim.door=vec(.08,1.41,-2.81);aim.dent=vec(-1.88,1.96,-3.04)
 }
 aim.feet=vec(0,.15,.07)
 if(has('neighbor')){const q=step(72.6,.53);set('seat',-.63-.54*q,.41*q,.04,.54)!.rotation.z=q*1.52}
 if(cast.aide){held('pad','aide','R');held(has('lift')?'phone':'coffee','aide')}
 if(cast.aide){p.pad.position.y-=.083;p.pad.position.x-=.08;p.pad.position.z+=.081;aim.pad.copy(p.pad.position);if(focus==='pad')p.coffee.visible=false}
 if(focus==='phone'||act('text','film')||has('bed')&&T>=754.51)held('phone',speaker)
 if(focus==='phone'&&aim.phone){p.phone.position.z+=has('echo')?0:.19;aim.phone.copy(p.phone.position)}
 if(rooftop){
 p.chair.position.set(T<195?.84:1.05,0,0);p.chair.visible=T<207
 for(let j=0;j<2;j++){const m=p['scorch'+j];m.visible=T>145;m.position.x=.88;m.scale.set(1.44,1,1.22)}
 aim.feet=vec(-.13,.09,.17)}
 if(cast.oliver){
 for(let d of [-1,1]){const h=T>795.97?aim.you:aim.oliver;set('duck'+d,h.x+d*(T>795.97?.29:.21),h.y-(T>795.97?.36:.225),h.z+.126,.02);aim.duck=aim.duck1}}
 if(p.city&&flying)p.city.position.x=3.4*sin(T*.84)
 if(p.blinds)p.blinds.scale.y=.05+.95*step(192.06,.56)
 if(has('fly')){
 for(let j=0;j<5;j++)if(p['cloud'+j])p['cloud'+j].position.x=8*sin(T*.87+j)
 set('ship',2.9*sin(T*.66),.08*flow,-3,1)
 set('liberty',3.42,0,-5,2.4)
 if(act('rotor','alarm')){set('heli',-2+2*u,3+.17*rise,-1.87);p.rotor.rotation.y=T*28}}
 if(has('cab'))set('level',0,.15+1.28*waterline,0)
 if(has('river')){
 const under=T<277.19
 p.deep.visible=under;p.sea.visible=!under
 const grabbing=T>=269.26&&T<273.05
 const h=cast.you?(grabbing?heroY+1.02:mark(cast.you.handPos('L')).y-.235):heroY+2.04
 if(T<279.76){set('auto',0,h,grabbing?.54:1.27,.8)!.rotation.z=0;const pull=step(269.9,.58)
 p.bumper.position.set(2.015+.41*pull,.451-.44*pull,.18*pull);p.bumper.rotation.z=-.78*pull
 aim.bumper=vec(2.12+.37*pull,h+.42-.37*pull,1.31)}
 else {set('ship',0,.07*flow,0,1.28);set('dog',.66,.84+.1*abs(rise),1,.38)}
 for(let j=0;j<34;j++)locate('bubble'+j,3.4*sin(j*73)+.11*rise,((T*1.4+j*.281)%6)-3.1,1.4+cos(j*57),under)
 }
 if(has('dock')&&act('drive')){set('auto',4*u-2,0,-.44,.76);set('dog',4*u-2,1.54,.02,.37)}
 if(has('office','diner')){p.milk.visible=false;p.fork.visible=false;for(const d of [-1,1])p['desk'+d].visible=false}
 if(has('lunch')){
 const q=step(379.13,.59)
 for(let d of [-1,1])p['desk'+d].rotation.z=-d*.77*q
 aim.milk=vec(.38,1.12,.83);p.milk.position.y=1-.64*q
 if(cast.son){held('fork','son','R');p.fork.position.y=max(1.2,p.fork.position.y);const drop=step(369.25,.59);p.fork.position.x-=.29*drop;p.fork.position.z+=.77*drop;p.fork.position.y+=drop*(.052-p.fork.position.y);p.fork.rotation.z+=1.49*drop;aim.fork=p.fork.position.clone()
 if(focus==='phone'){const hand=cast.son.handPos('L');near('phone',hand,0,.071,.079);aim.phone=p.phone.position.clone()}}}
 if(has('house','xmas')){
 if(has('house')&&T<768)set('seat',0,0,0)
 if(has('xmas')){
 if(cast.father)set('seat',-.89,0,0)
 set('dog',act('run')?-1.73+3.08*u:-.86+.22*flow,.11*abs(sin(T*8)),1.09,.43)
 if(T>657&&T<663&&cast.father){
 const hand=mark(cast.father.handPos('R'))
 const bite=step(658.91,.48)*(1-step(660.37,.51))
 set('dog',hand.x-.505-.28*(1-bite),max(.05,hand.y-.55)*bite,hand.z-.18,.49)
 aim.dog=hand.clone();aim.dog.x-=.17}
 set('toy',act('run','repeat','turn')?1.58-3.26*u:.16,.04,1.28,.16)!.rotation.y=act('turn')?PI*u:.14*flow
 }else if(T>=768){
 if(T<775.32)set('gift',0,1,.55,.25)
 else if(T<778.39){held('toy','you','R');held('batteries','you')}
 else {held('photo','you');p.photo.rotation.y=T<782.31?PI+.09:act('turn')?PI*(1-eIO(u)):.15;p.photo.position.z+=.13;aim.photo=p.photo.position.clone()}}
 }
 if(p.tail)p.tail.rotation.z=.64*sin(17*T)
 if(has('lobby')){p.spinner.rotation.y=T*3;aim.spinner=vec(0,1.31,0)}
 if(has('highway')){
 set('auto',act('drive','tunnel')?-2+4*u:-3.6,0,-1.62,.83)
 const impact=step(494.34,.31)
 set('board',.68,2.27,-.54)!.visible=T<494.54&&T>492
 if(T>=494.54)aim.board=vec(.29,2.05,0)
 for(let j=0;j<18;j++){
 const f=clamp((T-494.46)/1.82)
 locate('bit'+j,cos(j*7)*(1+5*f),2+sin(4*j)*(.48+3*f)-4*f*f,f*2,T>=494.48&&f<1)!.rotation.z=f*21+j}
 p.scraps.visible=!!cast.you&&T>=494.52&&T<502
 if(p.scraps.visible){p.scraps.position.copy(aim.you).add(vec(0,-.48,.33));p.scraps.rotation.z=.31+.12*flow}}
 if(has('field')){
 set('auto',-4.8+1.46*step(573.7,2),0,-2.32,.77)
 for(let j=0;j<4;j++){const q=pulse(583.17+.15*j,.26)+pulse(586.22,.21)*.63
 p['base'+j].position.y=.065+q*.72;p['base'+j].rotation.z=q*1.54}
 aim.base=vec(2.94,.34,0);aim.diner=vec(0,2,-7.19)
 set('sprinkler',.17,.04,.58);aim.spray=vec(.17,.74,.58)
 for(let j=0;j<48;j++){const q=(T*1.24+j/48)%1,d=j*47+T*3
 locate('drop'+j,.17+q*2.44*cos(d),.32+6*q*(1-q),.58+q*1.33*sin(d),T>625.34&&T<642)}
 for(let j=0;j<28;j++){const q=clamp(T-619.35-j%4*.09,0,1.5)
 locate('glass'+j,3.11*sin(j*3.7)+q*cos(j),1.62+2*q-4*q*q+.45*cos(j*7),-7.53+q*3,T>619.35&&q<1.31)!.rotation.z=T*(j%7+1)}
 }
 const single=!!cast[focus],wide=focus==='wide',side=i%2?1:-1
 let target=(aim[focus]||center).clone(),dist=single?(focus==='you'||focus==='shadow'?2.48:1.97):2.03
 if(single){target.y-=.14;if(i%3===1){dist+=1.34;target.y-=.24}}
 if(wide){
 target=vec(0,1.12+high,0);dist=has('field')?6.94:4.95
 if(has('field')&&T>730)target.x=-1.2
 if(has('river')){target.y=heroY+1.92;dist=6.45}
 if(has('lunch','cab','xmas'))target.y=.98
 if(has('bed')){target.y=1.2;target.z=.61;dist=5.44}
 if(has('house')&&T<768)target.y=1.82
 if(act('aerial','duel'))dist=11
 if(act('goodbye')){target.y+=u*1.42;dist+=u*3.4}
 if(act('leave','float','rise'))target.y+=.64*u
 }else if(!single){
 if(['pad','fork','duck','phone','milk','photo','batteries','feet'].includes(focus))dist=.99
 if(['board','ship','liberty','auto','heli','diner'].includes(focus))dist=6.8
 if(focus==='phone'&&T>360&&T<415)dist=.54
 if(focus==='bumper')dist=3.24
 if(focus==='door')dist=3.65
 if(focus==='seat')dist=3.57
 if(focus==='toy'||focus==='gift')dist=1.46
 }
 if(rooftop&&T>=195.42&&T<199.83){target.set(-.36,1.5,.08);dist=act('hug')?3.72:5.12}
 if(has('river')&&act('doubt'))dist=2.96
 if(has('field')&&act('hug')){dist=3.26;target.set(-3.78,1.13,.08)}
 if(has('bed')&&T>=751.14&&T<754.51){target.set(.44,1.63-1.04*step(752.39,.57)+.8*step(753.17,1.2),1.25);dist=5.96}
 if(T>798.1&&cast.you&&aim.duck){const q=step(799.36,.86);target.lerp(aim.duck,1-q);dist=1.12+(dist-1.12)*q}
 const az=single?-.27*Math.sign(target.x)+.19*side:.17*side
 const shake=act('crash','fight','shatter','noise','land','heat','pulse')?.037*pop(.35):.001
 const tilt=act('invert')?2*PI*eIO(u):act('spiral','spin')?.51*sin(T*4):.014*flow
 const angle=az+(u-.5)*(act('orbit','spin')?1.74:.26)
 const elev=focus==='feet'&&rooftop?.92:has('lunch')&&single?.56:focus==='phone'&&has('lunch')?.32:act('aerial')?7:focus==='diner'?1:target.y<.58?.48:single?.16*side:wide?.58:.21
 cam(st,L.w(target.x+sin(angle)*dist+.025*flow,target.y+elev+.035*rise,target.z+cos(angle)*dist),L.w(target.x,target.y,target.z),36.5-3.8*u,tilt,shake,T)
 const c=st.ov.ctx;c.save()
 const g=c.createRadialGradient(960,530,412,960,530,1160)
 g.addColorStop(0,'rgba(24,11,43,.012)');g.addColorStop(1,night?'rgba(10,11,47,.51)':'rgba(25,10,35,.23)')
 c.fillStyle=g;c.fillRect(0,0,1920,1080)
 if(has('river')&&T<277.19){c.fillStyle='rgba(0,92,153,.26)';c.fillRect(0,0,1920,1080)}
 if(act('noise','crash','duel','pulse','spin','strain','shatter','heat')){
 c.strokeStyle=act('heat','duel','pulse')?'#ff493b':'#ffeeb4';c.lineWidth=5
 for(let j=0;j<56;j++){const d=j*PI/28,w=.79+.17*sin(15*T+j*41)
 c.beginPath();c.moveTo(960+1180*cos(d),540+693*sin(d));c.lineTo(960+w*1180*cos(d),540+w*693*sin(d));c.stroke()}}
 if(label){
 c.translate(93-1100*(1-step(a,.27)),812+5*flow);c.font='900 72px Arial';const len=c.measureText(label).width
 c.fillStyle='#171831';c.fillRect(0,0,len+99,135);c.fillStyle='#ffb643';c.fillRect(0,0,15,135)
 c.fillStyle='#fff7ea';c.fillText(label,49,93)}
 if(T>800.26){c.fillStyle='rgba(0,0,0,'+step(800.26,.55)+')';c.fillRect(0,0,1920,1080)}
 c.restore()
}}))
