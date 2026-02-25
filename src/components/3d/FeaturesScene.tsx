import { useRef, useMemo, useState, useCallback } from "react";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const DATA_SOURCE_INFO: Record<number, { name: string; type: string; status: string }> = {
  0: { name: "Central Hub", type: "Orchestrator", status: "Active" },
  1: { name: "PostgreSQL", type: "Relational DB", status: "Connected" },
  2: { name: "Qdrant", type: "Vector Store", status: "Syncing" },
  3: { name: "Neo4j", type: "Graph DB", status: "Connected" },
  4: { name: "Kafka", type: "Stream", status: "Live" },
  5: { name: "FastAPI", type: "API Gateway", status: "Online" },
  6: { name: "VertexAI", type: "ML Engine", status: "Ready" },
  7: { name: "LangGraph", type: "Agent Framework", status: "Active" },
  8: { name: "BAML", type: "AI Prompts", status: "Loaded" },
  9: { name: "Debezium", type: "CDC Pipeline", status: "Streaming" },
  10: { name: "Redis", type: "Cache", status: "Online" },
  11: { name: "S3 Bucket", type: "Object Store", status: "Mounted" },
  12: { name: "Embeddings", type: "Vector Index", status: "Indexed" },
  13: { name: "Webhook", type: "Event Trigger", status: "Listening" },
  14: { name: "Monitor", type: "Observability", status: "Tracking" },
  15: { name: "Auth Service", type: "Identity", status: "Secured" },
  16: { name: "Scheduler", type: "Cron Jobs", status: "Running" },
};

function Glitters({ count = 300 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null!);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      sz[i] = Math.random() * 0.5 + 0.1;
    }
    return [pos, sz];
  }, [count]);

  const colors = useMemo(() => {
    const col = new Float32Array(count * 3);
    const pink = new THREE.Color("#EC4899");
    const violet = new THREE.Color("#8B5CF6");
    const cyan = new THREE.Color("#06B6D4");
    const palette = [pink, violet, cyan];
    for (let i = 0; i < count; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return col;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    const posArray = mesh.current.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      posArray[i * 3 + 1] += Math.sin(t * 0.5 + i) * 0.002;
      posArray[i * 3] += Math.cos(t * 0.3 + i * 0.5) * 0.001;
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
    mesh.current.rotation.y = t * 0.01;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

interface NetworkModelProps {
  activeNode: number | null;
  onNodeClick: (index: number | null) => void;
}

function NetworkModel({ activeNode, onNodeClick }: NetworkModelProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const [hovered, setHovered] = useState<number | null>(null);

  const { nodes, edges } = useMemo(() => {
    const n: THREE.Vector3[] = [];
    n.push(new THREE.Vector3(0, 0, 0));
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      n.push(new THREE.Vector3(Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, (Math.random() - 0.5) * 0.5));
    }
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2 + 0.3;
      n.push(new THREE.Vector3(Math.cos(angle) * 2.4, Math.sin(angle) * 2.4, (Math.random() - 0.5) * 0.8));
    }

    const e: [number, number][] = [];
    for (let i = 1; i <= 6; i++) e.push([0, i]);
    for (let i = 7; i < 17; i++) {
      const closest = 1 + Math.floor(((i - 7) / 10) * 6) % 6;
      e.push([closest, i]);
      if (i < 16) e.push([i, i + 1]);
    }
    e.push([16, 7]);

    return { nodes: n, edges: e };
  }, []);

  const connectedEdges = useMemo(() => {
    if (activeNode === null) return new Set<number>();
    const set = new Set<number>();
    edges.forEach((e, idx) => {
      if (e[0] === activeNode || e[1] === activeNode) set.add(idx);
    });
    return set;
  }, [activeNode, edges]);

  const connectedNodes = useMemo(() => {
    if (activeNode === null) return new Set<number>();
    const set = new Set<number>([activeNode]);
    edges.forEach((e) => {
      if (e[0] === activeNode) set.add(e[1]);
      if (e[1] === activeNode) set.add(e[0]);
    });
    return set;
  }, [activeNode, edges]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>, idx: number) => {
    e.stopPropagation();
    onNodeClick(activeNode === idx ? null : idx);
  }, [activeNode, onNodeClick]);

  return (
    <group ref={groupRef}>
      {/* Edges */}
      {edges.map((edge, idx) => {
        const a = nodes[edge[0]];
        const b = nodes[edge[1]];
        const isHighlighted = connectedEdges.has(idx);
        const points = new Float32Array([a.x, a.y, a.z, b.x, b.y, b.z]);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
        return (
          <lineSegments key={`edge-${idx}`} geometry={geo}>
            <lineBasicMaterial
              color={isHighlighted ? "#EC4899" : "#8B5CF6"}
              transparent
              opacity={activeNode !== null ? (isHighlighted ? 1 : 0.1) : 0.35}
              linewidth={isHighlighted ? 2 : 1}
            />
          </lineSegments>
        );
      })}

      {/* Nodes */}
      {nodes.map((pos, i) => {
        const isActive = activeNode === i;
        const isConnected = connectedNodes.has(i);
        const isHovered = hovered === i;
        const dimmed = activeNode !== null && !isConnected;
        const scale = isActive ? 1.8 : isHovered ? 1.4 : 1;
        const baseSize = i === 0 ? 0.12 : 0.06;

        return (
          <group key={i}>
            <mesh
              position={pos}
              scale={scale}
              onClick={(e) => handleClick(e, i)}
              onPointerOver={(e) => { e.stopPropagation(); setHovered(i); document.body.style.cursor = "pointer"; }}
              onPointerOut={() => { setHovered(null); document.body.style.cursor = "auto"; }}
            >
              <sphereGeometry args={[baseSize, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? "#06B6D4" : i === 0 ? "#EC4899" : "#8B5CF6"}
                emissive={isActive ? "#06B6D4" : i === 0 ? "#EC4899" : "#06B6D4"}
                emissiveIntensity={isActive ? 1.5 : dimmed ? 0.1 : isHovered ? 1 : i === 0 ? 0.8 : 0.4}
                transparent
                opacity={dimmed ? 0.3 : 1}
              />
            </mesh>

            {/* Glow ring on active */}
            {isActive && (
              <mesh position={pos} scale={2.5}>
                <sphereGeometry args={[baseSize, 32, 32]} />
                <meshStandardMaterial color="#06B6D4" transparent opacity={0.12} />
              </mesh>
            )}

            {/* Info tooltip */}
            {isActive && DATA_SOURCE_INFO[i] && (
              <Html position={[pos.x, pos.y + 0.35, pos.z]} center distanceFactor={5} style={{ pointerEvents: "none" }}>
                <div className="bg-surface/95 backdrop-blur-md border border-neon-cyan/30 rounded-lg px-3 py-2 min-w-[140px] shadow-lg shadow-neon-cyan/10">
                  <p className="text-[11px] font-bold text-neon-cyan whitespace-nowrap">{DATA_SOURCE_INFO[i].name}</p>
                  <p className="text-[9px] text-muted-foreground">{DATA_SOURCE_INFO[i].type}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[8px] text-emerald-400 font-mono">{DATA_SOURCE_INFO[i].status}</span>
                  </div>
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Central glow sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#EC4899" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export default function FeaturesScene() {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  return (
    <div className="absolute inset-0 z-0" style={{ pointerEvents: "auto" }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        onPointerMissed={() => setActiveNode(null)}
      >
        <ambientLight intensity={0.15} />
        <pointLight position={[4, 3, 4]} color="#EC4899" intensity={1.5} />
        <pointLight position={[-4, -2, 3]} color="#8B5CF6" intensity={1} />
        <pointLight position={[0, 2, -3]} color="#06B6D4" intensity={0.6} />
        <group position={[3.5, 0.5, 0]}>
          <NetworkModel activeNode={activeNode} onNodeClick={setActiveNode} />
        </group>
        <Glitters count={250} />
      </Canvas>
    </div>
  );
}
