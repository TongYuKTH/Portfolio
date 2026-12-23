// Sample a closed tube along a trefoil. Project each circular section as an ellipse.
(() => {
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const {sin, cos, PI, hypot} = Math;
  const tau = 2 * PI;
  let yaw = -.33, pitch = .44, drag, frame;
  function point(t) {
    const x = sin(t) + 2*sin(2*t), y = cos(t) - 2*cos(2*t), z = 1.17*sin(3*t);
    const u = x*cos(yaw) - z*sin(yaw), w = z*cos(yaw) + x*sin(yaw);
    const v = y*cos(pitch) - w*sin(pitch);
    return [u*.94 + v*.342, v*.94 - u*.342, w*cos(pitch)+y*sin(pitch)];
  }
  function draw() {
    frame = null;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const density = Math.max(2,devicePixelRatio);
    canvas.width = Math.round(w*density);
    canvas.height = Math.round(h*density);
    const sections = [];
    let left=Infinity, right=-Infinity, top=Infinity, bottom=-Infinity;
    for(let i=0; i<252; i++) {
      const t = i*tau/252;
      const [x,y,z] = point(t);
      const a = point(t+.001), b = point(t-.001);
      const dx=a[0]-b[0], dy=a[1]-b[1], dz=a[2]-b[2];
      const r = .84 + .15*cos(t*3+.4);
      const k = Math.abs(dz)/hypot(dx,dy,dz);
      const angle = Math.atan2(-dx,dy);
      const rx = r*hypot(cos(angle),k*sin(angle)), ry=r*hypot(sin(angle),k*cos(angle));
      left=Math.min(left,x-rx); right=Math.max(right,x+rx);
      top=Math.min(top,y-ry); bottom=Math.max(bottom,y+ry);
      sections.push({x,y,z,r,k,angle});
    }
    const scale=.98*Math.min(w/(right-left),h/(bottom-top));
    ctx.scale(density,density);
    ctx.translate(w/2,h/2);
    ctx.scale(scale,scale);
    ctx.translate(-(right+left)/2,-(bottom+top)/2);
    ctx.strokeStyle='#233dff';
    ctx.lineWidth=Math.max(.85/scale,.019);
    for(const s of sections.sort((a,b)=>a.z-b.z)) {
      ctx.beginPath();
      ctx.ellipse(s.x,s.y,s.r,s.r*s.k,s.angle,0,tau);
      ctx.stroke();
    }
  }
  function schedule(){ if(!frame) frame=requestAnimationFrame(draw); }
  new ResizeObserver(schedule).observe(canvas);
  canvas.onpointerdown = e => {
    if(!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
  };
  canvas.onpointermove = e => {
    if(!e.isPrimary || !drag) return;
    yaw=drag.yaw+(e.clientX-drag.x)*.012;
    pitch=drag.pitch+(e.clientY-drag.y)*.012;
    schedule();
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown = e => {
    switch(e.key){
      case 'ArrowLeft': yaw-=.13; break;
      case 'ArrowRight': yaw+=.13; break;
      case 'ArrowUp': pitch-=.13; break;
      case 'ArrowDown': pitch+=.13; break;
      case 'Home': yaw=-.33; pitch=.44; break;
      default: return;
    }
    e.preventDefault(); schedule();
  };
})();
