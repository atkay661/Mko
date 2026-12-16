import {HEAD_DESIGNS} from '../engine/heads'
import {LOOKS} from '../engine/char'
import {defineHead,defineLook,restyleHero} from '../kit/cast'
const child=LOOKS.kidA
defineLook('son',{...child,backpack:undefined,design:defineHead({...HEAD_DESIGNS.kidA,key:'ash',chin:.002,cheekbone:.003}),hair:'#68392b',face:{...child.face,iris:'#227387'},outfit:{...child.outfit,topA:'#e78427',topB:'#fff1c1',topC:'#783522'}})
defineLook('before',{...LOOKS.you,outfit:{...LOOKS.you.outfit,topA:'#e51e28',topB:'#ffce9d'}})
restyleHero({top:'#e51e28',outfit:{...LOOKS.you.outfit,top:'hoodie',topA:'#e51e28',topB:'#fff1cd',topC:'#a40d20',hood:'draped',botA:'#172848',shoeA:'#bb3535',bands:'#e7ac39'}})
const tenant=LOOKS.teen
defineLook('tenant',{...tenant,design:defineHead({...HEAD_DESIGNS.adultM,key:'downstairs',chin:.005,hair:{style:'crop'}}),skin:'#ba7552',hair:'#2d1c28',outfit:{...child.outfit,topA:'#7556a8',topB:'#ffc764'}})
