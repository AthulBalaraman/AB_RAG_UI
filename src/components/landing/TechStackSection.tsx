import { motion } from "framer-motion";
import { Database, Search, GitBranch, Brain, Cloud, Radio, Workflow, Zap, RefreshCw, Activity } from "lucide-react";
import TechStackScene from "@/components/3d/TechStackScene";

const tools = [
  { name: "Qdrant", icon: Search, desc: "Vector similarity search engine", color: "neon-pink", stat: "1B+ vectors" },
  { name: "Neo4j", icon: GitBranch, desc: "Graph database for relationships", color: "neon-violet", stat: "Graph queries" },
  { name: "PostgreSQL", icon: Database, desc: "Relational data backbone", color: "neon-cyan", stat: "ACID compliant" },
  { name: "BAML", icon: Brain, desc: "AI prompt engineering framework", color: "neon-pink", stat: "Type-safe AI" },
  { name: "VertexAI", icon: Cloud, desc: "Google's ML platform", color: "neon-violet", stat: "Auto-scaling" },
  { name: "Kafka", icon: Radio, desc: "Real-time event streaming", color: "neon-cyan", stat: "10M msg/sec" },
  { name: "LangGraph", icon: Workflow, desc: "Agentic AI orchestration", color: "neon-pink", stat: "Multi-agent" },
  { name: "FastAPI", icon: Zap, desc: "High-performance API layer", color: "neon-violet", stat: "Async native" },
  { name: "CDC · Debezium", icon: RefreshCw, desc: "Change data capture pipeline", color: "neon-cyan", stat: "Real-time sync" },
];

export default function TechStackSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* 3D Background Scene */}
      <TechStackScene />

      {/* Layered background gradients */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: `radial-gradient(ellipse at 20% 30%, hsl(var(--neon-pink) / 0.08) 0%, transparent 50%),
                     radial-gradient(ellipse at 80% 70%, hsl(var(--neon-violet) / 0.08) 0%, transparent 50%),
                     radial-gradient(ellipse at 50% 50%, hsl(var(--neon-cyan) / 0.04) 0%, transparent 60%)`
      }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--border)) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent animate-scan-line" style={{ animationDelay: "5s" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-neon-cyan mb-4 text-glow-violet">
            SYS::INFRASTRUCTURE
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-5">
            <span className="neon-text">Powered</span>{" "}
            <span className="text-foreground">By</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Battle-tested tools wired into a unified intelligence layer
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              className="group relative rounded-2xl cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.04, y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Animated gradient border */}
              <div
                className="absolute -inset-[1.5px] rounded-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(${120 + i * 40}deg, hsl(var(--neon-pink)), hsl(var(--neon-violet)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))`,
                  backgroundSize: "300% 300%",
                  animation: "gradient-rotate 4s ease infinite",
                }}
              />

              {/* Card body — layered gradient background */}
              <div
                className="relative rounded-2xl p-6 m-[1.5px] overflow-hidden min-h-[140px] flex flex-col"
                style={{
                  background: `linear-gradient(145deg, hsl(var(--surface)) 0%, hsl(var(--void) / 0.9) 100%)`,
                }}
              >
                {/* Diagonal accent stripe */}
                <div
                  className="absolute inset-0 opacity-[0.04] group-hover:opacity-[0.1] transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: `linear-gradient(${135 + i * 20}deg, transparent 30%, hsl(var(--${tool.color}) / 0.3) 50%, transparent 70%)`,
                  }}
                />

                {/* Corner glow */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-2xl"
                  style={{ background: `hsl(var(--${tool.color}) / 0.15)` }}
                />

                {/* Bottom-left subtle glow */}
                <div
                  className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none blur-xl"
                  style={{ background: `hsl(var(--neon-violet) / 0.08)` }}
                />

                {/* Grid pattern overlay */}
                <div
                  className="absolute inset-0 opacity-[0.015] group-hover:opacity-[0.04] transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                                      linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
                    backgroundSize: "20px 20px",
                  }}
                />

                {/* Noise texture simulation */}
                <div
                  className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
                  style={{
                    backgroundImage: `radial-gradient(circle at ${20 + i * 10}% ${30 + i * 5}%, hsl(var(--foreground) / 0.5) 1px, transparent 1px)`,
                    backgroundSize: "4px 4px",
                  }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--${tool.color}) / 0.2), hsl(var(--${tool.color}) / 0.05))`,
                        border: `1px solid hsl(var(--${tool.color}) / 0.3)`,
                        boxShadow: `0 0 20px hsl(var(--${tool.color}) / 0.1)`,
                      }}
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <tool.icon className={`h-5 w-5 text-${tool.color}`} />
                    </motion.div>

                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-foreground group-hover:neon-text transition-all duration-300 truncate">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </div>

                  {/* Stats footer */}
                  <div className="flex items-center justify-between pt-3 mt-auto border-t border-border/15">
                    <div className="flex items-center gap-2">
                      <Activity className="h-3 w-3 text-neon-pink/50" />
                      <span className="text-[10px] font-mono text-muted-foreground">{tool.stat}</span>
                    </div>
                    <motion.div
                      className="h-1 w-10 rounded-full overflow-hidden"
                      style={{ background: `hsl(var(--muted) / 0.3)` }}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 + 0.3 }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, hsl(var(--${tool.color})), hsl(var(--neon-violet)))`,
                        }}
                        initial={{ width: "0%" }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 + 0.4, duration: 1, ease: "easeOut" }}
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
