// Canvas coordinates in pixels, positive Y downward. Keep camera Y fixed while falling.
function pit(gap=240,x=540,y=248,killY=540){
  const left=Math.round(x-gap/2),right=left+gap
  return {gap,left,right,y,killY}
}
function drawPit(ctx,p,edges){
  ctx.drawImage(edges[0],p.left-512,p.y-64)
  ctx.drawImage(edges[1],p.right-(536-512),p.y-64)
}
// Ground exists outside the opening only. No side or floor collider inside.
function groundAt(p,x){return x<p.left||x>=p.right?p.y:null}
function fallen(p,playerTop){return playerTop>=p.killY}
if(typeof module!=='undefined')module.exports={pit,drawPit,groundAt,fallen}
