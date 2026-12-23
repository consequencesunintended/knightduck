// X is the knight's centre, Y is the boot sole. Box X is its left edge.
function start(){return {x:294,y:360,b:370,v:0,face:1,mode:'idle',step:0,side:0,time:0}}
function tick(s,dir,grab,jump,dt){
 const bound=(n,a,b)=>Math.max(a,Math.min(b,n))
 let floor=s.y===360,on=s.y===248&&s.x+23>s.b&&s.x-23<s.b+112
 let side=s.x<s.b?1:-1
 let near=side===1?s.b-s.x:s.x-s.b-112
 let old=s.mode
 if(floor&&grab&&!jump&&(s.side||near<=85)){
  s.side=s.side||side;s.face=s.side
  s.b=bound(s.b+dir*106*dt,s.side===1?145:20,s.side===1?768:643)
  s.x=s.b+(s.side===1?-74:186)
  s.mode=dir===0?'hold':dir===s.side?'push':'pull'
 }else{
  s.side=0
  if(jump&&(floor||on))s.v=-850
  if(dir)s.face=dir
  let x=bound(s.x+dir*252*dt,55,845)
  if(s.y>248)x=side===1?Math.min(x,s.b-29):Math.max(x,s.b+141)
  s.x=x
  s.v+=2100*dt
  let next=s.y+s.v*dt
  if(s.y<=248&&next>=248&&s.x+23>s.b&&s.x-23<s.b+112)next=248
  if(next>=360)next=360
  if(next===360||next===248&&s.v>0)s.v=0
  s.y=next
  s.mode=s.v?'jump':dir?'walk':'idle'
  if(old==='jump'&&!s.v)s.land=.1
 }
 if(s.land>0){s.land-=dt;if(!s.v&&!s.side)s.mode='land'}
 s.time+=dt;s.step=old===s.mode?s.step+dt:0
}
function render(d,art,s){
 const [bg,crate,poses,walk]=art
 d.imageSmoothingEnabled=false
 d.drawImage(bg,0,0);d.drawImage(crate,Math.round(s.b),248)
 let i=s.mode==="hold"?0:Math.floor(s.step*8)%4,mode=s.mode
 d.save()
 if(s.side){
 d.translate(Math.round(s.side===1?s.b+12:s.b+100),360);d.scale(s.face,1)
 let row=mode==='push'?0:1
 d.drawImage(poses,i*192,row*160,192,160,-176,-148,192,160)
 }else{
 d.translate(Math.round(s.x),Math.round(s.y)+(s.y===248?6:0));d.scale(s.face,1)
 if(mode==='walk')d.drawImage(walk,i*185,0,184,145,-69,-119,184,145)
 else {let f=mode==='jump'?2:mode==='land'?3:0
 d.drawImage(poses,f*192,320,192,160,-96,-148,192,160)}
 }
 d.restore()
}
if(typeof module!=='undefined')module.exports={start,tick,render}
