const fs = require('node:fs')
const {execFileSync,spawn} = require('node:child_process')
const {once} = require('node:events')
const {Readable} = require('node:stream')
const {pipeline} = require('node:stream/promises')
const assert = require('node:assert/strict')
process.chdir(__dirname)
const read = name=>fs.readFileSync(name,'utf8')
const src = ['data.js','episode.js','film.js'].map(read).join('\n')
const {EP,shots,facts,drawFilm} = new Function(src+'\nreturn {EP,shots,facts,drawFilm}')()
const fps=30, width=1080, height=1920, frames=EP.seconds*fps
const mode=process.argv[2] || 'proof'
const file=process.argv[3] || EP.id+'.mp4'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const end=i=>shots[i+1]?.start ?? frames
const time=f=>(f/fps).toFixed(2)
const run=(cmd,args)=>execFileSync(cmd,args,{encoding:'utf8'})
const probe=name=>JSON.parse(run('ffprobe',['-v','error','-show_streams','-show_format','-of','json',name]))
assert(['proof','--movie','--verify'].includes(mode),'Use node render.cjs [--movie|--verify] [version.mp4]')
assert(/^[a-z0-9-]+$/.test(EP.id) && /^[a-z0-9_-]+\.mp4$/i.test(file),'Use a simple file name inside the episode')
assert(Number.isInteger(frames) && frames>0 && shots[0]?.start===0,'Timeline must start at frame 0')
for(const [i,s] of shots.entries()){
  assert(Number.isInteger(s.start) && s.start<end(i),'Invalid start frame at shot '+i)
  assert(s.scene && s.action && s.handoff && s.title.length<=2 && s.caption.length<=2,'Incomplete shot '+i)
  if(s.evidence){
    const fact=facts[s.evidence]
    assert(fact?.source,'Unknown evidence at shot '+i)
    if(fact.url)assert(/^https?:\/\//.test(fact.url),'Invalid URL at shot '+i)
  }
}
for(const asset of [EP.logo,EP.score].filter(Boolean)){
  assert(/^assets\/[a-z0-9_./-]+$/i.test(asset) && !asset.includes('..'),'Use local media under assets/')
  fs.accessSync(asset)
}
const samples=[...new Set([0,...shots.flatMap((s,i)=>[s.start,Math.floor((s.start+end(i))/2),end(i)-1]),frames-1])].sort((a,b)=>a-b)
function composition(){
  const timing='data-start="0" data-duration="'+EP.seconds+'"'
  const audio=EP.score?'<audio class="clip" id="score" '+timing+' data-track-index="1" src="'+EP.score+'"></audio>':''
  return `<!doctype html>
<html lang="th"><head><meta charset="utf-8"><title>${escape(EP.company)}</title>
<style>
@font-face{font-family:P;src:url(assets/fonts/ibmplexsansthai.0.ttf)}
@font-face{font-family:N;src:url(assets/fonts/number.ttf)}
body{margin:0}canvas{display:block}
</style></head><body>
<main data-composition-id="${EP.id}" data-width="1080" data-height="1920" ${timing} data-fps="30">
<canvas id="story" class="clip" ${timing} data-track-kind="graphics" data-track-index="0" data-layout-allow-overflow width="1080" height="1920"></canvas>
${audio}
</main>
<script src="assets/gsap.min.js"></script><script src="data.js"></script>
<script src="episode.js"></script><script src="film.js"></script>
<script>
const ctx=document.querySelector('canvas').getContext('2d'), state={seconds:0}, logo=EP.logo?new Image():null
if(logo)logo.src=EP.logo
let ready=false
function paint(){if(ready)drawFilm(ctx,state.seconds,logo)}
Promise.all([logo?.decode(),document.fonts.load('86px P'),document.fonts.load('80px N')]).then(()=>{ready=true;paint()})
const tl=gsap.timeline({paused:true})
tl.to(state,{seconds:EP.seconds,duration:EP.seconds,ease:'none',onUpdate:paint})
window.__timelines={"${EP.id}":tl}
</script></body></html>`
}
function verify(){
  const meta=probe(file), video=meta.streams.find(x=>x.codec_type==='video'),audio=meta.streams.find(x=>x.codec_type==='audio')
  assert(video && video.width===width && video.height===height && video.codec_name==='h264')
  assert(+video.nb_frames===frames && video.avg_frame_rate==='30/1' && Math.abs(+video.duration-EP.seconds)<.04)
  if(EP.score){
    assert(audio && audio.codec_name==='aac' && +audio.sample_rate===48000 && audio.channels===2 && Math.abs(+audio.duration-EP.seconds)<.06)
    execFileSync('ffmpeg',['-hide_banner','-nostats','-i',file,'-map','0:a:0','-af','ebur128=peak=true:framelog=verbose','-f','null','-'],{stdio:'inherit'})
  } else assert(!audio)
  const select=samples.map(f=>'eq(n,'+f+')').join('+')
  run('ffmpeg',['-v','error','-xerror','-y','-i',file,'-vf',"select='"+select+"',scale=234:416,tile=6x"+Math.ceil(samples.length/6),'-frames:v','1','proof-final.png'])
  console.log(file,frames,'frames verified. Inspect proof-final.png in chronological order.')
}
async function main(){
  if(mode==='--verify')return verify()
  let canvasLib
  try {canvasLib=require('@napi-rs/canvas')} catch(e){
    if(!fs.existsSync('../design/node_modules/@napi-rs/canvas'))throw e
    canvasLib=require('../design/node_modules/@napi-rs/canvas')
  }
  const {GlobalFonts,createCanvas,loadImage}=canvasLib
  assert(GlobalFonts.registerFromPath('assets/fonts/ibmplexsansthai.0.ttf','P'))
  assert(GlobalFonts.registerFromPath('assets/fonts/number.ttf','N'))
  const canvas=createCanvas(width,height), ctx=canvas.getContext('2d')
  const logo=EP.logo?await loadImage(EP.logo):null
  const draw=f=>drawFilm(ctx,f/fps,logo)
  fs.writeFileSync('index.html',composition())
  if(mode==='proof'){
    const sheet=createCanvas(6*234,416*Math.ceil(samples.length/6)), grid=sheet.getContext('2d')
    samples.forEach((f,i)=>{
      draw(f)
      grid.drawImage(canvas,i%6*234,Math.floor(i/6)*416,234,416)
    })
    fs.writeFileSync('review.png',sheet.toBuffer('image/png'))
    const thumb=createCanvas(360,640)
    const mid=createCanvas(1350,Math.ceil(shots.length/5)*480),mctx=mid.getContext("2d");const cards=shots.map((s,i)=>{
      const fact=facts[s.evidence]
      const f=s.proof ?? Math.floor((s.start+end(i))/2)
      assert(Number.isInteger(f) && f>=s.start && f<end(i),'Invalid proof frame in shot '+i)
      draw(f)
      mctx.drawImage(canvas,i%5*270,Math.floor(i/5)*480,270,480);thumb.getContext('2d').drawImage(canvas,0,0,360,640)
      const link=fact?.url?'<a href="'+escape(fact.url)+'">'+escape(fact.source)+'</a>':escape(fact?.source||'')
      return `<article><img alt="${escape(s.action)}" src="${thumb.toDataURL('image/png')}"><div>
<small>${time(s.start)}–${time(end(i))} s · F${s.start}–${end(i)-1} · ${escape(s.scene)}</small>
<h2>${escape(s.title.join(' '))}</h2><p>${escape(s.caption.join(' '))}</p>
<b>ภาพ</b> ${escape(s.action)}<br><b>ส่งต่อ</b> ${escape(s.handoff)}<br>
<b>เสียง</b> ${escape(s.sound||'ตามดนตรีหลัก')}<p>${link}</p></div></article>`
    })
    fs.writeFileSync('beats.png',mid.toBuffer('image/png'));fs.writeFileSync('storyboard.html',`<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(EP.company)} • Storyboard</title>
<style>body{font:17px/1.6 system-ui,sans-serif;max-width:850px;margin:auto;padding:16px;color:#202038}article{display:grid;grid-template-columns:clamp(112px,32%,234px) 1fr;gap:20px;padding:22px 0;border-top:2px solid #dde2de;break-inside:avoid}img{width:100%}h2{line-height:1.3;margin:12px 0}small,b,a{color:#087764}div{overflow-wrap:anywhere}@media(max-width:520px){article{display:block}img{max-width:220px}}</style>
<h1>${escape(EP.company)} · ${EP.seconds}s${EP.draft?' · ฉบับร่าง':''}</h1>${cards.join('\n')}</html>`)
    console.log('index.html, review.png, storyboard.html')
    return
  }
  assert(!EP.draft,'Replace the demo shots and set EP.draft to false before export')
  assert(!fs.existsSync(file),'Choose a new filename such as --movie cut-v2.mp4')
  if(EP.score)assert(Math.abs(+probe(EP.score).format.duration-EP.seconds)<.04,'Mix the score to the exact episode length')
  const sound=EP.score?['-i',EP.score,'-map','0:v','-map','1:a:0','-c:a','aac','-ar','48000','-ac','2','-b:a','192k']:['-an']
  const enc=spawn('ffmpeg',['-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-',...sound,'-c:v','libx264','-threads','6','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',file],{stdio:['pipe','inherit','inherit']})
  function* pixels(){
    for(let f=0;f<frames;f++){
      draw(f)
      yield Buffer.from(canvas.data())
    }
  }
  const [[code]]=await Promise.all([once(enc,'close'),pipeline(Readable.from(pixels()),enc.stdin)])
  assert.equal(code,0,'FFmpeg export failed')
  verify()
}
main().catch(err=>{console.error(err);process.exitCode=1})
