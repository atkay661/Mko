import {rest} from './director'
import './cast'
import {Shot,put,cam,pr,gauss} from '../tl/common'
import {rooms} from './interior'
import {V,eIO} from '../engine/core'
import {FACES} from '../engine/face'
const {sin,cos,PI}=Math
export const DUR=800.85
const cuts=[0,1.4,3.18,4.65,6.31,6.92,8.15,10.5,13.42,16.94,19.28,20.91,22.5,25.37,28.91,32.32,34.5,35.94,37.21,39.36,41.39,43.72,46.56,48.24,50.55,51.87,53.02,54.98,56.52,57.96]
export const SHOTS:Shot[]=cuts.map((a,i)=>({a,in:[12,23,26].includes(i)?'flash':[6,16,27].includes(i)?'whipD':i===10?'zoom':undefined,f:({st,T,t,u})=>{
 const mode=T<22.5?0:T<48.24?1:T<53.02?2:T>=54.98&&T<57.96?3:1
 const X=1000+60*mode
 st.lightShot(!mode?(i>=9?'sunset_low_back':i%2?'sunset_rim_closeup':'sunset_front_warm'):mode===1?'break_close':'sunset_side_long',{focus:V(X,1.45,0)})
 const L=rooms[mode](st,T),p=L.parts, ease=eIO(u),pulse=(a:number,s=.09)=>gauss(T-a,s)
 const frame=(x,y,z,dx,dy,dz,f=35,roll=0,shake=0)=>cam(st,L.w(x+.043*sin(T*2)+(.5-u)*([2,3,7,8,9,10,11,18,19,20,21,22,29].includes(i)?.51:.245)*(i%2?1:-1),y+.022*cos(T*2),z),L.w(dx,dy,dz),f+1.5-4.2*u,roll,shake,T)
 const close=(v,dist,angle=0,up=0,shift=0)=>frame(v.x-X+angle,v.y+up,v.z+dist,v.x-X+shift,v.y-(dist>2?.147:.025),v.z,35)
 const down=pr(T,6.78,.55),sq=pulse(33.95,.32),turn=pr(T,37.6,.63),sm=pr(T,43.76,.45)
 const hero=put(st,mode===2?'before':mode===3?'tenant':'you',L.w(mode===0?.75:0,mode===2?.638:mode===3?-3.025:mode===0?-.37:0,0),{s:mode===3?.77:1,ct:T,yaw:mode===0?-.46:0,
 turn:[mode===1&&T<39?.24-.52*turn:mode===2?-.29:.04*sin(3*T),mode===0?-.32:mode===1&&T>54?.36*sin(t*3):.09*sin(T),.055*cos(3*T)],
 face:{...(mode===3?{...FACES.angry,talk:.55+.4*sin(T*23),look:[0,-.9] as [number,number]}:!mode?i>9?FACES.angry:i===9?FACES.scared:FACES.calm:mode===2?FACES.strain:T>53?FACES.determined:T<35?FACES.worried:T<43.76?FACES.shocked:T<46.56?FACES.happy:FACES.grin),blink:Math.max(pulse(5.1),pulse(5.56),pulse(36.2),pulse(42.97)),look:[mode===0?-.65:.27*sin(T),mode===1&&T<39?.55-turn:0],wobT:T},
 pre:c=>{for(const side of ['L','R'] as const){const d=side==='L'?1:-1
 if(mode===1&&T>=37.6)c.arm(side,V(.32*d,-1,.17),V(.16*d,-.92,.29))
 if(mode===1&&T<37.6){c.arm(side,V(.14*d,-.85,.61),V(-d*(.72+sq*.32),.03+sq*.42,.68));c.hand(side,'grip')}
 if(mode===3){c.arm(side,V(.7*d,.48,.25),V(-.45*d,1,.4));c.hand(side,'fist')}
 if(mode===2){
 const wrist=V(.124*d,2.366+.028*sin(8*T)*d,.505+.042*cos(8*T)*d)
 const shoulder=c.bones['upperarm_'+side.toLowerCase()].getWorldPosition(V(0,0,0)).sub(L.origin)
 const elbow=shoulder.clone().add(V(.11*d,.01,.28))
 c.arm(side,elbow.clone().sub(shoulder),wrist.sub(elbow));c.hand(side,'grip')
 }
 if(mode===0){c.arm(side,V(.25*d,-1,.42),V(-.56,.15,.84));c.hand(side,'relax')}
 }}})
 const h=hero.headPos(),right=hero.handPos(),left=hero.handPos('L')
 if(mode===0){
 const kid=put(st,'son',L.w(-.75,.04,0),{s:.82,ct:T*.93,yaw:.37,turn:[.32*down-.18,.29-.38*down,.065*sin(3*T)],face:{...(T<6.31?FACES.worried:T<8.15?FACES.shocked:FACES.determined),talk:T<4?.24+.21*sin(22*T):0,look:[.6-down,.54*down-.2],blink:pulse(2.56),wobT:T},pre:c=>{
 c.arm('R',V(-.22,-1,.39),V(.3,.29-down*1.5,.94));c.hand('R',down>.1?'open':'grip')
 c.arm('L',V(.26,-1,.27),V(-.3,-1,.38+.12*sin(5*T)));c.hand('L','grip');c.bend(/thumb_01_l/,.24*sin(24*T),0,.17)
 }})
 const k=kid.headPos(),hand=kid.handPos(),cell=kid.handPos('L')
 p.cell.visible=T>=8.15;p.cell.position.copy(cell).sub(L.origin);p.cell.position.y-=.055-.025*pr(T,8.24,.72);p.cell.position.x-=.044;p.cell.position.z-=.045;p.cell.rotation.set(-.44,.25,.12)
 let drop=pr(T,6.83,.34)
 p.fork.position.set((hand.x-X)*(1-drop)-1.065*drop,hand.y*(1-drop**2)+1.003*drop**2+.042*pulse(7.25,.05),hand.z*(1-drop)+.68*drop)
 p.fork.rotation.set(1.25*(1-drop)+.18*pulse(7.25),.4+.55*drop,drop*PI)
 for(const key in p)if(key.startsWith('steam')){p[key].visible=i<2;const m=p[key].children[0],v=(T*.9+Number(key.slice(-1))*.32)%1;m.position.y=1.25+.25*v;m.scale.x=.009*sin(v*PI);m.position.z=.74+.027*sin(v*7)}
 if(i===0)frame(-.78+ease*.57,1.48,3.59,0,1.28,0,37)
 if(i===1||i===4)close(k,i===1?1.07-.21*ease:.82,.46,.12,-.08)
 if(i===2||i===3||i>8)close(h,[3,10].includes(i)?2.48:i===11?2.61:2.69-.17*ease,i===3||i===10?-.94:-.48,i===11?-.27:.05,i===9?.2:0)
 if(i===5){const v=p.fork.position;frame(-1.18,1.5,1.21,v.x,v.y,v.z,39,.08,.022*pulse(7.18))}
 if(i===6){const v=p.cell.position;frame(v.x+.18,.28,.92,v.x,v.y-.04,v.z,42,-.06)}
 if(i===7||i===8)frame(-.52,1.49,1.68,-.47,1.23,0,35)
 if(i===7&&t>1.2)frame(-1.23,1.42,1.06,-.48,1.42,0,39)
 if(i===8&&t>1.6)frame(-.18,1.48,1.02,-.49,1.43,0,36)
 }else if(mode===1){
 p.stream.visible=T>32.3&&T<34.44;p.stream.scale.y=.94+.06*sin(58*T)
 const bird=p.bird,cloth=p.cloth
 bird.position.set(h.x-X-.31,h.y-.349,h.z+.15);bird.rotation.z=.07*sin(T*2)
 cloth.position.copy(right).lerp(left,.5).sub(L.origin);cloth.rotation.z=.16*sin(T*5);cloth.scale.x=1-.28*sq;cloth.visible=T<37.6
 for(let n=0;n<46;n++){const m=p['spray'+n],v=((T-35.94)*1.68+n*.119)%1
 m.visible=T>35.94+n*.009;m.position.set(1.4-v*(1.4+.4*sin(n))*(1-.55*eIO(pr(T,36.68,.5))),1.85+v*(1+.6*cos(n))-v*v*2.1,.29+.23*sin(n*73)*v);m.rotation.z=.9-v*2}
 if(i===12)frame(-1.02+.7*ease,1.61,3.31,0,1.58,0,37)
 if(i===13||i===14){const v=bird.position;frame(v.x-.3+.16*ease,v.y+.04,v.z+(i===13?1.17:.54),v.x,v.y,v.z,36,-.07)}
 if(i===15){const v=cloth.position;frame(.34,1.71,1.68,v.x,v.y,v.z,32,-.06,.013*sq)}
 const burst=eIO(pr(T,35.96,.21))
 p.jet.visible=burst>0;p.jet.scale.set(burst*(1-.48*eIO(pr(T,36.68,.5))),1+.13*sin(49*T),1);p.jet.rotation.z=.05*sin(T*16)+.78*eIO(pr(T,36.68,.5))
 p.collar.rotation.z=.36*burst;p.collar.position.y=1.89+.12*burst
 if(i===16)frame(.76,1.58,1.36,1.38,1.86,.29,34,.045,.014*pulse(35.78))
 if(i===17)frame(.64,1.66,1.71,1.15,1.83,.27,36,.09,.04*Math.exp(-3*t))
 if(i===18||i===19||i===20||i===21||i===22||i===29)close(h,i===18?2.77:i===20?2.45:i===22?2.61:i===29?2.56:2.67-.16*ease,i===18?.69:i===19?-.64:i===22?-.55:.19,i===22?-.25:.05,i===29?.29:0)
 if(i===12&&t>1.35)close(h,2.49,.42,.05,.14)
 if(i===21&&t>1.38)close(h,2.48,-.74,.1,.11)
 if(i===26)frame(.65-ease*.6,1.21,2.81,0,1.58,0,41)
 }else if(mode===2){
 const mid=V(0,2.315,.518)
 p.light.position.set(mid.x,mid.y+.075,mid.z+.025)
 p.light.rotation.y=4*eIO(pr(T,50.82,1.88))
 p.glow.visible=T>52.72
 if(i===23)frame(-1.64+ease,1.34,5.34,0,1.58,0,39)
 if(i===23&&t>1.29)frame(1.62,1.42,2.44,0,2.05,0,39)
 if(i===24)frame(.93,.42,1.97,0,.67,0,33,-.12)
 if(i===25)frame(-.79,2.42,1.49,0,2.36,.34,44)
 }else{
 if(i===27)frame(.55,2.25-4.4*ease,4.1,0,2.25-4.4*ease,0,44)
 else close(h,1.01,.21,-.09)
 }
 const c=st.ov.ctx
 c.save()
 const shade=c.createRadialGradient(960,540,310,960,540,1120)
 shade.addColorStop(0,"rgba(255,230,184,0.012)")
 shade.addColorStop(1,"rgba(29,7,41,0.22)")
 c.fillStyle=shade;c.fillRect(0,0,1920,1080)
 for (const cut of [22.5,48.24,52.8,53.02]) {
 const alpha=.86*Math.max(0,1-Math.abs(T-cut)*8)
 if(alpha){c.fillStyle="rgba(255,244,211,"+alpha+")";c.fillRect(0,0,1920,1080)}
 }
 c.restore()
 if(mode===0&&i===3){
 const b=Math.max(pulse(5.1),pulse(5.56))
 if(b>.01)hero.setFace({...FACES.calm,blink:b,eye:b>.6?'closed':'dot'})
 }
 if(i===12||i===18||i===19){
 c.save()
 c.strokeStyle='#fce8b5';c.lineWidth=19;c.beginPath();c.roundRect(92,15,1736,1050,110);c.stroke()
 c.strokeStyle='rgba(235,255,255,.24)'
 for(let j=0;j<3;j++){c.lineWidth=16+j*10;c.beginPath();c.moveTo(1580+76*j,29);c.lineTo(1180+76*j,1051);c.stroke()}
 c.restore()
 }
 c.save()
 function rect(x,y,w,h,color,r=10){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function text(str,x,y,size,color='#fff5d9'){c.font='bold '+size+'px sans-serif';c.fillStyle=color;c.fillText(str,x,y)}
 if(T>1.41&&T<3.16){
 const shift=100*(1-eIO(pr(T,1.41,.19)))
 rect(1040+shift,740,784,160,'#172038',28);text('BLINK TWICE',1085+shift,850,94)
 }
 if(T>=10.5&&T<16.94){
 c.translate(982+30*sin(T*3)+850*(1-eIO(pr(T,10.5,.36))),110+9*sin(T*2));c.rotate(.025);c.scale(1.27,1.08)
 rect(0,0,540,851,'#101527',55);rect(17,17,506,817,'#233044',42)
 rect(200,25,140,23,'#101527',15);text('BILLY BUTCHER',29,120,55)
 rect(38,149,460,3,'#5f7086')
 let msg="It's safe. Come get me.".slice(0,Math.floor(pr(T,11.44,3.54)*23))
 rect(33,191,474,263,'#08635e',28);text(msg.slice(0,10),63,266,63);text(msg.slice(11,19),63,345,63);text(msg.slice(20),63,424,63)
 if(T>15)text('Delivered  ✓',245,494,31,'#78dfda')
 const keys=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']
 keys.forEach((row,j)=>[...row].forEach((ch,n)=>{let x=270-row.length*24+n*48;rect(x,525+j*73,42,61,T<15&&ch===msg.slice(-1).toUpperCase()?'#20bba8':'#49566c');text(ch,x+10,566+j*73,24)}))
 rect(137,753,266,52,'#526479')
 }
 if(i===12||i===13||i===23){const title=i===12?'6 HOURS EARLIER':i===13?'$200,000':'YESTERDAY';rect(92,810,907,145,'#1c1c35',6);rect(92,834,14,112,'#feac41');text(title,138,913,83)}
 if(i===9||i===10||i===11||i===29){for(let j=0;j<55;j++){let v=j/55*PI*2;c.strokeStyle=i===29?'#fff7ce':'#c7283d';c.lineWidth=5;c.beginPath();c.moveTo(960+1060*cos(v),540+680*sin(v));let f=.71+.18*sin(T*11+j*47);c.lineTo(960+1060*f*cos(v),540+680*f*sin(v));c.stroke()}}
 if(i===27||i===29){
 rect(100,807,572,146,'#171831',14);rect(100,807,15,146,'#f7ac48')
 text(i===27?'3 FLOORS ↓':'90 FEET',144,904,70)
 }
 c.restore()
}}))
SHOTS.push(...rest)
