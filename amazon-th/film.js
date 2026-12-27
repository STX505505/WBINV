function drawFilm(g,time,logo){
 const i=Math.min(44,Math.floor(time/8)),s=shots[i],t=time-i*8,T=time, {sin,cos,PI}=Math
 const I='#202038',P='#fff5d9',Y='#ffcc36',G='#087764',A='#9ee3db',F='#fa9534',E='#eb493b',N='#133a4b',D='#435e79',W='#fffdf1',pink='#ffcfaa',blue='#68b5db',plum='#493970'
 const dark=[15,16,17,18,19,20,21,22,30,31,38,39,40,41,42,43,44].includes(i),fg=dark?P:I,accent=dark?Y:G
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
 function town(night=false){
  const b=night?'#615488':'#6dbdb6'
  dot(1580,175,111,night?P:'#ffe997')
  if(night)dot(1612,146,94,plum)
  else for(let j=0;j<3;j++)clouds(920+j*371+T*5%130,167-j%2*57,.7+j*.21,'#fff5d9')
  for(let j=0;j<24;j++){
   const x=j*94-45,h=63+(j*97)%144
   rect(x,745-h,87,h,b);for(let u=0;u<3;u++)rect(x+12+u*24,762-h,11,h-25,night?'#8a76ad':'#93d6ce')
  }
  rect(-1,725,1922,93,night?I:D);for(let j=0;j<16;j++)rect(j*140-5,766,74,9,P,4)
 }
 function sky(){for(let j=0;j<32;j++){let x=(j*271+98)%1920,y=151+(j*127)%557;if(x>895||y>650)star(x,y,3+3*(1+sin(T*2+j)),j%3?A:Y,4)}}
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
 function chart(values,labels,scale,unit,extra=0){
  const base=652
  line([[935,base],[1755,base]],fg,8)
  values.forEach((v,j)=>{
   let x=1130+410*j,h=v/scale*369*go(.12+j*.48,1.65)
   if(h>1){rect(x-110,base-h,220,h,j?Y:blue,15,7)
    for(let a=0;a<Math.floor(h/42);a++)rect(x-97,base-32-a*42,194,5,I,2)
    if(extra&&j===0){const dh=extra*go(.6,1.6)*369/scale;rect(x-110,base-h-dh,220,dh,pink,6,6);if(dh>37)txt('+'+extra.toFixed(1),x,base-h-10,35,I)}
    if(t>1.8+j*.5)txt((v+(j===0?extra*go(.6,1.6):0)).toFixed(1),x,base-h-24-(j?0:extra*go(.6,1.6)*369/scale),64,fg)
   }
   txt(labels[j],x,base+69,43,fg,375)
  })
  txt(unit,1340,178,38,fg)
 }
 const bg=dark?(i===44?plum:N):[0,5,10,11,12,14,26,37].includes(i)?A:[8,9,28,36].includes(i)?pink:P
 g.save();g.lineJoin='round';g.lineCap='round';rect(0,0,1920,1080,bg)
 if(dark)sky()
 if([0,10,11,12,44].includes(i))town(i===44)
 const x=1330
 switch(s.scene){
 case 'order':case 'search':{
  let tap=go(.15,1.25)-go(2,.9),ad=i!==0
  phone(x,457,.98,()=>{
   txt(ad?'ค้นหาแก้ว':'ตะกร้าของฉัน',0,-175,44,I,275)
   rect(-132,-145,260,245,ad?'#ffd776':A,21,5);cup(-14,-22+bob,.94,.1*sin(T*2))
   rect(-130,124,256,93,tap>.92?G:Y,36,6)
   txt(ad?'โฆษณา':t<1.4?'ซื้อ  $'+U.price:'สั่งซื้อแล้ว',0,185,42,tap>.92?P:I,222)
  })
  if(i!==13)finger(x+218-185*tap,704-78*tap+200*go(2.65,1))
  if(ad&&t>1.3){let u=go(1.3,1.75);coin(1400+280*u,516-228*u-90*sin(u*PI)+bob,56*u)}
  if(!ad&&t>2.8)box(1650+425*(1-go(2.8,1.8)),649,.88)
  if(i===13){at(1510,527,go(1.65,1),.05,()=>{rect(-238,-146,476,292,I,23);rect(-220,-129,440,250,A,15);cup(-63,-10+bob,.92);dot(102,0,54,I);line([[88,-29],[88,29],[128,0]],P);rect(-203,95,403*go(3,4),10,E,4)})}
  break}
 case 'bill':{
  let split=i>=3,cut=i===2?U.cost:split?U.price-U.fee:0
  ticket(x,369,741,535,()=>{
   cup(-235,-126+bob,.84,.08);txt(split?'ร้านอิสระ':'Amazon',78,-136,55);txt('ราคาขาย  $'+U.price,75,-66,42,G)
   line([[-321,-24],[321,-24]],I,4)
   for(let j=0;j<U.price;j++){
    let moved=j>=U.price-cut,a=i===4?1:go(.65+j*.083,1.1)
    const cy=29+Math.floor(j/10)*60
    if(i===4&&moved)a+=.025*sin(t*3+j*.12)*sin(PI*go(.3,4));if(moved)dot(-283+j%10*63,cy,25,'#e7d8b3')
    coin(-283+j%10*63,cy+(moved?mix(0,277,a):0),25,moved&&a>.4?F:Y)
   }
   label(split?'ค่าบริการ  $'+U.fee:i===2?'ส่วนต่าง  $'+(U.price-U.cost):'รายได้  $'+U.price,0,178,410,G,P,43)
  });break}
 case 'grid':{
  let units=i===5,num=units?facts.units.mix[1]:Math.round(i===23?val.sales:val.profit)
  for(let j=0;j<100;j++){
    const xx=1011+j%10*66,yy=175+Math.floor(j/10)*54
    let hot=j<num&&t>.27+j*.043
    if(units){rect(xx-26,yy-21,53,43,hot?Y:P,6,4);rect(xx-6,yy-19,12,18,hot?E:'#d3cec0');if(hot)star(xx,yy+7,10,I)}
    else if(hot)coin(xx,yy,25)
    else dot(xx,yy,22,'#dfd4b8',3,'#b9a786')
  }
  label((units?'ร้านอื่น  ':i===23?'รายได้ AWS  ':'กำไรดำเนินงาน AWS  ')+num+'%',1310,751,614,G,P,38);break}
 case 'prime':case 'contract':case 'paper':{
  ticket(x,433,745,534,()=>{
   rect(-370,-217,740,108,i===7?E:G,9)
   txt(i===7?'Prime':i===14?'รายได้ตามส่วนงาน':'สัญญาบริการ',0,-145,57,W)
   if(i===7){for(let j=0;j<12;j++){
    let a=go(j*.39,.4),cx=-251+(j%4)*166,cy=-37+Math.floor(j/4)*107
    rect(cx-67,cy-42,134,87,a>.6?A:'#eddcb8',11,4);txt(j+1,cx,cy+17,45);if(a>.6)coin(cx+49,cy-30,24)
   }}
   else if(i===14){
    ;['อเมริกาเหนือ','ต่างประเทศ','AWS','รวม  •  พันล้านดอลลาร์'].forEach((v,j)=>{const a=go(.2+j*.62,.7);g.save();g.globalAlpha=a
    txt(v,-320, -41+84*j,42,j===3?G:I,443,'left');txt(bn([S.na,S.intl,S.aws,S.total][j][1],3),318,-41+84*j,42,j===3?G:I,180,'right');g.restore()});line([[-327,153],[327,153]],I,4)
   }else{
    for(let j=0;j<5;j++)rect(-306,-60+j*57,(j%2?303:355)*go(.1+j*.18,.8),16,'#baa47d',8)
    if(i===21){at(171,72,go(.8,.6),-.15,()=>{dot(0,0,124,G,9);line([[-64,2],[-14,53],[67,-53]],P,21)})}
    else{dot(176,70,129,Y,9);for(let j=0;j<12;j++)dot(176+107*sin(j*PI/6),70-107*cos(j*PI/6),6,I)
    const a=T*1.5;line([[176+60*sin(a/12),70-60*cos(a/12)],[176,70],[176+91*sin(a),70-91*cos(a)]],I,12)}
   }
  });break}
 case 'belt':{
  g.save();g.beginPath();g.rect(865,0,1055,800);g.clip()
  for(let j=0;j<4;j++){let xx=870+j*275;rect(xx,143,247,418,'#ffe3b6',13,7);for(let u=0;u<3;u++){box(xx+125,222+u*136,.65);rect(xx,279+u*136,247,12,I)}}
  belt(631)
  let a=go(.3,1.25),b=go(2,3.8),xx=i===8?1115+1030*b:0
  if(i===8){cup(xx-20,286+268*a,.83,.17*(1-a));box(xx,544,1.1,t<1.6);if(t>3)box(715+408*go(3.6,2.8),544,1.1,true)}
  else{for(let j=0;j<4;j++){let f=cycle(7.2,j/4);box(817+1300*f,546,1.04);if(f>.39&&f<.86)coin(1330+(f-.39)*410,466-(f-.39)*605,47)}}
  rect(1310,102,51,184,D,9,8);rect(1221,221,225,91,Y,21,9);rect(1246,286,179,21,E,7,5)
  if(i===9)line([[1255,315],[1207,493],[1448,493],[1418,315]],'#eb493b44')
  g.restore();break}
 case 'road':{
  rect(806,545,1114,165,G,14);rect(807,647,1113,91,D);for(let j=0;j<8;j++)rect(840+j*146,692,66,8,P,4)
  let d=0
  for(let j=0;j<3;j++){
   let xx=1018+j*315,near=i!==10||j===2
   house(xx,544,j)
   if(near){let a=go(i===10?4.3:1.1+j*2,.5)
    if(a)box(xx+64,635-39*a,.48*a)
    else{dot(xx,267+bob,41,E,6);line([[xx-27,291+bob],[xx+27,291+bob],[xx,336+bob]],E);dot(xx,267+bob,16,P)}
   }
   d+=go(j*2,1.1)
  }
  const xx=i===10?mix(696,1648,go(.2,4.1)):703+315*d
  van(xx+650*go(6.2,1.8),687,.79)
  if(i===12)van(686+747*go(1,5),755,.73,E)
  break}
 case 'cloud':{
  phone(1048,457,.69,()=>{txt('ร้านของฉัน',0,-146,50);cup(-16,-12+bob,1);label('สั่งแก้ว',0,186,240,G)})
  for(let j=0;j<2;j++)rack(1485+j*190,469,.85,i===15?2:i===16?2+5*go(.35+j,3):7-6*go(.3+j,3))
  line([[1190,444],[1391,444]],A,9)
  for(let j=0;j<(i===16?4:1);j++){let f=cycle(3,j/4);rect(1186+154*f,415,53,56,Y,10,5);star(1213+154*f,443,17,I)}
  label('AWS',1578,220,230,Y,I,51);break}
 case 'racks':{
  if(i===18){chart(S.aws.map(a=>a/1000),['ไตรมาส 3/2025','ไตรมาส 3/2026'],50,'รายได้ AWS  •  พันล้านดอลลาร์');break}
  for(let j=0;j<4;j++){let u=go(j*.6,2.7);rack(988+j*229,471-(i===43&&j===3?760*(1-u):0),1.03,i===42?1+6*u:j<2?7-7*u:6)}
  if(i===42){for(let j=0;j<4;j++)coin(975+j*229,182+sin(T*3+j)*19,43)}
  else label('เครื่องใหม่',1647,190,278,Y,I)
  break}
 case 'market':{
  ;['Amazon','Microsoft','Google'].forEach((v,j)=>{
   const y=227+j*179,w=727*M.share[j]/30
   txt(v,948,y,49,P,500,'left');rect(948,y+22,727,61,I,19)
   rect(948,y+22,w*(i===19?go(.2+j*.48,1.65):1),61,j===0?Y:A,18,5)
   if(t>1.6+j*.48||i===20)txt(M.share[j]+'%',948+w+78,y+71,48,P)
   if(i===20&&j>0)for(let a=0;a<3;a++)star(1455+a*63,y-19,15+5*sin(4*T+a),Y,4)
  });break}
 case 'margin':{
  ;[['AWS',val.margin],['อีกสองส่วนงานรวม',val.rest]].forEach(([v,m],j)=>{
    if(i===25&&j===1)return
    const y=237+245*j,h=(i===26&&j===0?1:go(.35,2.65)),w=753
    txt(v,936,y,47,I,506,'left');txt('$'+m.toFixed(1),1690,y,55,G,251,'right')
    rect(936,y+31,w,99,'#eadfbd',15,6);rect(936,y+31,w*mix(1,m/100,h),99,G,13,6)
    for(let a=1;a<10;a++)line([[936+w*a/10,y+34],[936+w*a/10,y+127]],'#20203866',3)
    if(h>.89)txt('ค่าใช้จ่าย',1510,y+99,43,I)
  });if(i===25)label('กำไรดำเนินงาน  '+val.margin.toFixed(1)+'%',1318,547,631,G,P,47)
  break}
 case 'profit':case 'debt':{
  const debt=i===36
  chart((debt?facts.debt.amount:i===29?O.net:O.total).map(n=>n/1000),debt?['ธ.ค. 2025','ก.ย. 2026']:['ไตรมาส 3/2025','ไตรมาส 3/2026'],debt?200:31,(debt?'หนี้สินระยะยาว':i===29?'กำไรสุทธิ':'กำไรดำเนินงาน')+'  •  พันล้านดอลลาร์',i===28?(facts.base.ftc+facts.base.severance)/1000:0);break}
 case 'build':{
  rect(853,657,995,49,D,8,7);for(let j=0;j<6;j++)rect(922+j*151,708,65,65,I,11)
  const a=go(.15,2.4)
  for(let j=0;j<3;j++){let x=1025+289*j
   if(j===2){let y=467-593*(1-a);rect(x-10,-165,21,Math.max(0,y-49),Y);rect(x-147,y-236,294,61,F,8,7)}
   rack(x,j<2?467:467-593*(1-a),.88,i===30?j===2?0:3:7*go(.2+j*.65,2))
  }
  if(i===30)for(let j=0;j<6;j++){let f=go(1.8+j*.19,1.8);if(f<1)coin(1595-627*f,503-331*sin(f*PI),45)}
  else label('AI',1310,183,190,Y,I,53)
  break}
 case 'cash':{
  const j=i===32?0:1,w=756/225000,y0=241,left=936
  txt((j?'2026':'2025')+'  •  12 เดือนถึง ก.ย.  •  พันล้านดอลลาร์',1330,159,36)
  let a=C.ocf[j]*w,b=C.cap[j]*w
  ;[['เงินสดจากการดำเนินงาน',a,G,C.ocf[j]],['ลงทุนสุทธิ',b,j?E:F,C.cap[j]]].forEach(([v,l,c,num],k)=>{
    if(i===33&&k)return
    let y=y0+k*191,u=go(.15+(i===32?k*1.6:0),1.5)
    if(k===0&&i>=34||i===35)u=1
    txt(v,left,y,41,I,542,'left');txt(bn(num),1696,y,49,I,191,'right')
    rect(left,y+26,756,81,'#e6dab5',16,5);rect(left,y+26,l*u,81,c,15,6)
  })
  if(i!==33){let low=left+Math.min(a,b),high=left+Math.max(a,b)
   if(t>(i===32?3.1:i===35?0:1.6)){
    line([[low,554],[low,600],[high,600],[high,554]],I,7)
    label('FCF   '+(j?'−':'+')+bn(Math.abs(C.fcf[j])),Math.min(1525,(low+high)/2),686,390,j?'#ae352c':G,P,53)
   }}
  break}
 case 'shares':case 'ticker':{
  let first=[37,39].includes(i)
  for(let j=3;j>0;j--)at(x+j*27,452-j*22,1,.06*j,()=>rect(-335,-216,670,443,j===1?Y:blue,19,7))
  ticket(x+13*sin(T),459,683,470,()=>{
   txt('AMZN',0,-114,73,I);line([[-285,-75],[285,-75]],I,6)
   txt([37,38,39,40].includes(i)?['หุ้นสามัญ  •  ล้านหุ้น','เงินสดอิสระต่อหุ้น','ราคาปิดต่อหุ้น','เงินสดอิสระต่อปี'][i-37]:'',0,1,42,G)
   let text=[H.n[t<2?0:1].toLocaleString('en-US'),'−$'+(-val.per).toFixed(2),'$'+V.close,'$'+bn(required(30))+' พันล้าน'][i-37]
   txt(text,0,133+20*(1-go(.5,.8)),102,i===38?'#ae352c':I,595)
  })
  if(first)coin(1629,652+bob,84);break}
 case 'target':chart([required(30)/1000,required(20)/1000],['30 เท่า','20 เท่า'],160,'FCF ที่ต้องทำต่อปี  •  พันล้านดอลลาร์');break
 case 'home':{
  rect(875,651,1090,67,'#ffb370',22,8);rect(929,717,880,105,'#ad6039',7,7)
  rect(1691,321,24,327,I,7);rect(1601,625,203,26,Y,13,7);line([[1638,239],[1770,239],[1831,395],[1577,395]],Y)
  const a=go(.15,2.2);cup(1253,555-230*a+bob,1.37,-.12*a);box(1263,540,1.27,true);glints(1243,329,237)
  break}
 }
 // Series typography and chapter rail
 const l=144
 txt('0'+(s.chapter+1)+'    /    '+chapters[s.chapter],l,232,40,fg,705,'left')
 rect(l,264,79,10,dark?Y:E,5);rect(l+94,264,23,10,dark?Y:E,5)
 s.title.forEach((v,j)=>txt(v,l-3,407+126*j+17*(1-go(j*.08,.48)),j?107:89,j?accent:fg,717,'left'))
 const detail={
  1:'รายได้ = ราคาขาย',2:'ต้นทุนแก้ว  $'+U.cost,3:'ร้านรับ  $'+(U.price-U.fee),4:'Amazon รับ  $'+U.fee,
  5:'ไม่รวม Whole Foods Market',6:'จ่ายตามคลิก',7:'จ่ายก่อน • ลงรายได้ทีละเดือน',
  8:'เก็บ  →  แพ็ก  →  ส่ง',9:'บริการผู้ขายภายนอก',
  10:'$'+R.trip+' ÷ 1 = $'+R.trip,11:'$'+R.trip+' ÷ '+R.stops+' = $'+R.trip/R.stops,
  14:'ยอดเดียวกัน มองได้สองมุม',15:'Amazon Web Services',16:'เพิ่มเครื่องตามงาน',17:'ค่าเครื่องยังอยู่',
  18:'เทียบกับ $'+bn(S.aws[0])+' พันล้าน',19:'โครงสร้างพื้นฐานคลาวด์',20:'ส่วนแบ่งตลาดโลก',
  21:'ยอดนี้ยังต้องส่งมอบ',22:'ระยะเวลาคงเหลือเฉลี่ย',
  23:'ฐานรายได้  $'+bn(S.total[1])+' พันล้าน',24:'ฐานกำไร  $'+bn(O.total[1])+' พันล้าน',
  25:'เฉพาะส่วนงาน AWS',26:'รวมโฆษณาและสมาชิก',27:'เทียบไตรมาสเดียวกัน',28:'$'+bn(facts.base.ftc)+' + $'+bn(facts.base.severance)+' พันล้าน',
  29:'กำไรสุทธิ ≠ กำไรดำเนินงาน',30:'เงินสดออกก่อน',31:'ลงทุนก่อนรับงาน',
  32:'FCF = เงินสดจากงาน − ลงทุนสุทธิ',33:'ก่อนหักเงินลงทุน',34:'เงินลงทุนมากกว่าเงินที่หาได้',35:'$'+bn(C.ocf[1])+' − $'+bn(C.cap[1])+' พันล้าน',
  36:'ไม่รวมหนี้ที่ครบกำหนดใน 1 ปี',37:'หุ้นสิ้นงวด',38:'FCF ÷ จำนวนหุ้นสิ้นงวด',39:'≈ $'+(val.cap/1e6).toFixed(2)+' ล้านล้าน',40:'มูลค่าหุ้นทั้งหมด ÷ 30',41:'มูลค่าหุ้นทั้งหมด ÷ 20',
  42:'กรณีที่ลงทุนแล้วคุ้ม',43:'กรณีที่ต้องลงทุนซ้ำ'
 }[i]
 if(detail&&t>3){const a=go(3,.75);g.save();g.globalAlpha=a;txt(detail,l+30*(1-a),632,42,fg,667,'left');g.restore()}
 rect(0,806,1920,274,I)
 s.caption.forEach((v,j)=>txt(v,960,879+j*66,49,j?Y:P,1600))
 txt(facts[s.evidence].source,960,1022,31,A,1570)
 rect(0,1065,1920,15,D);rect(0,1065,1920*time/EP.seconds,15,Y)
 for(const a of starts.slice(1))rect(a/45*1920-3,1065,6,15,I)
 rect(86,56,224,96,W,19);if(logo)g.drawImage(logo,104,74,188,63)
 g.restore()
}
