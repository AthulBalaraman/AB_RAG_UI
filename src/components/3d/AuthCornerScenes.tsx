import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RotatingOctahedron({ color, emissive }: { color: string; emissive: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.4;
    ref.current.rotation.y = state.clock.elapsedTime * 0.6;
    ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.1);
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} wireframe emissive={emissive} emissiveIntensity={0.5} transparent opacity={0.6} />
    </mesh>
  );
}

function RotatingTorus({ color, emissive }: { color: string; emissive: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.rotation.z = state.clock.elapsedTime * 0.5;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[0.8, 0.15, 16, 48]} />
      <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={0.6} transparent opacity={0.5} />
    </mesh>
  );
}

function RotatingIcosahedron({ color, emissive }: { color: string; emissive: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.5;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.5;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.9, 0]} />
      <meshStandardMaterial color={color} wireframe emissive={emissive} emissiveIntensity={0.4} transparent opacity={0.5} />
    </mesh>
  );
}

function RotatingTetrahedron({ color, emissive }: { color: string; emissive: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.6;
    ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.08);
  });
  return (
    <mesh ref={ref}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} wireframe emissive={emissive} emissiveIntensity={0.5} transparent opacity={0.55} />
    </mesh>
  );
}

function MiniCanvas({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`} style={{ width: 160, height: 160 }}>
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[3, 3, 3]} color="#EC4899" intensity={1.5} />
        <pointLight position={[-3, -3, 2]} color="#8B5CF6" intensity={1} />
        {children}
      </Canvas>
    </div>
  );
}

export default function AuthCornerScenes() {
  return (
    <>
      <MiniCanvas className="top-4 left-4">
        <RotatingOctahedron color="#EC4899" emissive="#EC4899" />
      </MiniCanvas>
      <MiniCanvas className="top-4 right-4">
        <RotatingTorus color="#8B5CF6" emissive="#8B5CF6" />
      </MiniCanvas>
      <MiniCanvas className="bottom-4 left-4">
        <RotatingIcosahedron color="#06B6D4" emissive="#06B6D4" />
      </MiniCanvas>
      <MiniCanvas className="bottom-4 right-4">
        <RotatingTetrahedron color="#EC4899" emissive="#8B5CF6" />
      </MiniCanvas>
    </>
  );
}
