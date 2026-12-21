// One instance per encounter. Call grant() on a reward, and activate() on button down.
class DuckSpecial {
 constructor(timing){
  this.t=timing;this.ready=false;this.used=false;this.hit=false;
  this.end=timing.hitAt+timing.burnMs.reduce((a,b)=>a+b,0);
 }
 grant(){if(this.used||this.ready)return false;this.ready=true;return true}
 activate(now){
  if(!this.ready||this.used)return false;
  this.ready=false;this.used=true;this.start=now;return true
 }
 update(now){
  if(!this.used)return null;
  let time=Math.max(0,now-this.start),hit=false;
  if(time>=this.t.hitAt&&!this.hit){this.hit=true;hit=true}
  function frame(t,arr){if(t<0)return -1;for(let i=0;i<arr.length;i++){if(t<arr[i])return i;t-=arr[i]}return arr.length-1}
  let fire=Math.floor((time-this.t.fireAt)/this.t.fire.ms);
  if(fire<0||fire>=this.t.fire.frames)fire=-1;
  return {time,hit,done:time>=this.end,hero:frame(time,this.t.knightMs),fire,burn:frame(time-this.t.hitAt,this.t.burnMs)};
 }
}
if(typeof module!=='undefined')module.exports=DuckSpecial;
