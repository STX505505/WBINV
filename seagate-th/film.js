function drawFilm(g,seconds,logo) {
  let t=seconds
  const ink='#202038', paper='#fff5d9', lemon='#ffcc36', red='#eb493b', green='#087764', sky='#9ee3db'
  const tau=2*Math.PI, sin=Math.sin, cos=Math.cos
  const clamp=x=>Math.min(1,Math.max(0,x))
  function ease(x){x=clamp(x);return x*x*(3-2*x)}
  const step=(s,d=.6)=>ease((t-s)/d)
  const lerp=(a,b,u)=>a+(b-a)*u
  function group(x,y,scale,angle,paint){
    g.save()
    g.translate(x,y)
    g.rotate(angle)
    g.scale(scale,scale)
    paint()
    g.restore()
  }
  function rect(x,y,w,h,fill,r=0){
    g.fillStyle=fill
    if(!r){g.fillRect(x,y,w,h);return}
    g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
  }
  function oval(x,y,w,h,fill){
    g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=fill;g.fill()
  }
  function dot(x,y,r,fill){oval(x,y,r,r,fill)}
  function path(points,c,width=0){
    g.beginPath()
    g.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
    if(width){
      g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.strokeStyle=c;g.stroke()
    }else{g.closePath();g.fillStyle=c;g.fill()}
  }
  function text(s,y,size,c=ink,x=540,max=845,f='P'){
    g.font=size+'px '+f;g.textAlign='center';g.fillStyle=c
    g.fillText(s,x,y,max)
  }
  function base(color){rect(-12,-12,1110,1950,color)}
  function subtitle(a,b=''){
    const lines=b?[a,b]:[a]
    lines.forEach((s,i)=>{
      const y=1370+i*86
      g.font='58px P'
      const w=Math.min(900,g.measureText(s).width+66)
      rect(540-w/2,y-68,w,89,ink,18)
      text(s,y,58,i?lemon:paper,540,w-44)
    })
  }
  function wheel(x,y,r,angle){
    group(x,y,r/80,angle,()=>{
      dot(0,0,80,ink);dot(0,0,52,paper);dot(0,0,39,'#a0b6bc')
      for(let k=0;k<6;k++)dot(26*cos(k*tau/6),26*sin(k*tau/6),7,ink)
      dot(0,0,13,ink)
    })
  }
  function tree(x,y,k){
    group(x,y,k,0,()=>{
      rect(-11,-203,22,209,ink,7)
      oval(-21,-238,89,122,green);oval(44,-215,63,88,green)
      path([0,-62,0,-232,-32,-261,0,-231,35,-252],ink,11)
      oval(-46,-312,16,28,'#5dbb8d')
    })
  }
  function city(distance,night=false){
    base(night?'#493971':sky)
    dot(847,301,151,night?paper:'#ffe692')
    for(let i=0;i<5;i++){
      const x=((i*424+distance*.08)%2100)-385
      const y=163+i%3*202
      rect(x,y,250,39,'#fff7e6b3',24);oval(x+124,y,66,39,'#fff7e6b3')
    }
    for(let i=0;i<12;i++){
      const x=i*140-(distance*.21%140)-130
      const y=570+(i+Math.floor(distance*.21/140))%4*58
      rect(x,y,128,610,night?'#343054':'#66b6b1')
      for(let j=0;j<4;j++)rect(x+14+j*30,y+28,11,214,night?'#5d5275':'#87d3c8')
    }
    const walls=['#ffb284','#f8db85','#ffa394','#f8edd7','#98c5e9']
    for(let i=0;i<6;i++){
      const n=i+Math.floor(distance*.55/345)
      const x=i*345-distance*.55%345-345
      const y=738+(n%3)*48
      rect(x,y,348,1090-y,walls[n%5])
      rect(x-4,y-9,353,19,ink,3)
      for(let j=0;j<3;j++){
        const left=x+30+106*j
        rect(left,y+23,68,78,ink,4);rect(left+6,y+29,56,64,night?lemon:'#96c8d1')
        rect(left+30,y+24,6,74,ink)
      }
      rect(x+14,941,308,155,ink)
      for(let j=0;j<3;j++)rect(x+24+j*101,957,85,132,night?'#ffbd73':'#47888d')
      for(let j=0;j<10;j++)rect(x+33*j,933,34,49,j%2?paper:red,[0,0,15,15])
    }
    rect(0,1090,1080,96,'#ddcbbb')
    for(let i=0;i<4;i++)tree(i*591-distance%591-390,1144,.86)
    rect(0,1161,1080,759,ink)
    for(let j=0;j<10;j++)rect(j*174-distance%174-100,1162,150,17,paper)
    for(let j=0;j<6;j++)rect(j*300-distance*1.2%300-180,1291,147,16,'#f9e9b9',6)
    rect(0,1528,1080,392,'#e2b78b')
    for(let j=0;j<7;j++)rect(j*248-distance*1.6%248-100,1527,230,23,paper)
    for(let j=0;j<4;j++)tree(j*860-distance*1.9%860-290,2000,1.19)
  }
  function coin(x,y,r,angle=0){
    group(x,y,r/100,angle,()=>{
      dot(0,7,100,ink);dot(0,0,96,'#b36425');dot(0,-6,94,lemon)
      dot(0,-6,76,'#e39218');dot(0,-5,66,'#ffdc58')
      text('$',28,106,'#99511d',0,118,'N')
    })
  }
  const d=STX,m=metrics(d),q=d.current,peach='#ffb38d',steel='#a2c4ce',dark='#163b4c'
  const period='Seagate 10-Q  •  ไตรมาสสิ้นสุด 2 ต.ค. 2026'
  function title(a,b,night=false,c=night?lemon:green){
    text(a,289,88,night?paper:ink);text(b,420,107,c)
  }
  function source(s,night=false){text(s,1542,33,night?paper:ink,540,865)}
  function box(x,y,w,h,c,r=18,n=9){
    rect(x-n,y-n,w+2*n,h+2*n,ink,r+n);rect(x,y,w,h,c,r)
  }
  function arc(x,y,r,start,end,c,w){
    g.beginPath();g.arc(x,y,r,start,end);g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.stroke()
  }
  function star(x,y,r,c){
    path([x,y-r,x+r*.24,y-r*.25,x+r,y,x+r*.24,y+r*.25,x,y+r,x-r*.24,y+r*.25,x-r,y,x-r*.24,y-r*.25],c)
  }
  function kitty(x,y,k,a,live=false){
    group(x,y,k,a,()=>{
      box(-157,-156,314,330,paper,17,8)
      rect(-139,-138,278,272,'#76d9ca',12)
      dot(78,-66,48,'#ffe589')
      path([-120,41,-110,-102,-36,-58,36,-58,110,-102,120,41],ink)
      path([-112,38,-102,-86,-32,-47,32,-47,102,-86,112,38],'#ff9638')
      oval(0,35,124,95,ink);oval(0,35,116,87,'#ff9638')
      for(let i=-1;i<=1;i++)path([i*32-12,-48,i*32+11,-48,i*26,-14], '#be4e26')
      for(let i of [-1,1]){
        oval(i*52,27,10,live&&sin(t*4)>.96?2:17,ink);oval(i*19,69,27,22,paper)
        for(let j=0;j<2;j++)path([i*84,58+13*j,i*131,50+j*29],ink,5)
      }
      path([-14,53,14,53,0,65],ink);path([-12,76,0,70,12,76],ink,4)
      box(-48,110,96,17,red,7,5);dot(0,128,14,ink);dot(0,128,9,lemon)
      star(-111,-110,19,paper)
    })
  }
  function cloud(x,y,k){
    group(x,y,k,0,()=>{
      for(let n of [10,0]){
        const c=n?ink:paper
        rect(-210-n,-37-n,420+2*n,116+2*n,c,58+n)
        dot(-106,-27,73+n,c);dot(-5,-58,100+n,c);dot(95,-16,70+n,c)
      }
    })
  }
  function phone(night=false){
    const lift=night?0:step(3.6,1.7),tap=night?0:step(.1,1.1)-step(1.4,.8)
    city(t*31,night)
    if(night){rect(0,0,1080,514,'#493971');for(let j=0;j<9;j++)star(j*132,120+45*sin(j*3),8+5*sin(j+t*3),paper)}
    const y=880+214*lift+7*sin(t*2)
    group(540,y,1,-.055+.025*sin(2*t),()=>{
      box(-214,-368,428,734,'#486077',57,13);box(-188,-337,376,660,paper,40,9)
      rect(-62,-321,124,24,ink,18)
      text(night?'ความทรงจำ':lift>.01?'':'รูปของฉัน',-217,49,ink,0,330)
      if(night||t<3.6)kitty(0,-24,.87,0,true)
      else {cloud(0,-20,.62);path([-35,-11,-6,18,52,-48],green,16)}
      if(lift<.08){box(-139,173,278,97,night?green:lemon,47,7)
      text(night?'บันทึกแล้ว':'อัปโหลด',240,48,night?paper:ink,0,255)}
    })
    if(!night){
      group(875-309*tap+510*step(2,.8),1233-133*tap,1,-.57,()=>{
        box(-42,400,248,870,'#ffae76',36,11);box(-57,551,275,820,green,33,12);rect(-55,600,271,25,sky);box(-61,-52,119,341,'#ffae76',58,11);box(-74,160,311,420,'#ffae76',76,11)
        rect(-42,375,248,166,'#ffae76');rect(-59,100,114,174,'#ffae76');rect(-34,-27,68,77,'#ffd2a8',32)
      })
      if(t>=3.6){
        cloud(540,640,1.13*lift)
        kitty(540+210*sin(lift*Math.PI),y-24-470*lift,.87-.48*lift,-.25*sin(lift*Math.PI))
        for(let j=0;j<3;j++)star(290+j*251,548+sin(j*5)*64,16*lift*(1+.4*sin(5*t+j)),lemon)
      }
      if(t<4){title('ฝากรูปบนคลาวด์','ใครได้เงิน?');subtitle('เราอาจจ่ายค่าพื้นที่เพิ่ม','ให้ผู้ให้บริการคลาวด์')}
      else {title('แล้วรูปแมว','เก็บไว้ที่ไหน?');subtitle('ผู้ให้บริการต้องมีที่เก็บข้อมูล','อยู่ในศูนย์ข้อมูลจริง ๆ')}
    }else{
      title('ถ้าเป็นเจ้าของ','Seagate ล่ะ?',true)
      subtitle('ถ้าขึ้นราคาได้ยากขึ้น','เงินสดต่อหุ้นจะยังโตไหม?')
    }
  }
  function platter(x,y,r){
    group(x,y,r/100,0,()=>{
      dot(0,0,102,ink);dot(0,0,97,'#c2dee2')
      for(let j=0;j<8;j++)arc(0,0,36+8*j,0,tau,'#92b4c5',1.7)
      for(let j=0;j<3;j++)arc(0,0,61,t*2.8+j*tau/3,t*2.8+.38+j*tau/3,'#effeff',69)
      dot(0,0,27,ink);dot(0,0,23,steel);dot(0,0,14,ink)
      for(let j=0;j<6;j++)dot(19*cos(j*tau/6+t*3),19*sin(j*tau/6+t*3),2.2,paper)
    })
  }
  function drive(x,y,k,a=0,open=1,laser=false){
    group(x,y,k,a,()=>{
      box(-195,-254,390,526,lemon,34,11)
      box(-165,-213,330,445,'#536785',25,7)
      for(let j of [-1,1])for(let i of [-1,1])dot(170*j,10+233*i,8,ink)
      if(open>0)platter(0,-48-205*(1-open),151)
      if(open>=1){
        group(90,159,1,-.5+.25*sin(t*2.2),()=>{
          path([-44,14,-14,-201,14,-201,44,14],ink)
          path([-32,10,-8,-189,8,-189,32,10],paper)
          box(-14,-214,28,40,red,4,4)
          dot(0,0,36,ink);dot(0,0,24,steel);dot(0,0,10,ink)
          if(laser){
            for(let j=1;j<=13;j++)dot(110*sin(.09*j),-213+110*(1-cos(.09*j)),3.1,green)
            dot(0,-213,18+4*sin(12*t),'#fa573c80');dot(0,-213,10,red);star(0,-213,19,lemon)
          }
        })
      }
      for(let j=0;j<12;j++)rect(-134+j*15,255,9,22,ink,2)
    })
  }
  function rack(x,y,k){
    group(x,y,k,0,()=>{
      box(-145,-321,290,664,'#496685',20)
      for(let i=0;i<8;i++){
        const top=-298+i*79
        box(-125,top,250,61,dark,9,5)
        for(let j=0;j<8;j++)rect(-108+j*19,top+12,9,37,steel,4)
        dot(90,top+30,11,sin(t*4+i+x)>0?lemon:'#60e6a4')
      }
    })
  }
  function datacenter(){
    base(dark)
    const u=step(9,1.2),p=step(10.3,1.65)
    for(let i=-3;i<=3;i++){
      path([540+i*175,1170,540+i*550,1960],'#265268',6)
      rack(540+i*309,875+(1-u)*500,.91)
    }
    for(let i=0;i<6;i++)rect(0,1230+i*i*24,1080,5,'#265268')
    if(p<1)kitty(540,590+270*p,.62*(1-p),p*.5)
    if(t>=10){
      const s=step(10,1.3)
      drive(-210+750*s,870+10*sin(t*3),.92+.12*s,-.14+.08*sin(t*2))
      for(let i=0;i<3;i++){
        const b=((t-10)*.48+i/3)%1
        coin(714-1100*b,900-235*sin(b*Math.PI),58,b*2)
      }
    }
    if(t<14){title('ใครซื้อ','ฮาร์ดดิสก์?',true);subtitle('ผู้ให้บริการคลาวด์ซื้อไดรฟ์','จากผู้ผลิตอย่าง Seagate')}
    else {title('ศูนย์ข้อมูลสร้าง',q.dc+'% ของรายได้',true);subtitle('อีก '+(100-q.dc)+'% มาจากกลุ่ม Edge IoT','เช่น กล้องและอุปกรณ์เก็บข้อมูล')}
    source(period,true)
  }
  function belt(y,speed){
    rect(0,y,1080,121,ink);rect(0,y+14,1080,93,steel)
    for(let j=-1;j<11;j++)wheel(j*112+speed%112,y+60,42,speed/42)
    rect(0,y+116,1080,36,'#e97f40')
    for(let i=0;i<13;i++)path([i*96,y+116,i*96+40,y+116,i*96+8,y+152,i*96-32,y+152],ink)
  }
  function factory(){
    base('#ffd4ab')
    for(let i=0;i<6;i++){
      box(i*221-120,549,190,568,sky,5,6)
      path([i*221-120,806,i*221+70,806],ink,8)
    }
    const u=step(19,1.85),v=step(21.2,1.2),w=step(23,.96),travel=580*(u+step(24.25,2))
    for(let i=-1;i<=1;i++){
      const x=-40+travel+580*i
      drive(x,969,.83,0,i<0?0:i>0?1:v===0?.001:v)
    }
    const hy=558+123*v-133*w
    path([-40,515,275,538,540,hy],ink,95);path([-40,515,275,538,540,hy],lemon,71)
    wheel(275,538,63,1+v-w);box(454,hy-12,172,89,red,17)
    for(let j of [-1,1])path([540+j*55,hy+71,540+j*(93+34*w),hy+126,540+j*(62+85*w),hy+165],ink,21)
    belt(1205,travel)
    if(t<22.9){title('ชิ้นส่วนไดรฟ์','จากเทพารักษ์');subtitle('โรงงานนี้ผลิตชุดชิ้นส่วน','สำหรับประกอบฮาร์ดดิสก์')}
    else {title('ที่โคราช','ก็ผลิตไดรฟ์');subtitle('โจทย์ของวิศวกรคือ','ทำอย่างไรให้จุได้มากขึ้น?')}
    source('Seagate 10-K  •  FY2026  •  ภาพจำลองการประกอบ')
  }
  function hamr(){
    base(ink)
    const cut=step(27,.85)
    drive(540,870,1.34*cut+.01,-.15+.055*sin(t*1.5),1,true)
    if(t<32.8){
      const u=step(28,.6)
      group(745,922,u,0,()=>{
        dot(0,13,201,ink);dot(0,0,197,lemon);dot(0,0,182,dark)
        g.save();g.beginPath();g.arc(0,0,176,0,tau);g.clip()
        for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
          const x=(i*44+(t*80)%44),y=j*40
          rect(x-18,y-15,34,31,y===0&&x<0?lemon:steel,7)
        }
        path([-23,-210,23,-210,4,0,-4,0],red);star(0,0,43+7*sin(t*17),paper)
        g.restore()
      })
      title('เลเซอร์ช่วยเขียน','ข้อมูลได้ยังไง?',true)
      subtitle('HAMR ใช้ความร้อนชั่วขณะ','ช่วยให้เขียนข้อมูลได้แน่นขึ้น')
      source('Seagate  •  HAMR  •  ภาพขยายจำลอง',true)
    }else{
      title('Mozaic 4+','สูงสุด '+d.maxTB+' TB',true)
      box(316,1012,448,133,lemon,23)
      text(d.maxTB+' TB',1115,103,ink,540,382,'N')
      subtitle('Seagate เริ่มส่งมอบรุ่นนี้','ให้ผู้ให้บริการคลาวด์ '+d.clouds+' รายใหญ่')
      source('Seagate  •  ประกาศ 3 มี.ค. 2026',true)
    }
  }
  function capacity(){
    base(sky)
    const ex=d.example,n=ex.tb/ex.small,left=ex.tb/ex.large
    const change=step(42,1),finish=step(43.7,.8)
    title('ถ้าเก็บข้อมูล',ex.tb+' TB เท่าเดิม')
    box(134,554,812,642,'#516c89',30,13)
    for(let i=0;i<n;i++){
      const col=i%4,row=Math.floor(i/4),x=245+197*col,y=725+295*row
      box(x-88,y-135,176,268,dark,15,5)
      const hide=i>=left?step(42+col*.16,1.12):0
      if(hide<1){
        group(x+hide*480,y+hide*540,1-hide,hide*.6,()=>{
          drive(0,0,.42,0)
          box(-68,10,136,70,i<left&&change>.5?lemon:paper,9,5)
          text(((change>.5&&i<left)?ex.large:ex.small)+' TB',62,44,ink,0,120,'N')
        })
      }
      if(finish&&row)path([x-23,y,x,y+22,x+42,y-26],sky,11*finish)
    }
    if(t<42)subtitle('ถ้าใช้ลูกละ '+ex.small+' TB','ต้องใส่ฮาร์ดดิสก์ '+n+' ลูก')
    else subtitle('เปลี่ยนเป็นลูกละ '+ex.large+' TB','ใช้ '+left+' ลูก เหลือช่องว่างครึ่งหนึ่ง')
    source('ตัวอย่างสมมติ  •  ยังไม่เผื่อพื้นที่สำรอง')
  }
  function industry(){
    base(dark)
    const a=-tau/4,u=step(48.2,1.85)
    title('ความจุ HDD','ที่ส่งทั่วโลก',true)
    platter(540,864,365)
    arc(540,864,256,0,tau,ink,132)
    arc(540,864,256,0,tau,'#428496',111)
    arc(540,864,256,a,a+tau*m.share*u,lemon,111)
    dot(540,864,204,ink)
    text('Seagate',828,58,paper)
    text('≈ '+Math.round(100*m.share)+'%',940,95,lemon,540,350,'N')
    subtitle('Seagate ส่ง '+q.eb+' ล้าน TB','ทั่วโลกราว '+Math.round(d.industryEB)+' ล้าน TB')
    source('ก.ค.–ก.ย. 2026  •  ประมาณจาก Coughlin และ Seagate',true)
  }
  function growth(){
    base(paper)
    const v=step(56,1.3),r=step(59,1.4)
    title('เทียบกับปีก่อน',t<59?'ความจุโตแค่ไหน?':'รายได้โตเร็วกว่า')
    rect(100,1160,880,16,ink,7)
    for(let i=0;i<2;i++){
      if(i&&t<59)continue
      const x=340+398*i,k=i?r:v,n=i?m.growth:m.volume,h=n*7.9*k
      if(h>1){
        g.save();g.beginPath();g.rect(x-155,1160-h,310,h);g.clip()
        for(let j=0;j<10;j++){
          const y=1160-h+54*j
          box(x-143,y+4,286,45,i?lemon:green,8,4)
          if(i)text('$',y+43,41,ink,x,90,'N')
          else {for(let b=0;b<8;b++)rect(x-120+19*b,y+14,8,25,sky,4);dot(x+111,y+26,9,lemon)}
        }
        g.restore()
      }
      text('+'+n+'%',1120-h,95,i?'#ad4228':green,x,355,'N')
      text(i?'รายได้รวม':'ความจุ HDD',1250,57,ink,x,355)
    }
    if(t<59)subtitle('ความจุที่ส่งมอบเพิ่มจาก',d.prior.eb+' เป็น '+q.eb+' ล้าน TB')
    else if(t<62.4)subtitle('รายได้รวมเพิ่มจาก 2,629','เป็น 4,233 ล้านดอลลาร์')
    else subtitle('บริษัทระบุว่าราคาขายที่สูงขึ้น','ช่วยดันรายได้ด้วย')
    source('Seagate 10-Q  •  Q1 FY2027 เทียบ Q1 FY2026')
    if(t>65.34)coin(739-199*step(65.34,.66),802,52+1240*step(65.34,.66))
  }
  function money(){
    base(paper)
    const gross=t>=70, op=t>=75
    const count=op?m.op:gross?m.gross:100
    title(op?'กำไรดำเนินงาน':gross?'กำไรขั้นต้น':'ถ้ารายได้รวม',(gross?'≈ ':'')+count+' ดอลลาร์',false,op?red:green)
    g.save();g.beginPath();g.rect(0,450,1080,837);g.clip()
    for(let i=0;i<100;i++){
      const col=i%10,row=Math.floor(i/10),x=207+74*col,y=509+78*row
      dot(x,y,33,'#eddcb9')
      const fall=i>=m.gross?step(70+(99-i)*.028,.88):i>=m.op?step(75+(m.gross-i)*.07,.86):0
      if(fall<1){
        const cost=i>=m.gross?step(68.3+.023*(99-i),.38):i>=m.op?step(73.5+.075*(m.gross-i),.4):0
        const cy=y+830*fall*fall
        if(cost)dot(x,cy,36.5,red)
        coin(x,cy,34-8*cost,-fall*2)
      }
    }
    g.restore()
    if(t>76.6){
      const u=step(76.6,.55)
      group(540,1069,u,0,()=>{
        box(-352,-98,704,196,green,19,7)
        text('กำไรดำเนินงานจริง',-18,48,paper,0,640)
        text(q.op.toLocaleString('en-US')+' ล้านดอลลาร์',61,64,lemon,0,650)
      })
    }
    if(t<66.6)coin(540,802,1292*(1-step(66,.6))+.001)
    if(!gross)subtitle('รวมรายได้ทั้งบริษัท','หักต้นทุนขายราว 43 เหรียญ')
    else if(!op)subtitle('ต่อไปหักค่าใช้จ่ายดำเนินงาน','เช่น ค่าวิจัยและค่าขาย')
    else subtitle('หักค่าใช้จ่ายดำเนินงานแล้ว','ยังไม่หักดอกเบี้ยและภาษี')
    source('Seagate  •  Q1 FY2027  •  GAAP ปัดเป็นจำนวนเต็ม')
  }
  function contracts(){
    base('#85d7cb')
    const turn=step(84.32,.8),next=turn>.5
    title(next?'จองกำลังผลิต':'ราคาขายไดรฟ์',next?'แล้วราคาล่ะ?':'สำหรับศูนย์ข้อมูล')
    group(540,848,1,.045*sin(t*2),()=>{
      rect(-342,-276,711,646,'#196957',30)
      box(-357,-306,714,630,paper,30,12)
      rect(-357,-306,714,137,red,[29,29,0,0])
      text('Nearline HDD',-210,66,paper,0,650,'N')
      for(let i of [-1,1])box(224*i-20,-346,40,82,steel,18,7)
      g.save();g.scale(1,Math.abs(1-2*turn)+.001)
      text(next?'2028':'2027',46,188,ink,0,590,'N')
      const stamp=next?step(85.32,.5):step(80.9,.45)
      if(stamp)group(0,176,stamp,-.09,()=>{
        const c=next?'#bc402e':green
        rect(-251,-71,502,142,c,16);rect(-242,-62,484,124,paper,12)
        text(next?'รอเจรจาราคา':'ตกลงราคาแล้ว',25,67,c,0,459)
      })
      g.restore()
    })
    if(!next)subtitle('ตามสัญญาผลิตตามสั่ง','บริษัทตกลงราคาถึงปี 2027')
    else subtitle('ลูกค้าจองกำลังผลิตส่วนใหญ่','ราคาปี 2028 ยังเจรจาไม่จบ')
    source('คำชี้แจงผู้บริหาร ณ 27 ต.ค. 2026  •  ปีปฏิทิน')
  }
  function cash(){
    base('#ffc39c')
    const rep=t>=95
    title(rep?'บริษัทซื้อหุ้นคืน':'กระแสเงินสดอิสระ',(rep?q.buyback:m.cash).toLocaleString('en-US')+' ล้านดอลลาร์')
    belt(1118,t*213)
    for(let j=0;j<7;j++){
      const x=(t*213+j*225)%1575-221
      coin(x,1014,95,t*2.2)
    }
    group(540,714,1,.036*sin(t*2.6),()=>{
      box(-338,-171,676,339,paper,12,10)
      for(let j=0;j<16;j++)dot(-301+j*40,-163,9,ink)
      if(rep){
        text('STX',4,133,ink,0,440,'N')
        text('ซื้อหุ้นคืน',104,76,green,0,504)
        const stamp=step(95.2,.6)
        if(stamp)group(271,70,stamp,-.2,()=>{dot(0,0,87,green);path([-46,0,-10,34,45,-34],paper,18)})
      }else{
        text('เงินสดจากการดำเนินงาน',-38,53,green,0,612)
        text('1,690 − 211',93,96,ink,0,610,'N')
      }
    })
    if(rep)subtitle('ซื้อหุ้นคืนแล้วคุ้มไหม','ต้องดูราคาที่บริษัทจ่ายด้วย')
    else subtitle('หักเงินลงทุนในสินทรัพย์ถาวร','211 ล้านดอลลาร์แล้ว')
    source('Seagate  •  Q1 FY2027  •  หน่วยล้านดอลลาร์')
  }
  function value(){
    base(dark)
    title('ที่ราคาหุ้น','$'+d.price.toFixed(2),true)
    g.save();g.beginPath();g.rect(0,980,1080,295);g.clip()
    for(let i=0;i<Math.round(m.multiple);i++){
      const j=i%11,k=Math.floor(i/11),u=step(100+j*.09+k*.2,.49)
      if(u>0)coin(155+j*77,1192-k*79+860*(1-u),37,.17*sin(t*2+i))
    }
    g.restore();text('มูลค่าหุ้นทั้งบริษัท',633,75,paper)
    text('≈ '+Math.round(m.multiple)+' เท่า',840,149,lemon)
    text('ของกระแสเงินสดอิสระ',946,62,paper)
    subtitle('ใช้เงินสดอิสระ 4 ไตรมาสล่าสุด','รวม '+m.ttm.toLocaleString('en-US')+' ล้านดอลลาร์')
    source('ราคาปิด 24 ธ.ค. 2026  •  จำนวนหุ้น ณ 2 ต.ค. 2026',true)
  }
  g.save()
  if(t<9)phone()
  else if(t<19)datacenter()
  else if(t<27)factory()
  else if(t<38)hamr()
  else if(t<48)capacity()
  else if(t<56)industry()
  else if(t<66)growth()
  else if(t<80)money()
  else if(t<90)contracts()
  else if(t<100)cash()
  else if(t<107)value()
  else phone(true)
  rect(63,65,280,99,ink,22);g.drawImage(logo,83,84,240,61)
  g.restore()
}
