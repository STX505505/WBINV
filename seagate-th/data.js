// USD millions except share price. EB is decimal. Quarter ended 2026-10-02.
const STX = {
  current:{sales:4233,eb:220,dc:81,gross:2427,op:2064,cfo:1690,capex:211,buyback:400},
  prior:{sales:2629,eb:182,cfo:532,capex:105},
  annual:{cfo:3674,capex:569},
  industryEB:527.8, maxTB:44, clouds:2, price:601.03, shares:229.710441,
  example:{tb:160,small:20,large:40}
}
function metrics(d){
  const a=d.current,b=d.prior,fcf=q=>q.cfo-q.capex
  const ttm=fcf(d.annual)-fcf(b)+fcf(a)
  return {growth:Math.round(100*(a.sales/b.sales-1)),volume:Math.round(100*(a.eb/b.eb-1)),
    gross:Math.round(100*a.gross/a.sales),op:Math.round(100*a.op/a.sales),share:a.eb/d.industryEB,
    cash:fcf(a),ttm,multiple:d.price*d.shares/ttm}
}
