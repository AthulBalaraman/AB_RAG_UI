import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingRing({ radius, speed, color, yOffset }: { radius: number; speed: number; color: string; yOffset: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
    ref.current.rotation.y = state.clock.elapsedTime * speed;
    ref.current.position.y = yOffset + Math.sin(state.clock.elapsedTime * speed * 0.7) * 0.3;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} transparent opacity={0.6} />
    </mesh>
  );
}

function AuthParticles({ count = 300 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 5;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  const colors = useMemo(() => {
    const col = new Float32Array(count * 3);
    const pink = new THREE.Color("#EC4899");
    const violet = new THREE.Color("#8B5CF6");
    const cyan = new THREE.Color("#06B6D4");
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const c = t < 0.5 ? pink.clone().lerp(violet, t * 2) : violet.clone().lerp(cyan, (t - 0.5) * 2);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return col;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.2;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.7} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function LockCore() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
    ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05);
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#8B5CF6" wireframe emissive="#EC4899" emissiveIntensity={0.4} transparent opacity={0.5} />
    </mesh>
  );
}

export default function AuthScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
        <ambientLight intensity={0.1} />
        <pointLight position={[5, 5, 5]} color="#EC4899" intensity={2} />
        <pointLight position={[-5, -3, 3]} color="#8B5CF6" intensity={1.5} />
        <pointLight position={[0, 3, -5]} color="#06B6D4" intensity={0.8} />
        <LockCore />
        <FloatingRing radius={2} speed={0.4} color="#EC4899" yOffset={0} />
        <FloatingRing radius={2.5} speed={-0.3} color="#8B5CF6" yOffset={0.2} />
        <FloatingRing radius={3} speed={0.2} color="#06B6D4" yOffset={-0.1} />
        <AuthParticles count={300} />
      </Canvas>
    </div>
  );
}
