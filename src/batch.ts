import './film/cast'
import {Stage} from './engine/stage'
import {loadAll} from './kit/models'
import {renderFrame} from './shots'
const canvas=()=>{let el=document.createElement('canvas');el.width=1920;el.height=1080;return el}
const gl=canvas(),ov=canvas(),out=canvas(),ctx=out.getContext('2d',{willReadFrequently:true})!
;(window as any).ready=loadAll().then(a=>{
 const stage=new Stage(gl,ov,a)
 const g=stage.pipe.renderer.getContext()
 console.log(g.getParameter(g.getExtension('WEBGL_debug_renderer_info')!.UNMASKED_RENDERER_WEBGL))
 const shade=ctx.createRadialGradient(960,540,410,960,540,1130)
 shade.addColorStop(0,'rgba(23,5,38,0)');shade.addColorStop(1,'rgba(25,9,37,.26)')
 ;(window as any).capture=(f:number)=>{
  const T=f/40
  ov.width=1920
  renderFrame(stage,T,'')
  if(g.isContextLost())throw Error('Lost GL context')
  ctx.drawImage(gl,0,0)
  ctx.fillStyle=shade;ctx.fillRect(0,0,1920,1080)
  ctx.drawImage(ov,0,0)
  for (const t of [22.5,48.24,53.02]){
   const a=Math.max(0,1-Math.abs(T-t)*7)
   if(a){ctx.fillStyle='rgba(255,242,209,'+a*.85+')';ctx.fillRect(0,0,1920,1080)}
  }
  return out.toDataURL('image/jpeg',.96).split(',')[1]
 }
})
