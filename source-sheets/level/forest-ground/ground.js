// pack = [left cliff, right cliff, sky, four banks, ...small plants]
function buildGround(d,pack,seed,gap,decor=true){
 const {width:w,height:h}=d.canvas, y=h-288
 let n=seed,rand=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
 let mid=Math.round(w*(.4+.2*rand())), left=mid-gap/2,right=left+gap
 let surfaces=gap?[[0,left],[right,w]]:[[0,w]]
 let queue=[],previous=-1
 function section(){
 if(!queue.length){queue=[0,1,2,3];for(let i=3;i;i--){let j=Math.floor(rand()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
 if(queue[3]===previous)queue.reverse()}
 previous=queue.pop();return pack[3+previous]
 }
 d.clearRect(0,0,w,h)
 for(let [a,b] of surfaces){
 let start=a+(a?235:0),end=b-(b<w?235:0)
 let x=start
 while(x<end){
 let image=section(),width=Math.round(780+rand()*500),len=Math.min(width,end-x)
 if(end-x-len<280)len=end-x
 d.save()
 if(x>start){d.beginPath();d.moveTo(x-48,y-48);for(let j=0;j<=336;j+=3)d.lineTo(x+Math.round(15*Math.sin(j*.045)+9*Math.sin(j*.12)),y-48+j);d.lineTo(x+len+48,h);d.lineTo(x+len+48,0);d.closePath();d.clip()}
 if(rand()<.5){d.translate(x+len,0);d.scale(-1,1)}else d.translate(x,0)
 let src=Math.min(image.width,Math.round((len+96)*image.width/width))
 d.drawImage(image,Math.floor(rand()*(image.width-src)),0,src,image.height,-48,y-48,len+96,336)
 d.restore()
 x+=len
 }
 if(a)d.drawImage(pack[1],a-24,y-64)
 if(b<w)d.drawImage(pack[0],b-512,y-64)
 if(decor){
 for(let x=a+50;x<b-80;x+=Math.floor(120+rand()*245)){
 let count=1+Math.floor(rand()*3)
 for(let j=0;j<count;j++){
 let spr=pack[7+Math.floor(rand()*(pack.length-7))],s=.7+rand()*.65
 let width=Math.round(s*spr.width),height=Math.round(s*spr.height)
 if(x+width>b-20)break
 d.drawImage(spr,x,y-height+5,width,height);x+=width-6
 }
 }
 }
 }
 return {seed,width:w,height:h,surfaces,y,gap,killY:h}
}
if(typeof module!=='undefined')module.exports=buildGround
