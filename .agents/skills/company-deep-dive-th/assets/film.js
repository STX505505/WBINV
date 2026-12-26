// Shared by HyperFrames and Node. Paint geometry from the absolute frame only.
const colors = {ink:'#202038', paper:'#fff5d9', gold:'#ffcc36', signal:'#eb493b',
  accent:'#087764', sky:'#9ee3db'}
function drawFilm(g,seconds,logo) {
  const frame=Math.min(EP.seconds*30-1,Math.max(0,Math.floor(seconds*30+1e-6)))
  const i=shots.findLastIndex(s=>s.start<=frame), shot=shots[i]
  const t=(frame-shot.start)/30, duration=((shots[i+1]?.start ?? EP.seconds*30)-shot.start)/30
  const {ink,paper,gold,signal,accent,sky}=colors
  function step(start,len){
    const x=Math.max(0,Math.min(1,(t-start)/len))
    return x*x*(3-2*x)
  }
  function group(x,y,scale,angle,paint){
    g.save()
    g.translate(x,y)
    g.rotate(angle)
    g.scale(scale,scale)
    paint()
    g.restore()
  }
  function rect(x,y,w,h,c,r=0){
    g.beginPath()
    g.roundRect(x,y,w,h,r)
    g.fillStyle=c
    g.fill()
  }
  function dot(x,y,r,c){
    g.beginPath()
    g.arc(x,y,r,0,2*Math.PI)
    g.fillStyle=c
    g.fill()
  }
  function label(s,y,size,c=ink,x=540,w=864,font='P'){
    g.font=size+'px '+font
    g.textAlign='center'
    g.fillStyle=c
    g.fillText(s,x,y,w)
  }
  function parcel(x,y){
    group(x,y,1,0,()=>{
      rect(-152,-184,304,184,ink,13)
      rect(-142,-174,284,164,'#de8956',6)
      rect(-27,-174,54,164,gold)
      rect(-118,-138,77,55,paper,3)
      for(let a=-108;a<-54;a+=8)rect(a,-128,4,32,ink)
    })
  }
  const scenes={
    parcel(){
      rect(0,0,1080,1920,sky)
      const u=step(0,duration*.86), x=196+510*u
      rect(0,1040,1080,125,ink)
      for(let j=0;j<9;j++){
        const a=68+j*126
        dot(a,1101,49,paper)
        dot(a+30*Math.cos(x/49),1101+30*Math.sin(x/49),10,ink)
      }
      parcel(x,1040-238*(1-step(0,duration*.3)))
    },
    route(){
      rect(0,0,1080,1920,paper)
      rect(0,1040,1080,880,accent)
      rect(590,586,360,454,ink,20)
      rect(604,600,332,440,signal,14)
      dot(861,797,25,gold)
      parcel(706+60*step(0,duration*.45),1040)
    }
  }
  g.save()
  scenes[shot.scene]()
  shot.title.forEach((s,j)=>label(s,290+j*130,j?104:86,j?(shot.highlight||accent):(shot.textColor||ink)))
  shot.caption.forEach((s,j)=>{
    const y=1370+j*88
    g.font='56px P'
    const w=Math.min(g.measureText(s).width+60,890)
    rect(540-w/2,y-68,w,90,ink,16)
    label(s,y,56,j?gold:paper,540,w-40)
  })
  if(shot.evidence)label(facts[shot.evidence].source,1540,34,shot.sourceColor||shot.textColor||ink)
  rect(63,65,280,100,EP.logoBacking||'#ffffff',20)
  if(logo){
    const k=Math.min(238/logo.width,68/logo.height)
    g.drawImage(logo,203-logo.width*k/2,115-logo.height*k/2,logo.width*k,logo.height*k)
  }else label(EP.company,130,43,ink,203,242)
  if(EP.draft)label('ตัวอย่างการเคลื่อนไหว',133,36,ink,725,470)
  g.restore()
}
