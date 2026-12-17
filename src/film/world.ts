import photoData from './photo.json'
import * as G from 'three'
import {objects,ceiling} from './interior'
import {defineLocation,Kit} from '../kit/location'
import {V} from '../engine/core'
const {PI,sin,cos}=Math
const navy='#1c2339',slate='#42557a',red='#d73729',cream='#fff0c6',aqua='#309493',yellow='#ffb834',copper='#a95135',white='#fffaf4'
export const WORLD:Record<string,ReturnType<typeof defineLocation>>={}
export const names='neighbor hallway lift roof fly school office game cab river dock car lunch echo memory xmas lab lobby highway field diner bed house'.split(' ')
export const outside='roof fly school river dock highway field'.split(' ')
function construct(k:Kit,key:string){
 const {b,s,r,group}=objects(k),p=k.loc.parts
 const is=(...ids:string[])=>ids.includes(key)
 const art=(text:string,x:number,y:number,z:number,w:number,h:number,fg=cream,bg=navy,parent=k.g)=>{
  const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const a=c.getContext('2d')!
  a.fillStyle=bg;a.fillRect(0,0,c.width,c.height);a.fillStyle=fg;a.textAlign='center';a.textBaseline='middle'
  a.font='900 '+Math.min(1480/text.length,c.height*.73)+'px sans-serif';a.fillText(text,512,c.height*.53,970)
  const map=new G.CanvasTexture(c);map.colorSpace=G.SRGBColorSpace
  const m=new G.Mesh(new G.PlaneGeometry(w,h),new G.MeshBasicMaterial({map}));m.position.set(x,y,z);parent.add(m);return m
 }
 function rim(x,y,z,R,c,parent=k.g,t=.015){
 const m=new G.Mesh(new G.TorusGeometry(R,t,7,36),new G.MeshBasicMaterial({color:c}));m.position.set(x,y,z);parent.add(m);return m}
 function pane(x,y,z,w,h,col){b(x,y,z,w+.12,h+.13,.1,navy);b(x,y,z+.061,w,h,.03,col);for(let d of [-1,1])b(x+w*d*.27,y,z+.095,.04,h,.045,navy);b(x,y+.16,z+.09,w,.041,.04,navy);b(x,y-h*.5,z+.1,w+.21,.075,.27,cream)}
 function plant(x,z,y=0){r(x,y+.212,z,.19,.424,copper,k.g,.235);for(let i=0;i<9;i++)s(x+sin(i*7)*.2,y+.55+.05*i,z+.16*cos(i),.072,.325,.065,i%2?'#438453':'#85b254').rotation.z=-sin(i*7)*.83}
 function couch(x,z,color){b(x,.27,z,2.6,.45,.88,color);b(x,.65,z-.41,2.7,.94,.24,color);for(let a of [-1,1]){b(x+a*1.23,.5,z,.26,.66,.98,color);b(x+a*.56,.51,z,1.08,.12,.79,cream);b(x+a*.83,.81,z-.18,.48,.47,.23,a===1?yellow:red).rotation.z=a*.24}}
 function city(){
  const skyline=group('city')
  for(let i=-13;i<=13;i++){
   const h=4+Math.abs(sin(i*57))*8,z=-15-3*cos(i*3),x=i*1.94
   const c=['#45628a','#886a82','#aa8482','#8e90a3','#477586'][Math.abs(i)%5]
   b(x,h/2-5,z,1.83,h,1.6,c,skyline);b(x,h-5,z,1.86,.14,1.68,navy,skyline)
   b(x+.32,h-4.78,z,.53,.34,.62,c,skyline)
   if(i%4===0)r(x,h-4.22,z,.033,1.7,navy,skyline)
   for(let j=0;j<9;j++)b(x,h-5.42-j*.55,z+.817,1.52,.23,.033,(i+j)%5?'#2d4962':'!#ffe297',skyline)
   for(let j=-1;j<2;j++)b(x+j*.51,h-7.5,z+.84,.075,5,.05,c,skyline)
  }
  for(let i=0;i<5;i++)s(i*4-8,6+sin(i*32)*2,-13,2.1,.34,.56,'!#ffeed8',group('cloud'+i))
 }
 function lamp(x,z){r(x,2.99,z,.018,1.78,navy);r(x,2.44,z,.3,.31,aqua,k.g,.082);s(x,2.28,z,.11,.122,.11,'!#fff7ad')}
 function shelves(x,z){
 for(let j=0;j<5;j++){b(x,.48+j*.62,z,1.54,.06,.43,copper)
 for(let i=0;i<8;i++){let h=.22+Math.abs(sin(i*81+j))*.27;const m=b(x-.61+.17*i,.52+j*.62+h*.5,z,.146,h,.28,[aqua,yellow,copper,slate,cream][(i+j)%5]);b(m.position.x,m.position.y+.065,z+.145,.094,.021,.01,cream)}
 }}
 if(outside.includes(key)){
  city()
  if(is('roof','dock','school')){
   b(0,-.195,0,22,.38,19,is('roof')?'#9d8f98':'#737487')
   for(let j=-7;j<=7;j++){b(j*1.55,.002,0,.018,.008,15,slate);b(0,.001,j*1.55,21,.009,.02,slate)}
   for(let j=-6;j<=6;j++){b(j*1.5,.5,-4,.063,1,.063,navy);b(j*1.5,.1,-4,1.49,.21,.46,slate)}
   for(let j=0;j<2;j++)b(0,.55+j*.44,-4,18,.061,.078,navy)
   if(is('roof')){
    for(let d of [-1,1]){
     b(3.5*d,.51,-2,1.6,1,1.45,'#97aeb2');for(let j=0;j<9;j++)b(3.5*d,.21+.075*j,-1.26,1.41,.042,.025,navy)
     r(3.5*d,1.07,-2,.58,.12,slate);r(3.5*d,1.15,-2,.46,.05,navy)
     b(d*.94,.009,0,.062,.012,5,cream)
    }
    for(let i=0;i<2;i++)s(-.85+i*.31,.02,.19,.115,.014,.22,'#421f2d',group('scorch'+i))
    const wheel=group('chair',.84,0,0)
    b(0,.51,0,.54,.085,.46,navy,wheel);b(0,.8,-.19,.54,.62,.086,slate,wheel)
    for(const d of [-1,1]){rim(d*.33,.38,0,.35,navy,wheel,.034).rotation.y=PI/2;rim(d*.33,.38,0,.3,cream,wheel).rotation.y=PI/2
     for(let i=0;i<7;i++)b(d*.33,.38,0,.015,.64,.012,'#adbdd4',wheel).rotation.x=i*PI/7
     b(d*.29,.72,0,.073,.055,.48,navy,wheel);b(d*.26,.62,-.21,.035,1,.04,cream,wheel);b(d*.16,.17,.39,.28,.046,.19,navy,wheel)}
   }
   if(is('school')){
    b(0,1.7,-1.56,12,4,.27,'#ac5838');for(let j=-2;j<=2;j++)pane(j*2.06,1.75,-1.38,1.77,2.56,'!#fce4a7')
    const g=group('blinds');for(let j=0;j<17;j++)b(0,3.14-j*.16,-1.23,5,.146,.046,j%2?cream:'#d9924b',g)
    art('MATH   •   09:00',0,3.46,-1.35,2.18,.38)
   }
  }
  if(is('fly','river')){
   const sea=group('sea');b(0,-.14,0,90,.23,80,'#147e99',sea)
   for(let j=0;j<85;j++)b(14*sin(j*77),.01,-13+18*Math.abs(sin(j*7)),1.34+.61*cos(j),.013,.054,j%4?'!#68dada':'!#e3f3df',sea)
   for(let j=0;j<3;j++){b(j*6-6,.7,-9,.39,3.6,.4,copper);b(j*6-6,2.5,-9,1.1,.32,.46,navy)}
   b(0,.71,-9,23,.19,.96,navy)
   const ship=group('ship')
   b(0,.36,0,3.44,.71,1.52,navy,ship);b(0,.72,0,3.5,.18,1.6,red,ship)
   b(-.22,1.17,0,2.24,.85,1.26,cream,ship);b(-.22,1.64,0,2.37,.12,1.4,yellow,ship)
   for(let j=0;j<5;j++)b(-1.07+j*.42,1.32,.65,.33,.32,.04,aqua,ship)
   r(-1.25,1.81,0,.19,.65,red,ship);r(-1.25,2.14,0,.205,.11,navy,ship)
   rim(.65,.92,.84,.188,red,ship,.04)
   if(is('river')){
    for(let j=0;j<34;j++)rim(0,0,0,.016+j%5*.012,'#86edf5',group('bubble'+j),.006)
    b(0,0,-7,55,22,.2,'!#155475',group('deep'))
   }
  }
  if(is('fly')){
   const heli=group('heli')
   s(0,0,0,1.08,.62,.66,slate,heli);s(.53,.06,.05,.62,.47,.63,'#8dd6ea',heli);b(-1.56,.12,0,1.63,.2,.23,navy,heli);b(-2.33,.29,0,.33,.83,.12,yellow,heli)
   for(const d of [-1,1]){b(0,-.74,d*.46,2,.05,.045,navy,heli);b(0,-.5,d*.46,.07,.5,.06,navy,heli)}
   r(0,.75,0,.076,.35,navy,heli);p.rotor=b(0,.89,0,5.6,.035,.15,navy,heli)
   const monument=group('liberty')
   b(0,.52,0,1.34,1.04,1.28,'#c19375',monument);r(0,2.1,0,.53,2.2,'#479e87',monument,.29);s(0,3.44,0,.26,.33,.26,'#73bb99',monument)
   r(.39,3.67,0,.102,1.35,'#46937d',monument).rotation.z=-.31;s(.58,4.42,0,.123,.23,.12,yellow,monument)
   for(let i=-3;i<=3;i++)r(.28*sin(i*.42),3.43+.28*cos(i*.42),0,.08,.47,aqua,monument,.01).rotation.z=-i*.42
  }
 }else{
  ceiling(k,3.78,10.4,14,is('lab','echo','lift')?'#bbd9e4':'#f2d19e',is('lab','lift')?slate:copper)
  const cold=is('lab','echo','lift','office','lobby','cab','car')
  b(0,1.92,-3.5,12,4.2,.16,cold?'#5c8293':'#d59263')
  for(let j=-13;j<14;j++)b(j*.4,1.82,-3.405,.022,3.79,.044,cold?slate:copper)
  for(let d of [-1,1]){b(d*5,1.92,0,.15,4.1,14,cold?'#456378':'#b87359');b(0,.17,-3.29,10,.31,.13,navy);lamp(2.74*d,-.6)}
  for(let j=-7;j<15;j++)b(0,-.063,j*.5,11,.126,.495,cold?(j%2?'#688699':'#7a93a0'):(j%2?'#ad6143':'#99513a'))
  if(!is('lab','lift','echo','cab','car')){
   pane(0,2,-3.31,3.1,2.29,is('bed')?'!#405181':'!#ffe0ad')
   for(let j=0;j<6;j++)b(0,3.07-j*.133,-3.11,3.18,.061,.108,cream)
   shelves(-3,-3);plant(1.92,-2);plant(-1.94,-1.88)
  }
 }
 details(k,key,art,rim,couch,pane)
}
function details(k:Kit,key:string,art:any,rim:any,couch:any,pane:any){
 const {b,s,r,group}=objects(k),p=k.loc.parts,is=(...ids:string[])=>ids.includes(key)
 if(is('neighbor','game','house','xmas','memory','bed')){
  couch(-.54,-1.6,is('game')?slate:'#317776');b(0,.01,0,4.5,.018,2.64,'#89393b')
  for(let a of [-1,1])for(let i=0;i<3;i++)b(0,.023,(1.27-i*.044)*a,4.5,.007,.019,yellow)
  if(is('house')){r(0,3.34,.31,.018,1,navy);s(0,2.79,.31,.108,.15,.108,'!#ffe376')}
  const chair=group('seat')
  b(0,.48,0,.78,.09,.62,copper,chair);b(0,.95,-.26,.73,.92,.092,copper,chair)
  for(let i of [-1,1])for(let j of [-1,1])b(.31*i,.22,.22*j,.069,.49,.069,copper,chair)
  if(is('game')){art('CONTINUE?   09',0,2.28,-2.98,2.58,1.44,'#7cebb8','#22224f');k.prop('furn_laptop',.39,.34,.7,-.5,{y:.58})}
  if(is('bed')){b(0,.29,0,3.48,.56,1.63,navy);b(0,.622,0,3.54,.19,1.67,cream);s(-1.24,.776,0,.44,.149,.65,white);b(.45,.785,0,2.61,.174,1.7,slate);for(let j=0;j<11;j++)b(.45,.88,-.75+j*.15,2.61,.01,.018,cream)}
 }
 if(is('hallway','house','lobby','office','lift','echo')){
  for(const side of [-1,1]){const door=group('door'+side);b(0,1.51,0,1.36,3.02,.12,is('lift','echo')?'#93b1c1':navy,door);b(side*.58,1.5,.08,.033,2.92,.04,yellow,door);b(side*-.54,1.32,.11,.04,.51,.054,yellow,door)}
  art(is('lift','echo')?'▼  42':'PH   7',0,3.28,-2.89,1.25,.32)
  for(let i=0;i<9;i++)s(1.58+i%3*.14,1.42+Math.floor(i/3)*.133,-2.95,.044,.044,.011,i===4?'!#ffc441':cream)
  if(is('hallway')){for(let j=0;j<7;j++)b(-1.88+.13*sin(j),1.84+.06*j,-3.04,.025,.22,.042,navy).rotation.z=cos(j)}
  if(is('lobby')){
   const spinner=group('spinner')
   for(let i=0;i<4;i++){const arm=new G.Group();spinner.add(arm);arm.rotation.y=i*PI/2
   b(1,1.61,0,.072,3.22,.072,yellow,arm);for(let y of [.16,1.02,2.95])b(.5,y,0,1,.06,.082,yellow,arm)
   const glass=b(.5,1.56,0,.98,2.97,.034,'!#9adefe',arm);glass.material.transparent=true;glass.material.opacity=.17;glass.castShadow=false}
   r(0,3.21,0,1.27,.15,navy);r(0,.01,0,1.27,.027,slate)
  }
 }
 if(is('lunch','office','diner')){
  for(let side of [-1,1]){
   const table=group('desk'+side,side*.91,0,.81)
   b(0,.88,0,1.825,.122,1.06,'#ba693a',table);b(0,.952,0,1.82,.02,1.04,'#e9a95e',table)
   for(let j of [-1,1])b(side*.76,.43,.37*j,.1,.87,.1,navy,table)
   r(0,.994,0,.267,.048,cream,table)
   if(is('lunch')){for(let j=0;j<9;j++){const m=rim(.049*sin(j),1.035+j*.011,.047*cos(j),.17-j*.009,j%2?yellow:'#df7023',table,.014);m.rotation.x=1.57+.08*sin(j)}
   for(let j=0;j<4;j++)s(.09*sin(j*2),1.131,.11*cos(j*2),.052,.04,.055,'#99311c',table)}
  }
  const milk=group('milk',.38,1,.83)
  r(0,.167,0,.094,.338,'#fffbe0',milk);r(0,.37,0,.094,.072,cream,milk,.049);r(0,.421,0,.05,.065,red,milk)
  art('JUNE  08',0,.197,.097,.181,.081,navy,'#fff3bd',milk)
  const fork=group('fork');b(0,0,0,.023,.21,.022,slate,fork);for(let i=-1;i<=1;i++)b(i*.017,.14,0,.008,.094,.012,cream,fork)
  if(is('diner')){art('OPEN   24H',0,2.81,-2.96,1.88,.45,'#ffbc43','#a22927');couch(0,-1.18,red)}
 }
 if(is('xmas','memory','house')){
  const tree=group('tree',1.76,0,-1.29);r(0,.35,0,.17,.67,copper,tree)
  for(let j=0;j<5;j++)r(0,.72+j*.43,0,.94-j*.13,1.14,j%2?'#35865b':'#156347',tree,.025)
  for(let i=0;i<35;i++){const a=i*2.41,d=.92-i*.018;s(d*sin(a),.47+i*.065,d*cos(a),.062,.067,.063,['!#ffe769',red,'!#fffed3'][i%3],tree)}
  for(let j=0;j<4;j++)b(0,3.02,0,.08,.5,.08,'!#ffdb37',tree).rotation.z=j*PI/4
  for(let j=0;j<4;j++){let x=1.02+j*.43;b(x,.176,-.56,.397,.35,.39,j%2?red:aqua);b(x,.182,-.56,.062,.366,.413,yellow)}
  const toy=group('toy')
  b(0,.119,0,.53,.136,.251,red,toy);b(-.025,.221,0,.286,.128,.208,red,toy);b(0,.226,.109,.222,.08,.01,'!#9aeaf2',toy)
  for(let d of [-1,1])for(let j of [-1,1]){r(d*.166,.079,j*.135,.078,.056,navy,toy).rotation.x=PI/2;r(d*.166,.079,j*.167,.036,.013,cream,toy).rotation.x=PI/2}
  const gift=group('gift')
  b(0,0,0,.71,.32,.47,'#c99259',gift);b(0,.166,0,.111,.022,.475,cream,gift);art('↑   FRAGILE',0,.04,.241,.42,.125,navy,'#fdd791',gift)
  const photo=group('photo');b(0,0,0,.45,.32,.011,cream,photo);art('HE ASKED TO GO AGAIN',0,.002,.011,.427,.22,'#1e498a','#fff1cf',photo)
  const print=new G.TextureLoader().load(photoData.src);print.colorSpace=G.SRGBColorSpace
  const front=new G.Mesh(new G.PlaneGeometry(.425,.24),new G.MeshBasicMaterial({map:print}))
  front.rotation.y=PI;front.position.set(0,.02,-.008);photo.add(front)
  const bat=group('batteries');for(let i of [-1,1]){r(.044*i,0,0,.036,.205,navy,bat);r(.044*i,.077,0,.037,.052,yellow,bat);r(.044*i,.11,0,.014,.012,cream,bat)}
 }
 if(is('river','dock','xmas','memory')){
  if(is('xmas'))for(const d of [-1,1]){s(.53*d,.18,-.13,.46,.24,.44,slate);s(.53*d,.29,-.13,.439,.118,.43,red)}
  const dog=group('dog')
  s(0,.37,0,.39,.21,.196,'#dc8a34',dog);s(.28,.584,0,.224,.222,.208,'#efa747',dog);s(.386,.532,.103,.149,.108,.149,'#ffe4a4',dog);s(.47,.57,.193,.06,.044,.052,navy,dog)
  for(let j of [-1,1]){s(.2,.567,j*.202,.088,.155,.06,copper,dog);s(.398,.654,.027+j*.1,.025,.031,.028,navy,dog)
  for(let d of [-1,1])b(.238*d,.173,.11*j,.089,.31,.085,'#e09639',dog)}
  p.tail=s(-.407,.52,0,.234,.069,.073,'#f6ba54',dog)
 }
 if(is('car','cab')){
  pane(0,1.58,-1.08,4,1.65,is('cab')?'!#31a5b0':'!#ffcd84')
  b(0,2.42,0,5,.19,4,navy);b(0,.49,.8,4,.44,.43,navy)
  for(let d of [-1,1]){b(d*.81,.84,-.51,1.07,1.6,.24,slate);b(d*.81,1.77,-.52,.64,.47,.25,navy);b(d*1.97,1,0,.21,2.8,3,slate)}
  rim(-.8,1.08,.56,.28,navy,k.g,.034);b(-.8,1.08,.56,.46,.083,.04,navy)
  p.level=b(0,0,0,4.5,.21,2,'#2398aa')
 }
 if(is('highway','river','field','dock')){
  const car=group('auto')
  b(0,.62,0,3.97,.73,1.73,is('river')?red:navy,car);b(0,1.24,0,2.19,.66,1.55,slate,car)
  b(0,1.58,0,2.26,.09,1.59,navy,car)
  for(let j of [-1,1]){
   for(let d of [-1,1]){s(1.29*d,.436,j*.851,.43,.43,.128,'#171524',car);s(1.29*d,.436,j*.949,.227,.227,.06,cream,car);b(d*.524,1.242,j*.789,.961,.49,.024,'!#79c0cd',car);b(1.989*d,.77,j*.53,.058,.198,.38,'!#ffe6ac',car)}
  }
  p.bumper=b(2.015,.451,0,.15,.131,1.81,cream,car)
  if(is('highway')){
   b(0,-.15,0,50,.28,16,slate);for(let j=-12;j<=12;j++)b(j*2,.006,1.6,1,.02,.06,cream)
   const scraps=group('scraps')
   art('CRUNCH!',0,0,0,.58,.19,'#a52a22','#ffe05a',scraps)
   for(let j=0;j<18;j++)b(0,0,0,.16+j%3*.06,.077,.017,j%2?yellow:red,group('bit'+j))
   const sign=group('board')
   art('SUPER  CRUNCH',0,0,0,4.8,1.98,'#a52a22','#ffe05a',sign)
   b(0,-1.8,-.17,.19,2,.19,navy,sign)
   b(0,1.38,-6,13,4.8,.54,slate);b(0,1.38,-5.71,5.2,3.5,.08,'!#15172c')
   art('↓    TUNNEL    ↓',0,3.39,-5.6,3.4,.5,cream,'#156759')
  }
  if(is('dock')){
   const med=group('med',-2,0,-2.4)
   b(0,1.29,0,4.4,1.96,1.66,white,med);b(0,.85,.84,4.4,.17,.03,red,med)
   b(1.44,1.62,.846,1.08,.68,.045,slate,med);b(-1,1.56,.866,.62,.176,.03,red,med);b(-1,1.56,.89,.18,.63,.03,red,med)
   for(let d of [-1,1]){s(d*1.32,.44,.704,.4,.4,.266,navy,med);b(d*1.2,2.32,0,.6,.178,.34,'!#fe4348',med)}
  }
 }
 if(is('field')){
  b(0,-.14,0,55,.28,29,'#6b9d4a');for(let j=-9;j<=9;j++)b(j*1.7,.004,0,.83,.006,24,'#71a75a')
  b(0,.018,0,4.66,.015,4.66,'#c67e49').rotation.y=.785;b(0,.033,0,3.91,.012,3.91,'#7ba548').rotation.y=.785
  for(let j=0;j<4;j++)p['base'+j]=b(2.94*sin(j*PI/2),.065,2.94*cos(j*PI/2),.37,.07,.37,white)
  for(let j=-9;j<=9;j++){b(j,1,-6,.058,2,.052,slate);for(let h of [-1,1])b(j,1,-6,.017,2.22,.018,cream).rotation.z=h*.46}
  b(0,2,-6,19,.104,.12,yellow)
  for(let d of [-1,1]){r(d*4,2.57,-5,.075,5.14,slate);for(let j=-2;j<=2;j++)s(d*4+.21*j,5,-5,.094,.153,.12,'!#fff9cc')}
  b(0,1.22,-9,8,2.4,2.5,copper);b(0,2.6,-9,8.4,.29,2.73,red)
  art('★   DINER   ★',0,3.19,-7.61,3.71,.98,cream,'#b53032')
  for(let j=-3;j<=3;j++)pane(j*1.06,1.71,-7.67,.965,1.22,'!#ffda96')
  const spray=group('sprinkler');r(0,.15,0,.055,.3,slate,spray);r(0,.31,0,.09,.08,red,spray)
  for(let i=0;i<48;i++)s(0,0,0,.022,.039,.021,'!#bdfaff',group('drop'+i))
  for(let i=0;i<28;i++)b(0,0,0,.055,.11,.021,'!#fff4bd',group('glass'+i))
 }
 if(is('lab')){
  b(0,1.68,-3.25,8.8,3.2,.09,'#1b4051')
  for(let j=-4;j<=4;j++){b(j,1.8,-1.2,.062,3.6,.1,slate);b(j,3.52,-2,.773,.069,1.2,'!#cefbff')}
  for(let y of [.4,2.43])b(0,y,-1.2,9,.068,.1,navy)
  for(let i=0;i<12;i++){const x=i*.55-3.04;s(x,1.29,-2,.208,.463,.14,white);s(x,1.82,-2,.141,.18,.154,i%2?'#e6a87e':'#b6745a');b(x,1.838,-1.86,.233,.061,.02,navy);b(x,1.43,-1.85,.042,.23,.03,slate)}
  b(0,1.1,-1.44,8,.226,.454,slate)
  art('OBSERVATION   /   07',0,2.89,-1.13,3.5,.51,white,navy)
 }
 const slatePad=group('pad');b(0,0,0,.354,.476,.029,navy,slatePad);b(0,0,.017,.31,.41,.008,'!#9adeda',slatePad)
 for(let i=0;i<5;i++)b(-.01,.14-i*.061,.026,.23-.014*i,.016,.008,slate,slatePad)
 const phone=group('phone');b(0,0,0,.11,.238,.017,navy,phone);b(0,0,.013,.098,.21,.008,'!#81c7da',phone)
 if(is('echo','lunch')){
  art(is('lunch')?"IT'S SAFE.":"MOM",0,.043,.016,.092,.043,white,'#217e75',phone)
  art(is('lunch')?"COME GET ME.":"555-0197",0,.001,.016,.092,.041,white,'#217e75',phone)
  for(let j=0;j<3;j++)for(let n=0;n<6;n++)b((n-2.5)*.014,-.044-j*.018,.016,.012,.015,.002,white,phone)
 }
 const cup=group('coffee');r(0,0,0,.066,.214,cream,cup,.087);r(0,.11,0,.09,.03,navy,cup)
 for(let d of [-1,1]){
 const duck=group('duck'+d);s(0,0,0,.092,.061,.055,yellow,duck);s(d*.046,.065,0,.044,.048,.042,yellow,duck);s(.067*d,.075,.035,.009,.01,.01,navy,duck);s(.096*d,.052,0,.031,.012,.025,red,duck)}
}
names.forEach((id,i)=>WORLD[id]=defineLocation('apt_'+id,[1300+60*i,0,0],k=>construct(k,id)))
