// World coordinates in sprite pixels. Call ignite once on first fire contact.
export function ignite(snail, now, facingLeft=true){
  const x=snail.x+(facingLeft?20:-20), y=snail.y-124;
  let fired=false;
  return function update(time, bodies, kill){
    if(fired || time-now<1000) return false;
    fired=true;
    const victims=new Set([snail]);
    for(const b of bodies){
      const dx=Math.max(b.left-x,0,x-b.right);
      const dy=Math.max(b.top-y,0,y-b.bottom);
      if(dx*dx+dy*dy<=304*304) victims.add(b);
    }
    for(const b of victims) kill(b);
    return true;
  };
}
