const {GlobalFonts,createCanvas,loadImage}=require(require('node:fs').existsSync('node_modules/@napi-rs/canvas')?'@napi-rs/canvas':'../design/node_modules/@napi-rs/canvas')
const fs=require('node:fs')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const film=new Function(fs.readFileSync('data.js','utf8')+fs.readFileSync('film.js','utf8')+';return drawFilm')()
GlobalFonts.registerFromPath('assets/fonts/ibmplexsansthai.0.ttf','P')
GlobalFonts.registerFromPath('assets/fonts/number.ttf','N')
const canvas=createCanvas(1080,1920)
const ctx=canvas.getContext('2d')
function proof(logo){
  const times=[0,1.25,6,9.55,12,17,20,23.5,30,36,40,46,52,58,63,68,74,78,83,88,93,98,104,112.96]
  const sheet=createCanvas(6*245,4*436)
  const target=sheet.getContext('2d')
  times.forEach((time,i)=>{
    film(ctx,time,logo)
    target.drawImage(canvas,(i%6)*245,Math.floor(i/6)*436,245,436)
  })
  fs.writeFileSync('review.png',sheet.toBuffer('image/png'))
}
async function movie(logo){
  const ffmpeg=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-i','assets/score-113.wav','-c:v','libx264','-threads','6','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','../Seagate-TH.mp4'],{stdio:['pipe','inherit','inherit']})
  for(let i=0;i<113*30;i++){
    film(ctx,i/30,logo)
    if(!ffmpeg.stdin.write(Buffer.from(canvas.data())))await once(ffmpeg.stdin,'drain')
    if(i%450===0)console.log(i/30)
  }
  ffmpeg.stdin.end()
  const [code]=await once(ffmpeg,'exit')
  process.exitCode=code
}
loadImage('assets/seagate.svg').then(process.argv.includes('--movie')?movie:proof)
