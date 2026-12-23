// Call once per activation. Supply world coordinates in sprite pixels.
export function startThunderstrike(data,now){
 let i=0,next=now+data.ms[0],release=false
 const struck=new Set()
 return function update(time,held,x,y,facing,enemies,kill){
  if(!held)release=true
  while(i<data.frames.length){
   const box=data.frames[i].hit
   if(box){
    const [dx,dy,w,h]=box,left=facing<0?x-dx-w:x+dx,top=y+dy
    for(const enemy of [...enemies]){
     if(!struck.has(enemy)&&enemy.right>=left&&enemy.left<=left+w&&enemy.top<=top+h&&enemy.bottom>=top){
      struck.add(enemy)
      kill(enemy)
     }
    }
   }
   if(time<next)return i
   i=(i===17&&!release)?9:i+1
   if(i===9&&release)i=18
   if(i===data.frames.length)return -1
   next+=data.ms[i]
  }
  return -1
 }
}
