import * as G from 'three'
import {defineLocation,toon,Kit} from '../kit/location'
import {V} from '../engine/core'
const gold='#ecac4c',wood='#7d392a',cream='#ffebbc',ink='#232038',teal='#168886'
export function objects(k:Kit){
 function piece(g:G.BufferGeometry,c:string,x:number,y:number,z:number,parent:G.Object3D=k.g){
 const m=new G.Mesh(g,c[0]=='!'?new G.MeshBasicMaterial({color:c.slice(1)}):toon(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
 const b=(x,y,z,w,h,d,c,p=k.g as G.Object3D)=>piece(new G.BoxGeometry(w,h,d),c,x,y,z,p)
 const s=(x,y,z,w,h,d,c,p=k.g as G.Object3D)=>{const m=piece(new G.SphereGeometry(1,24,14),c,x,y,z,p);m.scale.set(w,h,d);return m}
 const r=(x,y,z,a,h,c,p=k.g as G.Object3D,f=a)=>piece(new G.CylinderGeometry(f,a,h,32),c,x,y,z,p)
 const group=(key,x=0,y=0,z=0)=>{const g=k.add(new G.Group());k.loc.parts[key]=g;g.position.set(x,y,z);return g}
 return {b,s,r,group}
}
export function ceiling(k:Kit,height=3.84,w=8.4,depth=12,c='#f6d6a3',trim='#9f6550'){
 const {b,r}=objects(k)
 const roof=(m:G.Mesh)=>{m.castShadow=false;m.receiveShadow=false;return m}
 roof(b(0,height+.09,0,w,.18,depth,'!'+c))
 for(const d of [-1,1]){
  for(let j=0;j<3;j++)roof(b(d*(w/2-.21-j*.048),height-.114+j*.046,0,.19,.056,depth,'!'+(j===0?trim:'#f2e4bc')))
 }
 for(let i=-4;i<=4;i++)roof(b(0,height-.02,1.35*i,w,.045,.038,'!'+trim))
 for(let x of [-2.8,0,2.8])roof(b(x,height-.035,0,.047,.065,depth,'!'+trim))
 for(const x of [-1.15,1.15]){roof(r(x,height-.045,-.4,.14,.083,trim));roof(r(x,height-.081,-.4,.082,.053,'#724933'))}
}
export const rooms=[0,1,2,3].map((mode)=>defineLocation('apt'+mode,[1000+mode*60,0,0],k=>{
 const {b,s,r,group}=objects(k),bath=mode===1
 ceiling(k,3.84,8.4,13,bath?'#d0ebe5':'#f8d5a4',bath?'#347677':'#9a5435')
 if(mode!==3)k.ground('#623740')
 if(mode!==3)for(let j=0;j<18;j++) b(0,0,0,11,.06,.46,j%2?wood:'#8d5243').position.set(0,-.04,-4+j*.47)
 b(0,2,-3.2,12,6,.12,bath?'#78b9af':mode===3?'#71434a':'#db9160')
 for(let i=-10;i<=10;i++) {
 b(i*.55,2,-3.13,bath?.012:.045,5,.025,bath?cream:wood)
 if(bath)b(0,i*.55,-3.13,12,.012,.025,cream)
 }
 for(let side of [-1,1]){
 b(side*4,2,0,.1,6,9,bath?'#488488':'#b96946')
 for(let j=0;j<4;j++){
 b(side*2.7,.36+j*.82,-2.78,2,.065,.57,wood)
 for(let i=0;i<10;i++){
 const x=side*2.7-.82+i*.18,y=.4+j*.82,h=.22+.04*((i*13+j)%6),c=[cream,teal,gold,'#b83935',ink][(i+j)%5]
 if(bath||i%3===2){r(x,y+h/2,-2.7,.075,h,c);r(x,y+h+.035,-2.7,.046,.07,gold);r(x,y+h*.52,-2.7,.077,h*.35,cream)}
 else {b(x,y+h/2,-2.7,.158,h,.31,c);b(x,y+h*.7,-2.54,.13,.027,.01,gold)}
 }}
 }
 b(0,2.15,-3,3.26,2.74,.13,ink)
 b(0,2.15,-2.91,3.15,2.61,.08,bath?'!#c4f7ff':'!#ffd799')
 for(let i=0;i<15;i++){
 const x=-1.43+.205*i,h=.46+.82*Math.sin(i*1.3)**2
 b(x,.86+h/2,-2.85,.205,h,.02,i%2?'#886482':'#aa8081')
 for(let j=0;j<4;j++)b(x,1+j*.11,-2.83,.07,.04,.02,'!#ffee9a')
 }
 for(let i=-1;i<=1;i++)b(i*.84,2.16,-2.8,.045,2.61,.07,wood)
 for(let i=0;i<7;i++)b(0,3.39-i*.13,-2.72,3.2,.065,.15,bath?teal:wood).rotation.x=.3
 for(let a of [-1,1]){
 r(a*1.65,1,-1.8,.19,.41,'#bc4b32',k.g,.24)
 for(let i=0;i<11;i++){const z=i*1.9;s(a*1.65+.2*Math.cos(z),1.42+i*.041,-1.8+.19*Math.sin(z),.104,.35,.055,i%2?'#247e60':'#82aa46').rotation.z=Math.cos(z)*.95}
 r(a*1.15,3.24,-.4,.015,1.18,ink);r(a*1.15,2.55,-.4,.25,.28,teal,k.g,.081);s(a*1.15,2.43,-.4,.106,.11,.106,'!#ffefa8')
 }
 if(!mode){
 for(let x of [-1.65,1.65])for(let z of [.43,1.13])b(x,.42,z,.12,.84,.12,wood)
 b(0,.87,.78,3.7,.12,.94,wood);b(0,.943,.78,3.72,.03,.95,'#eaad68')
 for(const x of [-.75,.75]){
 b(x,.966,.69,1.05,.012,.61,teal)
 r(x,.99,.68,.25,.04,cream);r(x,1.011,.68,.195,.01,'#d6a275')
 for(let i=0;i<3;i++)r(x,1.035+i*.04,.68,.15,.044,i%2?'#c25d24':'#e89239')
 s(x,1.16,.68,.07,.016,.055,gold)
 for(let i=0;i<6;i++)s(x+.174*Math.cos(i),1.043,.68+.174*Math.sin(i),.023,.024,.022,i%2?'#932445':ink)
 r(x+.36,1.099,.74,.085,.25,cream);r(x+.36,1.227,.74,.076,.004,wood)
 for(let i=0;i<3;i++)s(x+.36+.026*i,1.31,.74,.008,.05,.008,'!#fff4d4',group('steam'+x+i))
 }
 const f=group('fork')
 b(0,0,0,.028,.012,.255,'#95aec1',f);b(0,0,-.127,.071,.015,.05,cream,f)
 for(let i=0;i<4;i++)b(.018*i-.027,0,-.191,.009,.012,.09,'#bfccd5',f)
 const ph=group('cell');b(0,0,0,.16,.295,.022,ink,ph);b(0,0,.013,.143,.265,.006,'!#8ad7ed',ph)
 }else if(bath){
 b(0,.88,.86,3.4,.12,.75,cream);r(0,1,.88,.22,.18,'#a2d3da',k.g,.4)
 for(let i=0;i<5;i++){const x=-1.34+i*.148;r(x,1.075,.75,.06,.27,i%2?gold:teal);r(x,1.24,.75,.04,.06,ink)}
 r(.47,1.12,.85,.042,.36,ink);b(.35,1.3,.85,.31,.064,.076,gold)
 r(1.4,1.44,.29,.062,1.47,'#bc7337')
 const jet=group('jet',1.4,1.85,.29)
 for(let i=0;i<20;i++){
 const v=i/20
 s(-v*1.44,v*.52-v*v*.86,.07+.036*Math.sin(i),.101,.038+v*.041,.038,'!#86ddff',jet)
 s(-v*1.44,v*.52-v*v*.86+.016,.1+.036*Math.sin(i),.085,.012,.017,'!#eaffff',jet)
 }
 k.loc.parts.collar=r(1.4,1.89,.29,.093,.12,'#d98638')
 for(const y of [1.1,1.79,2.18])r(1.4,y,.29,.084,.075,'#63382a')
 b(1.4,1.85,.353,.088,.018,.023,ink).rotation.z=.35
 k.loc.parts.stream=r(.214,1.184,.85,.017,.216,'!#a6faff')
 const cloth=group('cloth')
 for(let i=-5;i<=5;i++)b(i*.032,.016*Math.cos(i),0,.038,.165,.112,i%4?'#55c4c3':cream,cloth)
 const bird=group('bird')
 for(let i=0;i<6;i++)s(-.055+i*.034,0,.015,.038,.094-i*.006,.034,i%2?gold:'#b36a1e',bird).rotation.z=.58
 s(.08,.065,.02,.075,.062,.055,gold,bird);s(.14,.05,.02,.052,.024,.032,'#eb9422',bird);s(.1,.076,.073,.012,.012,.01,ink,bird)
 for(let i=0;i<11;i++)s(.115*Math.sin(i*23),.083*Math.cos(i*4),.082,.01+i%3*.005,.012,.007,'!#fffdfa',bird)
 for(let i=0;i<46;i++)group('spray'+i).add(s(0,0,0,.016,.046,.016,'!#a6faff'))
 }else if(mode===2){
 b(0,.59,0,.74,.09,.68,wood)
 for(let a of [-1,1])for(let j of [-1,1])b(.3*a,.29,.27*j,.07,.58,.07,wood)
 b(0,.98,-.33,.75,.82,.07,'#b36730')
 const light=group('light')
 r(0,.8,0,.018,1.37,ink,light);r(0,.155,0,.08,.16,gold,light)
 for(let i=0;i<4;i++)r(0,.16+.022*i,0,.082,.008,wood,light)
 s(0,0,0,.118,.141,.118,'#c1cdd2',light)
 k.loc.parts.glow=s(0,0,0,.122,.145,.122,'!#fff7be',light)
 }else{
 b(0,-1,-2,10,10,.15,'#498e92')
 for(let d of [-1,1])b(d*4,-1,0,.11,10,5,'#39657a')
 for(let j=0;j<4;j++){
 const y=2.8-2*j
 b(0,y-.29,-1.86,8,.11,.16,wood)
 b(0,y+.25,-1.86,8,.19,.16,teal)
 for(let x of [-2,0,2]){
 b(x,y+1,-1.85,1.3,1.17,.11,ink)
 b(x,y+1,-1.76,1.18,1.04,.09,'!#ffca80')
 b(x,y+1,-1.68,.06,1.1,.13,wood)
 b(x,y+1,-1.68,1.25,.06,.13,wood)
 b(x,y+.41,-1.61,1.56,.1,.44,cream)
 }
 }
 for(let j=0;j<4;j++){b(0,2.8-j*2,0,8,.34,3,'#43405a');r(-1.5,1-j*2,0,.14,4,gold)}
 }
}))
