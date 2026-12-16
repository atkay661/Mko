const fs=require('fs'),{spawn}=require('child_process'),{once}=require('events')
const {chromium}=require('playwright-core')
;(async()=>{
 const full=process.argv[2]==='minute'
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:false,args:['--ignore-gpu-blocklist','--use-gl=angle','--use-angle=gl','--enable-webgl','--disable-dev-shm-usage']})
 try{
 const page=await browser.newPage()
 page.on('console',m=>{if(m.type()!=='warning')console.log(m.text().slice(0,350))})
 page.on('pageerror',e=>console.log(e.message))
 await page.goto('http://127.0.0.1:8123/')
 await page.addScriptTag({url:'/batch.js'})
 await page.evaluate(()=>window.ready)
 const frames=full?Array.from({length:2400},(_,i)=>i):require('./frames.json').frames
 fs.mkdirSync('samples',{recursive:true})
 const enc=full&&spawn('ffmpeg','-loglevel error -y -f image2pipe -framerate 40 -vcodec mjpeg -i pipe:0 -c:v libx264 -preset veryfast -threads 2 -crf 16 -pix_fmt yuv420p -movflags +faststart preview.mp4'.split(' '),{stdio:['pipe','inherit','inherit']})
 const exit=enc&&once(enc,'exit')
 for(const f of frames){
  const data=Buffer.from(await page.evaluate(f=>window.capture(f),f),'base64')
  if(!full||f%40===0)console.log(new Date(),f,data.length)
  if(!full)fs.writeFileSync('samples/'+String(f).padStart(4,'0')+'.jpeg',data)
  else if(!enc.stdin.write(data))await once(enc.stdin,'drain')
 }
 if(enc){enc.stdin.end();if((await exit)[0]!==0)throw Error('encoder failed')}
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
