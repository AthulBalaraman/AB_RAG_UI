import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** A rotating wireframe torus knot — looks like a data pipeline loop */
function DataPipelineKnot() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.12;
    ref.current.rotation.y = state.clock.elapsedTime * 0.18;
  });
  return (
    <mesh ref={ref} position={[-4, -1, -2]}>
      <torusKnotGeometry args={[1.2, 0.35, 128, 16, 2, 3]} />
      <meshStandardMaterial
        color="#8B5CF6"
        emissive="#8B5CF6"
        emissiveIntensity={0.3}
        wireframe
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

/** Rotating wireframe icosahedron — represents distributed nodes */
function DistributedSphere() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * -0.1;
    ref.current.rotation.z = state.clock.elapsedTime * 0.08;
  });
  return (
    <mesh ref={ref} position={[4.5, 1.5, -1.5]}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshStandardMaterial
        color="#06B6D4"
        emissive="#06B6D4"
        emissiveIntensity={0.25}
        wireframe
        transparent
        opacity={0.2}
      />
    </mesh>
  );
}

/** A double helix made of small spheres — represents streaming data */
function DataHelix() {
  const groupRef = useRef<THREE.Group>(null!);

  const spheres = useMemo(() => {
    const arr: { pos: [number, number, number]; strand: number }[] = [];
    for (let i = 0; i < 40; i++) {
      const t = (i / 40) * Math.PI * 4;
      const y = (i / 40) * 6 - 3;
      arr.push({ pos: [Math.cos(t) * 0.6, y, Math.sin(t) * 0.6], strand: 0 });
      arr.push({ pos: [Math.cos(t + Math.PI) * 0.6, y, Math.sin(t + Math.PI) * 0.6], strand: 1 });
    }
    return arr;
  }, []);

  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <group ref={groupRef} position={[0, 0, -3]}>
      {spheres.map((s, i) => (
        <mesh key={i} position={s.pos}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial
            color={s.strand === 0 ? "#EC4899" : "#06B6D4"}
            emissive={s.strand === 0 ? "#EC4899" : "#06B6D4"}
            emissiveIntensity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Floating rings — represent connectivity/APIs */
function FloatingRings() {
  const g1 = useRef<THREE.Mesh>(null!);
  const g2 = useRef<THREE.Mesh>(null!);
  const g3 = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    g1.current.rotation.x = t * 0.15;
    g1.current.rotation.z = t * 0.1;
    g2.current.rotation.y = t * 0.12;
    g2.current.rotation.x = t * -0.08;
    g3.current.rotation.z = t * 0.2;
    g3.current.rotation.y = t * -0.1;
  });

  return (
    <>
      <mesh ref={g1} position={[-3, 2, -1]}>
        <torusGeometry args={[0.8, 0.02, 16, 64]} />
        <meshStandardMaterial color="#EC4899" emissive="#EC4899" emissiveIntensity={0.5} transparent opacity={0.3} />
      </mesh>
      <mesh ref={g2} position={[3, -2, 0]}>
        <torusGeometry args={[0.6, 0.02, 16, 64]} />
        <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.5} transparent opacity={0.3} />
      </mesh>
      <mesh ref={g3} position={[5, 0, -2]}>
        <torusGeometry args={[0.5, 0.015, 16, 64]} />
        <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={0.5} transparent opacity={0.25} />
      </mesh>
    </>
  );
}

/** Ambient floating particles */
function DriftParticles({ count = 200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const pink = new THREE.Color("#EC4899");
    const violet = new THREE.Color("#8B5CF6");
    const cyan = new THREE.Color("#06B6D4");
    const palette = [pink, violet, cyan];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(t * 0.4 + i * 0.7) * 0.0015;
      arr[i * 3] += Math.cos(t * 0.25 + i * 0.3) * 0.001;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = t * 0.008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function TechStackScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.1} />
        <pointLight position={[5, 3, 4]} color="#EC4899" intensity={1.2} />
        <pointLight position={[-5, -2, 3]} color="#8B5CF6" intensity={0.8} />
        <pointLight position={[0, 3, -2]} color="#06B6D4" intensity={0.6} />
        <DataPipelineKnot />
        <DistributedSphere />
        <DataHelix />
        <FloatingRings />
        <DriftParticles count={180} />
      </Canvas>
    </div>
  );
}
