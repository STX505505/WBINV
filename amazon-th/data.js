// All dollar amounts are USD millions unless noted. Arrays run from earlier to later.
const Q='https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm'
const K='https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm'
const IR='https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx'
const SY='https://www.srgresearch.com/articles/cloud-market-growth-rate-surges-to-well-over-50-per-year-q3-revenues-reach-168-billion'
const PRICE='https://stockanalysis.com/stocks/amzn/history/'
const OLD=IR.replace('/2026/','/2025/')
const quarter={kind:'reported',url:Q,published:'2026-10-30',unit:'USD million',period:'Q3 2025 / Q3 2026',locator:'Note 8 · Segment Information',source:'Amazon 10-Q  •  ไตรมาส 3 ปี 2026'}
const release={...quarter,url:IR,published:'2026-10-29',locator:'Supplemental Financial Information and Business Metrics',source:'Amazon  •  ผลประกอบการไตรมาส 3 ปี 2026'}
const facts={
 model:{...quarter,url:K,published:'2026-02-06',period:'FY 2025',locator:'Note 1 · Revenue pp. 42–43',source:'Amazon 10-K  •  ปี 2025  •  การรับรู้รายได้'},
 cup:{kind:'illustration',source:'ตัวอย่างสมมติ  •  ไม่รวมภาษีและส่วนลด',url:K,locator:'Note 1 · Revenue',unit:'USD',price:20,fee:4,cost:12},
 ad:{kind:'reported',source:'Amazon Ads  •  Sponsored Products',url:'https://advertising.amazon.com/solutions/products/sponsored-products',locator:'Cost per click',period:'accessed 2026-12-27'},
 route:{kind:'illustration',source:'ตัวอย่างสมมติ  •  เฉพาะค่าเดินรถส่วนที่คงเดิม',unit:'USD per trip',trip:12,stops:3},
 units:{...release,unit:'% of worldwide paid units',mix:[62,61]},
 sales:{...quarter,na:[106267,112852],intl:[40896,43108],aws:[33006,45984],total:[180169,201944],online:[67407,68470],store:[5578,5710],seller:[42486,46492],ads:[17703,19637],sub:[12574,14006],other:[1415,1645]},
 op:{...quarter,na:[4789,8723],intl:[1199,1580],aws:[11434,17773],total:[17422,28076],net:[21187,20685]},
 base:{...release,url:OLD,period:'Q3 2025',published:'2025-10-30',locator:'Operating income, special charges',source:'Amazon  •  ไตรมาส 3 ปี 2025  •  ฐานเปรียบเทียบ',ftc:2500,severance:1800},
 investment:{...release,locator:'Net income • Anthropic',gain:9500},
 contract:{...quarter,period:'2026-09-30',locator:'Note 1 · Unearned Revenue pp. 9–10',amount:578000,years:6.1,source:'Amazon 10-Q  •  สัญญาเดิมเกินหนึ่งปี ณ 30 ก.ย. 2026'},
 market:{kind:'estimate',url:SY,period:'Q3 2026',published:'2026-10-29',locator:'Worldwide cloud infrastructure services',unit:'% of market / USD million',share:[26,19,16],size:168000,source:'Synergy Research Group  •  ประมาณการตลาดโลก ไตรมาส 3 ปี 2026'},
 cash:{...quarter,period:'TTM Sep 2025 / TTM Sep 2026',locator:'MD&A · Free Cash Flow / cash flows',ocf:[130691,168300],cap:[115903,210657],gross:[120131,215192],fcf:[14788,-42357],sbc:[20065,19873],source:'Amazon 10-Q  •  12 เดือนสิ้นสุด ก.ย. 2026 เทียบปีก่อน'},
 spend:{...release,locator:'Free cash flow • AI investment',source:'Amazon  •  คำชี้แจงผลไตรมาส 3 ปี 2026'},
 debt:{...quarter,locator:'Note 5 · Debt / Long-term debt',period:'Dec 2025 / Sep 2026',amount:[65648,173125],source:'Amazon 10-Q  •  สิ้นปี 2025 เทียบสิ้น ก.ย. 2026'},
 shares:{...release,period:'Sep 2025 / Sep 2026',unit:'million common shares',n:[10687,10811],source:'Amazon  •  หุ้นสามัญสิ้น ก.ย. 2025 และ 2026'},
 owner:{...quarter,kind:'calculated',unit:'USD per ending share',period:'TTM Sep 2026',source:'คำนวณจาก Amazon  •  FCF 12 เดือน ÷ หุ้นสิ้น ก.ย. 2026',inputs:['cash','shares']},
 price:{kind:'reported',url:PRICE,period:'2026-12-24',published:'2026-12-24',locator:'AMZN · Close',unit:'USD per share',close:274.21,source:'Stock Analysis  •  ปิด 24 ธ.ค. 2026  ×  หุ้นสิ้น ก.ย. 2026'},
 test:{kind:'illustration',url:PRICE,period:'2026-12-24',unit:'multiples',multiples:[20,30,40],source:'สมมติฐานเพื่อเทียบขนาด  •  ราคาปิด 24 ธ.ค. 2026'},
 thesis:{kind:'opinion',source:'คำถามสำหรับงบถัดไป  •  มุมมองผู้วิเคราะห์',url:Q}
}
const {sales:S,op:O,cash:C,cup:U,route:R,market:M,contract:B,shares:H,price:V}=facts
const pct=(a,b)=>100*a/b, bn=(v,n=1)=>(v/1000).toFixed(n)
const val={sales:pct(S.aws[1],S.total[1]),profit:pct(O.aws[1],O.total[1]),margin:pct(O.aws[1],S.aws[1]),rest:pct(O.na[1]+O.intl[1],S.na[1]+S.intl[1]),growth:pct(S.aws[1]-S.aws[0],S.aws[0]),income:pct(O.total[1]-O.total[0],O.total[0]),cap:V.close*H.n[1],per:C.fcf[1]/H.n[1]}
const required=m=>val.cap/m
for(const i of [0,1]){
 for(const [record,keys] of [[S,['na','intl','aws']],[O,['na','intl','aws']],[S,['online','store','ads','sub','seller','aws','other']]]){
  if(keys.reduce((sum,k)=>sum+record[k][i],0)!==record.total[i])throw Error('Segment reconciliation')
 }
 if(C.ocf[i]-C.cap[i]!==C.fcf[i])throw Error('Cash flow reconciliation')
}
