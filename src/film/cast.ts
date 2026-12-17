import {HEAD_DESIGNS} from '../engine/heads'
import {LOOKS} from '../engine/char'
import {defineHead,defineLook,restyleHero} from '../kit/cast'
const child=LOOKS.kidA
defineLook('son',{...child,backpack:undefined,design:defineHead({...HEAD_DESIGNS.kidA,key:'ash',chin:.002,cheekbone:.003}),hair:'#68392b',face:{...child.face,iris:'#227387'},outfit:{...child.outfit,topA:'#e78427',topB:'#fff1c1',topC:'#783522'}})
defineLook('before',{...LOOKS.you,outfit:{...LOOKS.you.outfit,topA:'#e51e28',topB:'#ffce9d'}})
restyleHero({top:'#e51e28',outfit:{...LOOKS.you.outfit,top:'hoodie',topA:'#e51e28',topB:'#fff1cd',topC:'#a40d20',hood:'draped',botA:'#172848',shoeA:'#bb3535',bands:'#e7ac39'}})
const tenant=LOOKS.teen
defineLook('tenant',{...tenant,design:defineHead({...HEAD_DESIGNS.adultM,key:'downstairs',chin:.005,hair:{style:'crop'}}),skin:'#ba7552',hair:'#2d1c28',outfit:{...child.outfit,topA:'#7556a8',topB:'#ffc764'}})

// Each role has an independent rig so actors can share a shot.
for (const [id,base,coat,hair,skin] of [
 ['aide','crowd3','#8f315a','#ad4a25','#ffd7b7'],['mother','crowd3','#198778','#4b2232','#d99468'],
 ['oliver','kidB','#ce2428','#784723','#e8ae80'],['school','crowd1','#386397','#3a2421','#e0a272'],
 ['captain','crowd2','#124270','#392c34','#956045'],['daughter','kidC','#ef9626','#391d21','#d49670'],
 ['driver','crowd1','#242237','#241d24','#c48161'],['father','crowd1','#285569','#813922','#e7a073'],
 ['nurse','crowd3','#edf3fd','#674250','#fdc6a0'],['doctor','crowd1','#f7ffff','#969297','#dbad87'],
 ['little','kidA','#279393','#512b24','#e0a072'],['patient','kidA','#f2f4ff','#eac354','#f3bd91'],
 ['courier','crowd2','#ed8523','#241825','#a36743'],['witness','crowd4','#9157a4','#543125','#efba9d'],
 ['mom','crowd3','#da723c','#693127','#ffd3ab'],['pilot','crowd2','#38574e','#392428','#a26245']
]){
 const look=LOOKS[base]
 const key=look.design!
 const desc=HEAD_DESIGNS[key]
 defineLook(id,{...look,design:defineHead({...desc,key:'film_'+id,chin:base.includes('kid')?.001:.003,cheekbone:.001+id.length*.00015}),
  skin,skinShade:'#97543d',hair,alts:undefined,backpack:undefined,scarf:undefined,hat:id==='captain'||id==='courier'?{kind:'cap',A:coat,B:'#f8df9a'}:undefined,
  face:{...look.face,brow:hair,iris:id==='patient'?'#439ac9':'#402539'},
  outfit:{...look.outfit,top:id==='patient'?'tee':'hoodie',topA:coat,topB:id==='oliver'?'#ffcd39':'#f7eacb',hood:false,stripes:id==='oliver'?1:0,bottom:'pants',botA:id==='patient'?'#e3ebf5':'#243048',shoes:'sneaker',shoeA:id==='patient'?'#ced6dd':'#3a3236'}})
}
defineLook('shadow',{...LOOKS.you,face:{iris:'#861127'},outfit:{...LOOKS.you.outfit,topA:'#621129'}})
