// Call once on press. Pass elapsed milliseconds since press and button state each tick.
// Release early to cancel. Hold after ignition to keep the acorn ready.
export function beginCharge(){
 let startRelease=null, stopped=false
 const ends=[100,230,360,480,600,710,810,910,1000,1090,1170,1250,1320,1390,1460,1540,1630]
 const release=[80,170,245,310,380,475,555,660,790]
 return function frame(ms,down){
  if(stopped)return -1
  if(startRelease===null){
   if(ms<1630){if(!down){stopped=true;return -1}return ends.findIndex(end=>ms<end)}
   if(down)return 17
   startRelease=ms
  }
  let i=release.findIndex(end=>ms-startRelease<end)
  if(i<0){stopped=true;return -1}
  return 18+i
 }
}
