class HammerAction {
  constructor(data){
    this.data=data;
    this.input=data.input;
    this.start=0;
    this.state='idle';
    this.down=false;
    this.readyMs=this.input.startMs+this.duration('strain')+this.input.turnFrameMs[0]*data.animations.charge.frames.length;
  }
  duration(id){return this.data.animations[id].frames.reduce((s,f)=>s+f.ms,0)}
  enter(id,time){this.state=id;this.start=time;this.hit=false}
  press(now){
    if(this.down||this.state!=='idle')return false;
    this.pressTime=now;this.down=true;
    return true;
  }
  cancel(now){this.down=false;this.enter('idle',now)}
  release(now){
    if(!this.down)return;
    const age=now-this.pressTime;
    this.down=false;
    this.enter(age>=this.readyMs?this.input.release:this.input.tap,now);
  }
  update(now){
    let f=this.data.animations,held=this.down?now-this.pressTime:0;
    let charge=Math.min(1,held/this.readyMs),speed=0,event=null,index=0;
    if(this.down&&held>=this.input.startMs){
      let t=held-this.input.startMs;
      if(t<this.duration('strain')){
        if(this.state!=='strain')this.enter('strain',now-t);
      }else{
        t-=this.duration('strain');
        if(this.state!=='charge')this.enter('charge',now-t);
        const rates=this.input.turnFrameMs,count=f.charge.frames.length;
        while(speed<rates.length-1&&t>=rates[speed]*count){t-=rates[speed]*count;speed++}
        index=Math.floor(t/rates[speed])%count;
        return {state:this.state,index,frame:f.charge.frames[index],charge,speed,event,active:false};
      }
    }
    let age=now-this.start,clip=f[this.state],duration=this.duration(this.state),e=this.data.events[this.state];
    if(e&&!this.hit){
      const at=clip.frames.slice(0,e.launchFrame??e.impactFrame).reduce((s,v)=>s+v.ms,0);
      if(age>=at){event={action:this.state,time:this.start+at};this.hit=true}
    }
    if(!clip.loop&&age>=duration){this.enter('idle',now);return {...this.update(now),event}}
    let local=age%duration;
    while(index<clip.frames.length-1&&local>=clip.frames[index].ms)local-=clip.frames[index++].ms;
    return {state:this.state,frame:clip.frames[index],index,event,active:!!e?.hitFrames.includes(index),charge,speed};
  }
}
if(typeof module!=='undefined')module.exports=HammerAction;
