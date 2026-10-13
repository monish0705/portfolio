'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { experience } from '@/lib/experience';

// Vertex waves deform the surface; fragment bands travel along the knot's UVs.
const vertexShader = `
uniform float uTime; uniform float uEnergy; uniform float uSpread;
varying vec3 vNormal; varying vec3 vView; varying vec2 vUv;
void main(){
  vUv=uv;
  float wave=sin(position.x*3.2+uTime*.65)*sin(position.y*2.8-uTime*.4)*sin(position.z*3.5+uTime*.3);
  vec3 p=position+normal*wave*(.045+uEnergy*.025); p.xy*=1.0+uSpread*.045;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vNormal=normalize(normalMatrix*normal); vView=normalize(-mv.xyz);
  gl_Position=projectionMatrix*mv;
}`;
const fragmentShader = `
uniform float uTime; uniform float uEnergy; uniform float uHue; uniform float uOpacity;
varying vec3 vNormal; varying vec3 vView; varying vec2 vUv;
void main(){
  vec3 n=normalize(vNormal); float rim=pow(1.0-abs(dot(n,normalize(vView))),2.2);
  vec3 accent=mix(vec3(.24,.86,1.),vec3(.53,.38,1.),uHue*.65);
  float rib=pow(.5+.5*sin(vUv.x*1050.0),18.0);
  float flow=pow(.5+.5*sin(vUv.x*31.4159-uTime*.8),22.0);
  float light=max(0.,dot(n,normalize(vec3(-.4,.9,1.))));
  float spec=pow(max(0.,dot(reflect(-normalize(vec3(-.4,.9,1.)),n),normalize(vView))),36.);
  vec3 base=mix(vec3(.012,.035,.055),vec3(.18,.3,.34),light);
  vec3 color=base+accent*(rim*.85+rib*.28+flow*.33)+vec3(.68,.88,.93)*spec*.8+accent*uEnergy*.1;
  gl_FragColor=vec4(color,uOpacity);
}`;
const particleVertex = `uniform float uTime; uniform float uEnergy; varying float vAlpha;
void main(){vec3 p=position; p.y+=sin(uTime*.15+p.x)*.07; p.x+=cos(uTime*.12+p.y)*.04; vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=(1.8+uEnergy)*min(1.5,8./-mv.z); vAlpha=.25+.3*sin(position.x*12.);}`;
const particleFragment = `varying float vAlpha; void main(){float d=length(gl_PointCoord-.5); if(d>.5)discard; gl_FragColor=vec4(.4,.77,.88,(1.-d*2.)*vAlpha);}`;

// Sample sustained frame times after warm-up; lower pixel cost once if needed.
function AdaptiveQuality({ paused }: { paused: boolean }) {
  const { setDpr, size } = useThree();
  const sample = useRef({ warmup: 0, elapsed: 0, frames: 0, lowered: false });
  useEffect(() => { setDpr(size.width < 761 ? 1 : Math.min(devicePixelRatio, 1.4)); sample.current = { warmup: 0, elapsed: 0, frames: 0, lowered: false }; }, [setDpr, size.width]);
  useFrame((_, delta) => {
    const s = sample.current;
    if (paused || s.lowered || size.width < 761) return;
    if (delta > .25) { s.elapsed = 0; s.frames = 0; return; }
    s.warmup += delta;
    if (s.warmup < 3) return;
    s.elapsed += delta; s.frames++;
    if (s.elapsed >= 2) {
      if (s.elapsed / s.frames > 1 / 32) { setDpr(1); s.lowered = true; }
      s.elapsed = 0; s.frames = 0;
    }
  });
  return null;
}

function Sculpture({ still, onReady }: { still: boolean; onReady: () => void }) {
  const root = useRef<THREE.Group>(null), knot = useRef<THREE.Mesh>(null), nodes = useRef<THREE.InstancedMesh>(null), lines = useRef<THREE.LineSegments>(null);
  const surface = useRef<THREE.ShaderMaterial>(null), particleMaterial = useRef<THREE.ShaderMaterial>(null);
  const { viewport, invalidate, size } = useThree();
  const mobile = size.width < 761;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetScale = useMemo(() => new THREE.Vector3(), []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uEnergy: { value: 0 }, uSpread: { value: 0 }, uHue: { value: 0 }, uOpacity: { value: 1 } }), []);
  const particleUniforms = useMemo(() => ({ uTime: { value: 0 }, uEnergy: { value: 0 } }), []);
  const particleGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry(), values = new Float32Array(210 * 3);
    for (let i = 0; i < 210; i++) { values[i * 3] = Math.sin(i * 127.1) * 9; values[i * 3 + 1] = Math.sin(i * 311.7) * 5; values[i * 3 + 2] = -2 - (i % 9) * .4; }
    g.setAttribute('position', new THREE.BufferAttribute(values, 3)); return g;
  }, []);
  const nodeCount = mobile ? 16 : 28;
  const lineGeometry = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(28 * 6), 3)); return g; }, []);
  const age = useRef(0);
  useEffect(() => { onReady(); return () => { particleGeometry.dispose(); lineGeometry.dispose(); }; }, [onReady, particleGeometry, lineGeometry]);
  useEffect(() => { const change = () => invalidate(); window.addEventListener('experience:change', change); invalidate(); return () => window.removeEventListener('experience:change', change); }, [invalidate, still]);
  useFrame((_, delta) => {
    if (!root.current || !knot.current || !nodes.current || !lines.current || !surface.current || !particleMaterial.current) return;
    const uniforms = surface.current.uniforms, particleUniforms = particleMaterial.current.uniforms;
    const geometry = lines.current.geometry;
    const e = experience, dt = Math.min(delta, .04), smoothing = still ? 1 : 1 - Math.exp(-dt * 4);
    if (!still) age.current += dt;
    const time = age.current;
    const x = mobile ? .06 * viewport.width : e.x * viewport.width;
    const y = mobile && e.chapter === 0 ? -viewport.height * .23 : e.y * viewport.height;
    root.current.position.x = THREE.MathUtils.lerp(root.current.position.x, x, smoothing);
    root.current.position.y = THREE.MathUtils.lerp(root.current.position.y, y, smoothing);
    const scale = e.scale * (mobile ? .55 : 1.04);
    root.current.scale.lerp(targetScale.setScalar(scale), smoothing);
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, .22 + (still ? 0 : e.pointerY * .2) + e.spread * .16, smoothing);
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, -.28 + (still ? 0 : e.pointerX * .28) + e.spread * .45, smoothing);
    root.current.rotation.z = -.22 + (still ? 0 : Math.sin(time * .15) * .08);
    knot.current.rotation.z = e.spread * .18;
    uniforms.uTime.value = time; uniforms.uEnergy.value = THREE.MathUtils.lerp(uniforms.uEnergy.value, still ? 0 : e.energy, smoothing);
    uniforms.uSpread.value = e.spread; uniforms.uHue.value = e.hue;
    uniforms.uOpacity.value = THREE.MathUtils.lerp(uniforms.uOpacity.value, mobile && e.chapter > 0 ? e.opacity * .38 : e.opacity, smoothing);
    particleUniforms.uTime.value = time; particleUniforms.uEnergy.value = uniforms.uEnergy.value;
    const positions = geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < nodeCount; i++) {
      const t = i / nodeCount * Math.PI * 2, radius = 2.08 + e.spread * .42;
      const phase = still ? 0 : Math.sin(time * .22 + i) * .045;
      const px = Math.cos(t) * radius, py = Math.sin(t) * radius * .66, pz = Math.sin(t * 3) * (.3 + e.spread * .3) + phase;
      dummy.position.set(px, py, pz); dummy.scale.setScalar(i % 4 === 0 ? .027 : .013); dummy.updateMatrix(); nodes.current.setMatrixAt(i, dummy.matrix);
      positions.set([px, py, pz, Math.cos(t + Math.PI * 2 / nodeCount) * radius, Math.sin(t + Math.PI * 2 / nodeCount) * radius * .66, Math.sin((t + Math.PI * 2 / nodeCount) * 3) * (.3 + e.spread * .3)], i * 6);
    }
    nodes.current.instanceMatrix.needsUpdate = true; geometry.attributes.position.needsUpdate = true; geometry.setDrawRange(0, nodeCount * 2);
    (lines.current.material as THREE.LineBasicMaterial).opacity = uniforms.uOpacity.value * (.12 + e.spread * .08);
    (nodes.current.material as THREE.MeshBasicMaterial).opacity = uniforms.uOpacity.value * .9;
  });
  return <>
    <points geometry={particleGeometry} frustumCulled={false}><shaderMaterial ref={particleMaterial} vertexShader={particleVertex} fragmentShader={particleFragment} uniforms={particleUniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></points>
    <group ref={root} position={[viewport.width * .21, 0, 0]}>
      <mesh ref={knot}><torusKnotGeometry args={[1.15, .285, mobile ? 160 : 256, mobile ? 16 : 24, 2, 3]}/><shaderMaterial ref={surface} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} transparent side={THREE.DoubleSide}/></mesh>
      <instancedMesh ref={nodes} args={[undefined, undefined, nodeCount]} frustumCulled={false}><sphereGeometry args={[1, 8, 6]}/><meshBasicMaterial color="#a5ecff" transparent/></instancedMesh>
      <lineSegments ref={lines} geometry={lineGeometry} frustumCulled={false}><lineBasicMaterial color="#7197b2" transparent opacity={.2}/></lineSegments>
    </group>
  </>;
}
export default function UniverseScene({ paused, onReady, onFailure }: { paused: boolean; onReady: () => void; onFailure: () => void }) {
  const [visible, setVisible] = useState(true);
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => { const change = () => setVisible(!document.hidden); document.addEventListener('visibilitychange', change); return () => { document.removeEventListener('visibilitychange', change); cleanup.current?.(); }; }, []);
  return <div className="scene-container"><Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 8.4], fov: 43 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} frameloop={paused || !visible ? 'demand' : 'always'} fallback={null} onCreated={({ gl }) => { const canvas = gl.domElement; const lost = (event: Event) => { event.preventDefault(); onFailure(); }; canvas.addEventListener('webglcontextlost', lost); cleanup.current = () => canvas.removeEventListener('webglcontextlost', lost); }}><AdaptiveQuality paused={paused || !visible}/><Sculpture still={paused} onReady={onReady}/></Canvas></div>;
}
