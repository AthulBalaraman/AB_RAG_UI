import { motion } from "framer-motion";
import { ArrowRight, Zap, Database, MessageSquare, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import HeroScene from "@/components/3d/HeroScene";
import FeaturesScene from "@/components/3d/FeaturesScene";
import TechStackSection from "@/components/landing/TechStackSection";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Database,
    title: "Connect Any Source",
    description: "Postgres, MongoDB, files — plug in your data in seconds.",
    accentAngle: "135deg",
    stat: "10+ connectors",
  },
  {
    icon: MessageSquare,
    title: "Chat with Your Data",
    description: "Ask questions in natural language. Get cited, accurate answers.",
    accentAngle: "225deg",
    stat: "Sub-second responses",
  },
  {
    icon: Zap,
    title: "RAG-Powered AI",
    description: "Retrieval-augmented generation for context-aware intelligence.",
    accentAngle: "315deg",
    stat: "99.2% accuracy",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient grid-bg">
        <HeroScene />

        <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-pink/30 to-transparent animate-scan-line" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-mono text-sm tracking-[0.3em] uppercase text-neon-pink mb-6 text-glow-pink">
              AB-RAG System v1.0
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6 md:mb-8">
              <span className="neon-text">Chat with</span>
              <br />
              <span className="text-foreground">your Data</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Connect your databases, documents, and APIs. Ask questions in natural language.
              Get AI-powered answers with full source citations.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Button asChild variant="neon" size="lg">
              <Link to="/dashboard">
                Launch Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost-neon" size="lg">
              <Link to="/dashboard/knowledge">
                Explore Knowledge Base
              </Link>
            </Button>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[2]" />
      </section>

      {/* Features — with 3D glitters + network model */}
      <section className="relative py-16 md:py-32 px-4 md:px-6 overflow-hidden">
        <FeaturesScene />
        <div className="absolute inset-0 hero-gradient opacity-60 pointer-events-none" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-violet/20 to-transparent animate-scan-line" style={{ animationDelay: "3s" }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-neon-violet mb-4 text-glow-violet">
              SYS::FEATURES
            </p>
            <h2 className="text-4xl md:text-5xl font-black mb-5">
              <span className="neon-text">The Control</span>{" "}
              <span className="text-foreground">Deck</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Everything you need to harness your data with AI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="group relative rounded-2xl cursor-pointer overflow-hidden"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.04, y: -8 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated gradient border */}
                <div
                  className="absolute -inset-[1.5px] rounded-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(${f.accentAngle}, hsl(var(--neon-pink)), hsl(var(--neon-violet)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))`,
                    backgroundSize: "300% 300%",
                    animation: "gradient-rotate 4s ease infinite",
                  }}
                />

                {/* Card body */}
                <div className="relative rounded-2xl p-8 bg-surface m-[1.5px] overflow-hidden min-h-[240px] flex flex-col">
                  {/* Radial glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 30% 20%, hsl(var(--neon-pink) / 0.1) 0%, transparent 60%),
                                   radial-gradient(circle at 80% 80%, hsl(var(--neon-violet) / 0.08) 0%, transparent 50%)`,
                    }}
                  />

                  {/* Grid pattern overlay */}
                  <div
                    className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none"
                    style={{
                      backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                                        linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
                      backgroundSize: "24px 24px",
                    }}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col flex-1">
                    <motion.div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))`,
                        border: "1px solid hsl(var(--neon-pink) / 0.2)",
                      }}
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <f.icon className="h-6 w-6 text-neon-pink" />
                    </motion.div>

                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:neon-text transition-all duration-300">
                      {f.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-6 flex-1">
                      {f.description}
                    </p>

                    {/* Stats footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/20">
                      <div className="flex items-center gap-2">
                        <Activity className="h-3.5 w-3.5 text-neon-pink/60" />
                        <span className="text-xs font-mono text-muted-foreground">{f.stat}</span>
                      </div>
                      <motion.div
                        className="h-1.5 w-14 rounded-full bg-muted/50 overflow-hidden"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 + 0.4 }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, hsl(var(--neon-pink)), hsl(var(--neon-violet)))`,
                          }}
                          initial={{ width: "0%" }}
                          whileInView={{ width: "100%" }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.15 + 0.5, duration: 1.2, ease: "easeOut" }}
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

      {/* Tech Stack */}
      <TechStackSection />

      {/* Footer */}
      <footer className="border-t border-border/30 py-6 md:py-8 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="neon-text font-semibold">AB-RAG</span> © 2026
          </p>
          <p className="font-mono text-xs text-muted-foreground/50">
            SYS::ONLINE
          </p>
        </div>
      </footer>
    </div>
  );
}
