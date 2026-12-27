const {execFileSync}=require('node:child_process')
const src=process.argv[2] || '../seagate-th/assets/score-113.wav'
const parts=[[0,108],[9,100],[18,100],[22,113]]
const chain=parts.map(([a,b],i)=>'[0:a]atrim=start='+a+':end='+b+',asetpts=PTS-STARTPTS[s'+i+']').join(';')
+';[s0][s1]acrossfade=d=4:c1=qsin:c2=qsin[m];[m][s2]acrossfade=d=4:c1=qsin:c2=qsin[n];[n][s3]acrossfade=d=4:c1=qsin:c2=qsin,afade=t=out:st=357:d=3,alimiter=limit=0.85:level=false:latency=true,apad,atrim=duration=360[out]'
execFileSync('ffmpeg',['-v','error','-y','-i',src,'-filter_complex',chain,'-map','[out]','-ar','48000','-ac','2','assets/score.wav'])
