function drawFilm(g,time,logo){
 const frame=Math.min(Math.round(time*30),EP.seconds*30-1)
 const i=shots.findLastIndex(v=>v.start<=frame),s=shots[i],t=(frame-s.start)/30,T=time,{sin,cos,PI}=Math
 const I='#202038',P='#fff5d9',Y='#ffcc36',G='#087764',A='#9ee3db',F='#fa9534',E='#eb493b',N='#133a4b',D='#435e79',W='#fffdf1',pink='#ffcfaa',blue='#68b5db',plum='#493970'
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),go=(a=0,b=1)=>ease((t-a)/b),mix=(a,b,v)=>a+(b-a)*v,cycle=(n,k=0)=>(T/n+k)%1
 const bob=sin(T*2.5)*6,rad=PI*2
 function at(x,y,k,a,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);fn();g.restore()}
 function fill(c,b=0,z=I){g.fillStyle=c;g.fill();if(b){g.strokeStyle=z;g.lineWidth=b;g.stroke()}}
 function rect(x,y,w,h,c,r=0,b=0,z=I){if(w<=0||h<=0)return;g.beginPath();g.roundRect(x,y,w,h,Math.min(r,w/2,h/2));fill(c,b,z)}
 function dot(x,y,r,c,b=0,z=I,h=r){if(r<=0)return;g.beginPath();g.ellipse(x,y,r,h,0,0,rad);fill(c,b,z)}
 function line(p,c,w=0){g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(a=>g.lineTo(...a));if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{g.closePath();fill(c)}}
 function txt(str,x,y,size,c=I,max=900,align='center',font='P'){g.font=size+'px '+font;g.fillStyle=c;g.textAlign=align;g.fillText(String(str),x,y,max)}
 function label(str,x,y,w,c=I,z=P,n=39){rect(x-w/2,y-48,w,72,c,18);txt(str,x,y+1,n,z,w-24)}
 function star(x,y,r,c=Y,n=5){line(Array.from({length:n*2},(_,j)=>[x+r*(j%2?.49:1)*sin(j*PI/n),y-r*(j%2?.49:1)*cos(j*PI/n)]),c)}
 function glints(x,y,k){for(let j=0;j<7;j++)star(x+cos(j*5)*k,y+sin(j*5)*k*.8,14+11*sin(j+T*4),Y,4)}
 function coin(x,y,r=29,c=Y){at(x,y,r/50,0,()=>{dot(0,0,48,c,5);dot(0,0,36,'#ffe893',4,'#d7801f');txt('$',0,19,54,'#914519',67,'center','N')})}
 function cup(x,y,k=1,tilt=0,c=F){at(x,y,k,tilt,()=>{
  rect(34,-54,97,100,I,38);rect(40,-45,81,81,c,29);rect(44,-27,57,45,P,17,7)
  rect(-85,-80,168,166,c,40,9);rect(-82,-78,162,53,c,7);rect(-87,-89,174,27,P,16,8)
  rect(-65,-48,14,80,'#ffcb84',8);star(8,0,44,W);dot(-35,35,5,I);dot(47,35,5,I);line([[-5,40],[5,47],[15,40]],I,5)
 })}
 function box(x,y,k=1,open=false){at(x,y,k,0,()=>{
  rect(-108,-73,216,154,'#e59245',10,8);rect(-105,-68,168,145,'#ffbf67',7)
  rect(-47,-70,39,145,Y);rect(-85,-25,91,73,P,7,5);star(-40,11,29,E)
  for(let j=0;j<7;j++)rect(16+j*6,17,j%2?2:4,35,I)
  if(open){line([[-108,-72],[-162,-128],[-60,-128],[0,-72],[109,-72],[159,-128],[58,-128],[0,-72]],'#ffcd87');line([[-108,-72],[-162,-128],[-60,-128],[0,-72],[58,-128],[159,-128],[108,-72]],I,8)}
  else rect(-112,-81,224,27,'#ffda87',7,7)
 })}
 function wheel(x,y,r,a){at(x,y,r/42,a,()=>{dot(0,0,42,I);dot(0,0,28,P);dot(0,0,15,D);for(let j=0;j<5;j++)dot(21*cos(j*rad/5),21*sin(j*rad/5),4,I)})}
 function van(x,y,k,c=Y){at(x,y,k,0,()=>{
  rect(-145,-108,198,120,c,20,8);rect(46,-79,89,92,c,22,8);rect(61,-64,59,49,A,13,6)
  rect(-149,-19,292,32,P,10,8);star(-47,-62,39,I);rect(117,-25,23,15,F,7)
  wheel(-84,11,37,x/(37*k));wheel(81,11,37,x/(37*k))
 })}
 function clouds(x,y,k,c=W){at(x,y,k,0,()=>{dot(0,0,51,c);dot(50,9,31,c);dot(-49,13,26,c);rect(-86,8,176,41,c,22)})}
 function phone(x,y,k,fn){at(x,y,k,-.048,()=>{
  rect(-183,-309,374,638,I,55);rect(-190,-323,372,636,D,55,9);rect(-169,-302,330,592,P,40,7)
  rect(-59,-278,115,18,I,10);fn();rect(-54,256,104,11,I,7)
 })}
 function finger(x,y){at(x,y,1,-.65,()=>{rect(-48,-57,98,337,'#ffb47b',48,8);rect(-30,-36,60,59,'#ffdab2',26);rect(-47,139,242,233,'#ffb47b',55,8);rect(-41,123,80,106,'#ffb47b',9);rect(-54,302,267,190,G,24,9)})}
 function rack(x,y,k=1,lit=6){at(x,y,k,0,()=>{
  rect(-101,-211,202,430,I,22);rect(-108,-222,202,429,D,20,8)
  for(let row=0;row<7;row++){let yy=140-row*56,on=row<lit
    rect(-92,yy-5,170,47,on?N:I,9,5)
    for(let n=0;n<6;n++)rect(-77+n*13,yy+5,6,25,on?A:D,3)
    dot(52,yy+17,9,on?(sin(row*8+T*7+x)>.18?Y:'#74f4c4'):D)
  }
 })}
 function belt(y){rect(740,y,1240,94,D,32,9);for(let j=0;j<15;j++)wheel(795+j*92,y+47,34,T*4);rect(750,y+85,1220,23,I,6)}
 function ticket(x,y,w,h,fn){at(x,y,1,-.025,()=>{rect(-w/2+13,-h/2+18,w,h,I,20);rect(-w/2,-h/2,w,h,P,20,9);for(let j=0;j<13;j++)dot(-w*.43+j*w*.86/12,-h/2+17,8,I);fn()})}
 function house(x,y,j){at(x,y,1,0,()=>{rect(-84,-128,168,131,P,9,7);line([[-106,-113],[0,-210],[106,-113]],I);line([[-86,-120],[0,-198],[86,-120]],[E,Y,G][j]);rect(-52,-77,49,78,[blue,G,F][j],5,6);dot(-15,-40,5,Y);rect(15,-77,49,47,A,4,6);line([[40,-74],[40,-32]],I,5)})}
 const x=501,night=i===14,dark=[5,6,7,10,14].includes(i),fg=dark?P:I,accent=dark?Y:i===13?'#ab372d':G
 const bg=night?plum:dark?N:i===3?pink:[0,1,2,4,9].includes(i)?A:P
 g.save();g.lineJoin='round';g.lineCap='round';rect(0,0,1080,1920,bg)
 function skyline(y,night){
  for(let j=-1;j<12;j++){
   const h=93+((j+2)*137)%204,xx=105*j-(i===4?T*35%105:0)
   rect(xx,y-h,98,h,night?'#60548d':'#6bbdb5')
   for(let a=0;a<3;a++)rect(xx+13+a*29,y-h+19,14,h-25,night?'#8478aa':'#92d9d0',4)
  }
 }
 if(i<=4||night){
  if(night){
   for(let j=0;j<50;j++)star((j*149)%1080,82+(j*327)%1440,4+4*sin(j+T*2),P,4)
   dot(880,551,96,P);dot(914,526,80,plum)
  }else if(i!==3){
   dot(888,205,113,'#ffe699')
   for(let j=0;j<3;j++)clouds((j*508+T*31)%1340-123,145+j%2*385,1+j*.2,'#fff9e4')
  }
  skyline(1004,night)
  rect(0,1000,1080,920,night?'#32264e':i===3?'#d99c69':'#efc08e')
  rect(0,996,1080,84,D);for(let j=0;j<8;j++)rect(140*j+7,1030,82,12,P,5)
  for(let j=0;j<6;j++){const xx=j*208-32,yy=1650+(j%2)*165
   rect(xx-23,yy,52,295,night?I:'#a36c52',12)
   dot(xx,yy,134,night?I:G);dot(xx+56,yy+52,94,night?'#201c39':'#146c60')
   line([[xx,yy+155],[xx,yy-30],[xx-47,yy-76],[xx,yy-28],[xx+61,yy-68]],night?plum:I,13)}
 }else if(dark){
  for(let j=0;j<34;j++){const xx=(j*307)%1080,yy=(j*133)%1320;if(xx<85||xx>930||yy<155)star(xx,yy,4+4*sin(T*3+j),A,4)}
  for(let j=-5;j<=5;j++)line([[540+j*148,1060],[540+j*390,1920]],'#255064',4)
  for(let j=0;j<7;j++)rect(0,1060+j*j*24,1080,4,'#255064')
  for(let j=0;j<6;j++)rack(j*224-18,1741+(j%2)*80,1.05,4+j%3)
 }else{
  const base=1540
  for(let j=0;j<10;j++){
   let xx=13+118*j,h=1+(j*7)%4
   for(let a=0;a<h;a++)rect(xx,base+297-a*70,108,75,'#e9d7ab',20,6,'#ddc99e')
   dot(xx+54,base+287-h*70+30,48,'#f3e4bb',7,'#e1cda0')
   txt('$',xx+54,base+338-h*70,53,'#cfb67f',65,'center','N')
  }
 }
 switch(s.scene){
 case 'order':{
  const a=go(0,.65)-go(1.15,.85)
  phone(x,761,.88,()=>{
    txt('ตะกร้าของฉัน',0,-178,46,I,277)
    rect(-136,-141,267,238,A,22,6);cup(-19,-26+bob,1.04,.09*sin(T*3))
    rect(-130,122,256,95,t>.63?G:Y,37,6)
    txt(t>.63?'สั่งซื้อแล้ว':'ซื้อ  $'+U.price,0,185,45,t>.63?P:I,225)
  })
  finger(x+261-213*a+418*go(1.4,.7),1035-116*a+300*go(1.4,.7))
  if(t>.6)for(let j=0;j<5;j++)star(540+sin(1+j)*253,866+cos(1+j)*144,30*sin(PI*go(.6,.85)),Y,4)
  box(1260-423*go(1.55,1),924,.92)
  break}
 case 'receipt':{
  const split=i===2
  ticket(x,765,784,512,()=>{
   cup(-258,-144+bob,.75,.07)
   txt(split?'ร้านอิสระ':'Amazon',72,-150,59,I,430)
   txt('ราคาขาย  $'+U.price,72,-90,45,G)
   line([[-344,-53],[344,-53]],I,5)
   const u=split?go(.22,1.06):0
   if(split){g.save();g.globalAlpha=u
    rect(-348,-22,696,104,'#b3e4ce',15)
    rect(-348,94,696,139,'#f5d6a5',15)
    txt('Amazon  $'+U.fee,-323,48,48,G,276,'left')
    txt('ร้านค้า  $'+(U.price-U.fee),-323,181,45,I,215,'left');g.restore()}
   for(let j=0;j<U.price;j++){
    const a=split?1:go(.01+j*.045,.29),paid=j>=U.fee,idx=j-U.fee
    const cx=mix(-302+j%10*67,paid?-62+idx%8*53:56+j*78,u)
    const cy=mix(33+Math.floor(j/10)*111,paid?135+Math.floor(idx/8)*56:31,u)
    if(a)coin(cx,cy-61*(1-a),a*mix(31,paid?24:34,u),paid&&u>.5?F:Y)
   }
  })
  break}
 case 'pack':{
  rect(0,470,1080,528,'#efb783')
  for(let j=0;j<6;j++){let xx=j*235-46;box(xx,600,.87);rect(xx-120,681,240,26,D,4,6)}
  at(-781,0,1,0,()=>belt(957))
  let a=go(0,1.02),xx=482+886*go(1.36,1.72)
  cup(xx-26,602+255*a,1.12,.18*(1-a));box(xx,850,1.33,t<1.1)
  box(-277+775*go(1.4,1.76),850,1.33,true)
  break}
 case 'delivery':{
  for(let j=0;j<6;j++)house(j*253+50-560*go(0,3.9),912,j%3)
  const u=go(.8,2.3)
  at(1420-677*u,735,1,0,()=>{
   rect(-237,-219,499,436,D,15,9);rect(-197,-113,416,321,N,9,7)
   rack(-90,48,.65,6);rack(98,48,.65,6);txt('AWS',8,-137,62,Y)
  })
  rect(0,903,1080,160,D)
  for(let j=0;j<9;j++)rect(j*165-142*cycle(1),1013,106,13,P,5)
  van(-97+524*go(0,1.8)+935*go(2.7,1.3),939,1.53)
  break}
 case 'app':{
  phone(272,765,.78,()=>{txt('ร้านของฉัน',0,-150,52);cup(-18,-6+bob,1.07);label('สั่งแก้ว',0,190,250,G)})
  rack(778,783,1.11,1+6*go(.1,2.8));line([[415,766],[649,766]],A,8)
  for(let j=0;j<2;j++){let a=cycle(2.6,j/2);rect(412+179*a,728,75,75,Y,13,6);star(450+179*a,766,26,I)}
  label('AWS',768,542,227,Y,I,49);break}
 case 'share':{
  let n=Math.round(i===6?val.sales:val.profit)
  for(let j=0;j<100;j++){
   const cx=196+j%10*68,cy=514+Math.floor(j/10)*55
   dot(cx,cy,22,'#36596a',3,'#638390')
   let a=j<n?go(.12+j*.028,.32):0
   if(a>0)coin(cx,cy-34*(1-a),26*a)
  }
  break}
 case 'margin':{
  ;[['AWS',val.margin],['อเมริกาเหนือ + ต่างประเทศ',val.rest]].forEach(([name,m],j)=>{
    if(i===8&&j===1)return
    let a=i===9&&j===0?1:go(.1,1.34),y=592+j*265,w=770
    txt(name,118,y,49,I,555,'left');txt('$'+m.toFixed(1),886,y,56,G,203,'right')
    rect(118,y+33,w,112,'#e7d3a8',15,7);rect(118,y+33,w*mix(1,m/100,a),112,G,14,7)
    for(let k=1;k<10;k++)rect(118+w*k-2,y+38,4,101,'#20203866')
    if(a>.89)txt('ค่าใช้จ่าย',680,y+109,46,I,317)
  })
  if(i===8){for(let j=0;j<3;j++)rack(332+j*169,910,.55,4+j)}
  break}
 case 'invest':{
  rect(69,977,893,54,D,8,8)
  let a=go(.05,1.52)
  for(let j=0;j<3;j++){
   let xx=242+264*j,yy=j===2?763-481*(1-a):763
   if(j===2){rect(xx-12,475,24,Math.max(0,yy-686),Y);rect(xx-128,Math.max(477,yy-244),256,65,F,11,8)}
   g.save();g.beginPath();g.rect(0,474,1080,550);g.clip();rack(xx,yy,.96,j===2?7*go(1.5,1.4):6);g.restore()
  }
  for(let j=0;j<7;j++){let a=go(.3+j*.23,1.46);if(a>0&&a<1)coin(195+980*a,867-313*sin(PI*a),49)}
  break}
 case 'cash':{
  let w=771/225000,left=116
  txt('พันล้านดอลลาร์',x,526,40,G)
  ;[['เงินสดจากการดำเนินงาน',C.ocf[1],G],['ลงทุนสุทธิ',C.cap[1],E]].forEach(([v,num,c],k)=>{
   if(i===11&&k)return
   const y=636+k*202,a=i===11+k?go(.1,1.43):1
   txt(v,left,y,45,I,565,'left');txt(bn(num),887,y,52,I,198,'right')
   rect(left,y+29,771,84,'#e7d8b3',12,6);rect(left,y+29,num*w*a,84,c,12,6)
  })
  if(i===11){for(let j=0;j<8;j++)coin(185+j*90,902+16*sin(T*3+j),39)}
  if(i===13||i===12&&t>1.54){
   let a=left+C.ocf[1]*w,b=left+C.cap[1]*w
   line([[a,964],[a,1002],[b,1002],[b,964]],I,7)
   if(i===13)txt('−'+bn(-C.fcf[1]),a-26,1012,60,'#ab372d',240,'right')
  }break}
 case 'home':{
  rect(0,974,1080,87,'#f5ac6a',11,8)
  const a=go(.08,1.58)
  cup(470,811-180*a+bob,1.38,-.12*a);box(500,862,1.41,true)
  if(a>.5)glints(492,651,258)
  break}
 }
 // Deliver all copy above the platform's description and buttons.
 rect(49,172,194,85,W,15);g.drawImage(logo,65,188,162,54)
 const source={cup:'ตัวอย่างสมมติ • ไม่รวมภาษีและส่วนลด',model:'Amazon 10-K • ปี 2025',cash:'Amazon 10-Q • 12 เดือนถึง ก.ย. 2026',spend:'Amazon • ผลไตรมาส 3 ปี 2026',thesis:'คำถามสำหรับงบถัดไป'}[s.evidence]||'Amazon 10-Q • ไตรมาส 3 ปี 2026'
 txt(source,907,228,32,fg,628,'right')
 s.title.forEach((v,j)=>txt(v,x,345+j*106+(i===0?0:15*(1-go(j*.08,.4))),j?95:83,j?accent:fg,861))
 const count=s.caption.length
 s.caption.forEach((v,j)=>{
   const y=1156+80*j+(2-count)*36
   g.font='57px P'
   const w=Math.min(g.measureText(v).width+62,885)
   rect(x-w/2,y-67,w,91,I,17)
   txt(v,x,y,57,j||count===1?Y:P,w-48)
 })
 rect(105,1312,792,8,dark?'#416273':'#20203836',4)
 rect(105,1312,792*clamp(time/EP.seconds),8,dark?Y:G,4)
 g.restore()
}

