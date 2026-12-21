// Use one instance per tree. All times are monotonic milliseconds.
class CorkOak {
 constructor(atlas){
  this.atlas=atlas;this.clip='idle';this.start=0;this.lastFrame=-1;this.landed=false;
 }
 play(name,now){
  if(this.clip==='death')return false;
  if(this.clip==='rebirth'&&name!=='death'&&now-this.start<this.length())return false;
  if(!this.atlas.animations[name])return false;
  this.clip=name;this.start=now;this.lastFrame=-1;this.landed=false;return true;
 }
 length(){return this.atlas.animations[this.clip].frameMs.reduce((a,b)=>a+b,0)}
 update(now,rootX=0,rootY=0,target=null){
  const clip=this.atlas.animations[this.clip],len=this.length();
  let age=Math.max(0,now-this.start),hit=false;
  if(clip.loop)age%=len;
  let i=0,t=age;
  while(i<clip.frames.length-1&&t>=clip.frameMs[i])t-=clip.frameMs[i++];
  if(this.clip==='whip'&&target&&!this.landed){
   for(let f of this.atlas.whip.active){
    if(f.frame<Math.max(0,this.lastFrame)||f.frame>i)continue;
    for(let [dx,dy,r] of f.segments){
     const x=rootX+dx,y=rootY+dy;
     const u=Math.max(target.x,Math.min(x,target.x+target.w));
     const v=Math.max(target.y,Math.min(y,target.y+target.h));
     if((x-u)**2+(y-v)**2<=r*r){hit=this.landed=true;break}
    }
    if(hit)break
   }
  }
  this.lastFrame=i;
  if(age>=len&&this.clip!=='death'){this.play('idle',now);return {...this.update(now),hit}}
  return {clip:this.clip,index:i,frame:clip.frames[i],hit,rooted:this.clip==='rebirth',gone:this.clip==='death'&&i===clip.frames.length-1}
 }
}
if(typeof module!=='undefined')module.exports=CorkOak
