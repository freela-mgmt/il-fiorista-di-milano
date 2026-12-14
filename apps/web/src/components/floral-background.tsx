'use client';
import { useEffect, useRef, useState } from 'react';

// The canvas displaces an actual licensed photograph; it does not draw a substitute image.
export function FloralBackground({ src, pause, resume }: {src:string;pause:string;resume:string}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused,setPaused] = useState(false);
  useEffect(() => {
    const target = canvas.current;
    if (!target || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gl = target.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:false});
    if (!gl) return;
    const shader=(kind:number,source:string)=>{const s=gl.createShader(kind)!;gl.shaderSource(s,source);gl.compileShader(s);return s;};
    const vertex=shader(gl.VERTEX_SHADER,'attribute vec2 point; varying vec2 uv; void main(){ uv=point*.5+.5; gl_Position=vec4(point,0.,1.); }');
    const fragment=shader(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 uv; uniform sampler2D photo; uniform vec2 pointer; uniform vec2 force; uniform vec2 crop; void main(){vec2 p=uv; vec2 delta=p-pointer; float weight=exp(-dot(delta,delta)*18.); p-=force*weight; p=(p-.5)*crop+.5; gl_FragColor=texture2D(photo,vec2(p.x,1.-p.y));}');
    const program=gl.createProgram()!;gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);gl.useProgram(program);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const attribute=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
    const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    let frame=0,ready=false,lastX=.5,lastY=.5,x=.5,y=.5,fx=0,fy=0;
    const image=new Image();image.src=src.replace('34808312.webp',matchMedia('(max-width:640px)').matches?'hero-mobile.webp':'hero-desktop.webp');
    const resize=()=>{const box=target.getBoundingClientRect();const scale=Math.min(1,800/Math.max(box.width,box.height));target.width=Math.max(1,Math.round(box.width*scale));target.height=Math.max(1,Math.round(box.height*scale));gl.viewport(0,0,target.width,target.height);};
    const draw=()=>{frame=0;if(!ready||document.hidden)return;resize();fx*=.94;fy*=.94;const ratio=target.width/target.height,imRatio=image.width/image.height;gl.uniform2f(gl.getUniformLocation(program,'pointer'),x,1-y);gl.uniform2f(gl.getUniformLocation(program,'force'),fx,fy);gl.uniform2f(gl.getUniformLocation(program,'crop'),ratio<imRatio?ratio/imRatio:1,ratio>imRatio?imRatio/ratio:1);gl.drawArrays(gl.TRIANGLES,0,6);if(Math.abs(fx)+Math.abs(fy)>.0001)frame=requestAnimationFrame(draw);};
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw);};
    image.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);ready=true;schedule();};
    const move=(e:PointerEvent)=>{const b=target.getBoundingClientRect();x=e.clientX/b.width;y=e.clientY/b.height;fx=Math.max(-.08,Math.min(.08,fx+(x-lastX)*.2));fy=Math.max(-.08,Math.min(.08,fy+(lastY-y)*.2));lastX=x;lastY=y;schedule();};
    const visible=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else schedule();};
    window.addEventListener('pointermove',move,{passive:true});window.addEventListener('resize',schedule);document.addEventListener('visibilitychange',visible);
    return()=>{cancelAnimationFrame(frame);image.onload=null;window.removeEventListener('pointermove',move);window.removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',visible);gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment);};
  },[src,paused]);
  return <><canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${paused?'hidden':''}`}/><button aria-pressed={paused} onClick={()=>setPaused(!paused)} className="absolute bottom-5 left-5 z-20 flex min-h-11 max-w-[70%] items-center border border-ink bg-paper/95 px-3 py-2 font-display text-[10px] not-italic text-ink">{paused?resume:pause}</button></>;
}
