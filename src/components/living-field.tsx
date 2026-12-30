"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { cropSrc } from "./ui";

/**
 * Client photographs only. `horizon` is where the crop starts, from the top of
 * the image: wind moves the plants below it and leaves the sky and trees still.
 */
const scenes = [
  { image: "field-gloria", name: "Gloria", crop: "Sugar beans", href: "/seeds/sugar-beans/gloria", alt: "A field of Gloria sugar beans beneath a wooded hill, photographed by Tocek", focus: [0.5, 0.42], horizon: 0.32 },
  { image: "field-sorghum", name: "Macia", crop: "Sorghum", href: "/seeds/sorghum/macia", alt: "A field of Macia sorghum under a blue sky, photographed by Tocek", focus: [0.5, 0.6], horizon: 0.42 },
  { image: "field-harvest", name: "Ready to harvest", crop: "Wheat", href: "/seeds/wheat", alt: "A ripe wheat field running up to a line of hills, photographed by Tocek", focus: [0.5, 0.55], horizon: 0.36 },
] as const;
const HOLD = 7000;

const vertex = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const fragment = `precision highp float;
varying vec2 v;
uniform sampler2D a,b;
uniform vec2 res,sa,sb,fa,fb,ptr;
uniform float ha,hb,t,mixv,touch,lift;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 field(sampler2D tex,vec2 size,vec2 focus,float horizon){
 float ra=res.x/res.y,ia=size.x/size.y;
 vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);
 s*=.955-lift*.06;
 vec2 uv=v*s+(1.-s)*focus;
 float depth=smoothstep(horizon,horizon+.75,uv.y);
 float gust=noise(vec2(uv.x*2.2-t*.42,uv.y*3.+t*.08));
 float sway=sin(uv.x*17.-t*1.5+uv.y*9.)*.55+sin(uv.x*41.-t*2.3+uv.y*23.)*.25;
 float near=touch*exp(-dot((v-ptr)*vec2(ra,1.),(v-ptr)*vec2(ra,1.))*22.);
 float bend=(sway*(.35+gust)*.0042+(gust-.5)*.005)*depth;
 bend+=near*depth*.010*sin(t*5.-length(v-ptr)*24.);
 uv+=vec2(bend,abs(bend)*.35);
 vec3 c=texture2D(tex,uv).rgb;
 return c*(1.+(gust-.45)*.16*depth);
}
void main(){
 vec3 c=field(a,sa,fa,ha);
 if(mixv>0.){
  float edge=v.x*.62+noise(v*vec2(3.,7.)+t*.12)*.38;
  float m=1.-smoothstep(mixv*1.3-.3,mixv*1.3,edge);
  c=mix(c,field(b,sb,fb,hb),m);
 }
 gl_FragColor=vec4(c,1.);
}`;

export function LivingField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const target = useRef(0);
  const stopped = useRef(false);
  const choose = (i: number) => {
    target.current = i;
    setActive(i);
  };

  useEffect(() => {
    stopped.current = paused;
  }, [paused]);

  useEffect(() => {
    if (!live || paused) return;
    const id = setTimeout(() => choose((active + 1) % scenes.length), HOLD);
    return () => clearTimeout(id);
  }, [active, live, paused]);

  useEffect(() => {
    const el = canvas.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = el.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const compile = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const at = Object.fromEntries(
      ["a", "b", "res", "sa", "sb", "fa", "fb", "ptr", "ha", "hb", "t", "mixv", "touch", "lift"].map((n) => [n, u(n)]),
    );
    gl.uniform1i(at.a, 0);
    gl.uniform1i(at.b, 1);

    let disposed = false;
    const loaded: ({ texture: WebGLTexture; size: [number, number] } | null)[] = scenes.map(() => null);
    const requested = new Set<number>();
    const load = (i: number) => {
      if (requested.has(i)) return;
      requested.add(i);
      const image = new window.Image();
      image.onload = () => {
        if (disposed) return;
        const texture = gl.createTexture()!;
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
        for (const [k, value] of [
          [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
          [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
          [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
          [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
        ])
          gl.texParameteri(gl.TEXTURE_2D, k, value);
        loaded[i] = { texture, size: [image.naturalWidth, image.naturalHeight] };
        if (i === 0) {
          setLive(true);
          wake();
        }
      };
      image.src = `/_next/image?url=${encodeURIComponent(cropSrc(scenes[i].image))}&w=${innerWidth < 760 ? 1080 : 1920}&q=75`;
    };

    let from = 0, to = 0, blend = 0, clock = 0, last = 0, frame = 0, visible = true, touch = 0;
    const pointer = [0.5, 0.5];
    let pointerActive = false;
    const resize = () => {
      const scale = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.5 : 1.25);
      el.width = Math.round(el.clientWidth * scale);
      el.height = Math.round(el.clientHeight * scale);
      gl.viewport(0, 0, el.width, el.height);
      wake();
    };
    const draw = (now: number) => {
      frame = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (!stopped.current) clock += dt;
      if (blend === 0 && target.current !== from && loaded[target.current]) to = target.current;
      if (to !== from) {
        blend = Math.min(1, blend + dt / 1.7);
        if (blend === 1) {
          from = to;
          blend = 0;
        }
      }
      touch += ((pointerActive && !stopped.current ? 1 : 0) - touch) * Math.min(1, dt * 3);
      const A = loaded[from], B = loaded[to] || A;
      if (A && B) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, A.texture);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, B.texture);
        gl.uniform2f(at.res, el.width, el.height);
        gl.uniform2f(at.sa, ...A.size);
        gl.uniform2f(at.sb, ...B.size);
        gl.uniform2f(at.fa, scenes[from].focus[0], scenes[from].focus[1]);
        gl.uniform2f(at.fb, scenes[to].focus[0], scenes[to].focus[1]);
        gl.uniform2f(at.ptr, pointer[0], pointer[1]);
        gl.uniform1f(at.ha, scenes[from].horizon);
        gl.uniform1f(at.hb, scenes[to].horizon);
        gl.uniform1f(at.t, clock);
        gl.uniform1f(at.mixv, blend * blend * (3 - 2 * blend));
        gl.uniform1f(at.touch, touch);
        gl.uniform1f(at.lift, Math.min(1, scrollY / innerHeight));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!stopped.current || to !== from || target.current !== from) wake();
    };
    const wake = () => {
      if (!frame && visible && !document.hidden && !disposed) frame = requestAnimationFrame(draw);
    };
    const hero = el.closest("section")!;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      pointer[0] = (e.clientX - box.left) / box.width;
      pointer[1] = (e.clientY - box.top) / box.height;
      pointerActive = true;
    };
    const leave = () => (pointerActive = false);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watcher.observe(el);
    const size = new ResizeObserver(resize);
    size.observe(el);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", wake);
    addEventListener("scroll", wake, { passive: true });
    // Also restarts drawing after pause/play or a manual scene change.
    hero.addEventListener("click", wake);
    const lost = (e: Event) => {
      e.preventDefault();
      setLive(false);
    };
    el.addEventListener("webglcontextlost", lost);
    load(0);
    const rest = setTimeout(() => scenes.forEach((_, i) => load(i)), 2500);
    return () => {
      disposed = true;
      clearTimeout(rest);
      cancelAnimationFrame(frame);
      watcher.disconnect();
      size.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("click", wake);
      document.removeEventListener("visibilitychange", wake);
      removeEventListener("scroll", wake);
      el.removeEventListener("webglcontextlost", lost);
      loaded.forEach((entry) => entry && gl.deleteTexture(entry.texture));
      gl.deleteProgram(program);
    };
  }, []);

  const scene = scenes[active];
  // The photograph stays underneath as the first paint and the no-WebGL view.
  const still = live ? scenes[0] : scene;
  return (
    <>
      <div className="photo living-field">
        <Image src={cropSrc(still.image)} alt={scene.alt} fill sizes="100vw" preload={still === scenes[0]} quality={75} />
        <canvas ref={canvas} className={live ? "is-live" : ""} aria-hidden="true" />
      </div>
      <div className="hero-shade" />
      <div className="field-switch">
        <Link href={scene.href} className="field-switch-name">
          <span>{scene.crop}</span>
          <b key={scene.name}>{scene.name}</b>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <div role="group" aria-label="Choose a field">
          {scenes.map((s, i) => (
            <button
              key={s.name}
              aria-label={`Show the ${s.crop.toLowerCase()} field`}
              aria-pressed={active === i}
              className={live && !paused ? "is-running" : ""}
              onClick={() => choose(i)}
            >
              <Image src={cropSrc(s.image)} alt="" width={64} height={64} />
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="30" pathLength="1" style={{ animationDuration: `${HOLD}ms` }} />
              </svg>
            </button>
          ))}
          {live && (
            <button className="field-pause" aria-label={paused ? "Play field motion" : "Pause field motion"} onClick={() => setPaused(!paused)}>
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
