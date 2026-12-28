import { useEffect, useRef } from "react";

// A slow thermal image behind the glass. The pointer leaves a warm patch, the
// way a hand would. It is decoration only: a CSS gradient stands in without
// WebGL, and it holds still for reduced motion and on touch devices.
const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAGMENT = `
precision mediump float;
uniform vec2 size; uniform float time; uniform vec2 hand; uniform float heat; uniform float shift;
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<4;i++){v+=a*noise(p);p=p*1.9+7.3;a*=.48;}return v;}
vec3 ramp(float t){
  vec3 c=mix(vec3(.018,.03,.11),vec3(.05,.15,.66),smoothstep(.0,.42,t));
  c=mix(c,vec3(.62,.05,.17),smoothstep(.44,.62,t));
  c=mix(c,vec3(1.,.33,.1),smoothstep(.6,.8,t));
  return mix(c,vec3(1.,.52,.2),smoothstep(.84,1.1,t));}
void main(){
  vec2 uv=gl_FragCoord.xy/size; vec2 q=vec2(uv.x*size.x/size.y,uv.y)*1.25; q.y-=shift; float t=time*.035;
  vec2 w=vec2(fbm(q+t),fbm(q-t+4.));
  float v=fbm(q*1.1+w*1.7+vec2(t,-t*.6));
  v=smoothstep(.28,.92,v)*.86;
  vec2 d=(uv-hand)*vec2(size.x/size.y,1.);
  v+=.34*exp(-dot(d,d)*7.);
  v*=heat;
  gl_FragColor=vec4(ramp(v)+(hash(gl_FragCoord.xy+time)-.5)*.02,1.);
}`;

function start(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return () => {};
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const uniform = Object.fromEntries(["size", "time", "hand", "heat", "shift"].map((name) => [name, gl.getUniformLocation(program, name)]));

  const still = matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches;
  const hand = { x: 0.72, y: 0.62 };
  const aim = { ...hand };
  let heat = 1;
  let shift = 0;
  let last = 0;
  let frame = 0;

  // Hot behind the headline and the sign-off, cooler behind the reading in between.
  const targetHeat = () => {
    const left = document.documentElement.scrollHeight - innerHeight - scrollY;
    const edge = Math.min(scrollY, Math.max(0, left)) / (innerHeight * 0.8);
    return 1 - 0.32 * Math.min(1, edge);
  };
  const targetShift = () => (scrollY / innerHeight) * 0.3;

  const draw = (time) => {
    gl.uniform2f(uniform.size, canvas.width, canvas.height);
    gl.uniform1f(uniform.time, time);
    gl.uniform2f(uniform.hand, hand.x, hand.y);
    gl.uniform1f(uniform.heat, heat);
    gl.uniform1f(uniform.shift, shift);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.classList.add("is-live");
  };
  const resize = () => {
    const scale = 0.3;
    canvas.width = Math.max(2, Math.round(innerWidth * scale));
    canvas.height = Math.max(2, Math.round(innerHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (still) redraw();
  };
  const redraw = () => {
    heat = targetHeat();
    shift = targetShift();
    draw(40);
  };
  const move = (event) => {
    aim.x = event.clientX / innerWidth;
    aim.y = 1 - event.clientY / innerHeight;
  };
  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (now - last < 33) return;
    last = now;
    hand.x += (aim.x - hand.x) * 0.06;
    hand.y += (aim.y - hand.y) * 0.06;
    heat += (targetHeat() - heat) * 0.08;
    shift += (targetShift() - shift) * 0.12;
    draw(40 + now / 1000);
  };

  addEventListener("resize", resize);
  resize();
  if (still) addEventListener("scroll", redraw, { passive: true });
  else {
    addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(loop);
  }
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("resize", resize);
    removeEventListener("scroll", redraw);
    removeEventListener("pointermove", move);
  };
}

export default function Field() {
  const ref = useRef(null);
  useEffect(() => start(ref.current), []);
  return (
    <div className="field" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
