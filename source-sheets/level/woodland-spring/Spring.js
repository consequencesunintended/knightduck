function drawSpring(d,x,y,w,h,frame,seed=1){
 const {sin,cos,round:R,min,max,PI,exp}=Math,T=2*PI,p=frame%24/24*T,rand=k=>Math.abs(sin(k*71.4+seed*92)*9473)%1,cl=z=>max(0,min(1,z)),smooth=z=>cl(z)**2*(3-2*cl(z))
 d.save();d.translate(R(x),R(y))
 function px(x,y,c,a=1,b=1,l=1){d.fillStyle=c;d.globalAlpha=cl(a);d.fillRect(R(x),R(y),b,l)}
 function blob(x,y,r,c,a=1){for(let i=-R(r);i<=R(r);i++){let u=R(Math.sqrt(max(0,r*r-i*i)));px(x-u,y+i,c,a,2*u+1)}}
 function rock(a,b,r,k){
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
 let u=i/r,v=j/r,q=rand(R(i/2)+R(j/2)*45+k),n=rand(i+j*100+k),m=v+.14*sin(u*5+k)+q*.16
 if(u*u+v*v*1.55>1+q*.16)continue
 let z=cl(.52-.35*u-.53*v+.26*q+.19*n-.52*(u*u+v*v))
 px(a+i,b+j,m<-.35?['#5b6b19','#829515','#b0c425','#e3df49'][R(cl(-m+q*.5-.24)*3)]:['#0d2926','#193832','#344739','#575539','#887648'][R(z*4)])
 }}
 let bend=t=>w*(.083*sin(t*T*.85)+.028*sin(t*T*1.7)),sides=w>=48
 function flow(a,len,r,path,k){
 for(let j=0;j<len;j++){
 let t=j/len,z=j/60*T-p,mid=path(t)+.5*sin(z+k),width=r*(1+.09*cos(z*2)+.16*exp(-j/7))
 for(let i=-R(width);i<=R(width);i++){
 let u=i/width,n=cos(i*.62+k+sin(z)*.32)+.5*sin(i*1.91+.5*sin(z*2))+sin(z*3+i*.25)*.42
 let l=cl(.14+.54*exp(-1*((u+.15)*2)**2)+.19*n+.3*exp(-j/5)+.24*max(0,sin(z+i*.21))**8)
 px(mid+i,a+j,['#205f52','#31785e','#499372','#64ae85','#88cc99','#ace4ae','#d3efbf','#fff9d7'][R(l*7)],cl(1.35-Math.abs(u)*.9+.14*n))
 }}}
 if(sides)for(let k of [-1,1]){
 let z=k<0?.19:.52,b=R(z*h),r=R(w*.104)
 flow(b,h-b,w*.075,t=>bend(z)+k*w*(.07+.26*smooth(t*3)+.04*sin(t*8)),k+4)
 rock(k*w*.26,b+h*.24,r,5+k)
 rock(k*w*.43,h-r*.5,r+2,k+10)}
 flow(0,h,w*(sides?.166:.33),bend,seed)
 for(let i=0;i<w;i++){
 let q=(i*.618+frame/24)%1
 px((rand(i)-.5)*w*(.6+q*.72),h+q*9,'#fff4c2',sin(q*PI)*.65,2+R(rand(i+7)*6))}
 for(let k=0;k<(sides?3:1);k++){
 let a=k?bend(k===1?.19:.52)+(k===1?-1:1)*w*.37:bend(1),r=w*(k?.1:sides?.21:.33)
 for(let j=0;j<r*2;j++){
 let t=(frame/24*(1+j%2)+rand(j+17*k))%1
 px(a+(rand(j+3)-.5)*(r*2+10)*(.6+t),h-4*t*(1-t)*(4+rand(j+80)*14),'#fffadd',sin(t*PI),1,2)}
 for(let j=-r;j<=r;j+=2){
 let b=R(1.5+min(r*.25,4)*(.6+.4*sin(j*1.2+p*2))*cl(1-Math.abs(j/r))),v=h-1+sin(j*.7+p*3)
 blob(a+j,v,b,'#92bb93');blob(a+j,v-1,b-1,'#e6e8b1');blob(a+j-1,v-2,max(1,b-2),'#fff9d8')}}
 d.restore()
}
if(typeof module!=='undefined')module.exports=drawSpring
