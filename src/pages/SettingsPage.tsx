import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, User, Key, Bell, Activity, Server, Save, Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getApiConfig, saveApiConfig, type ApiConfig } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const inputClass =
  "w-full bg-muted/50 border border-border/50 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors font-mono";

const settingsCards = [
  { icon: User, label: "Profile", desc: "Manage your account details", accentAngle: "135deg" },
  { icon: Key, label: "API Keys", desc: "View and rotate your API keys", accentAngle: "225deg" },
  { icon: Bell, label: "Notifications", desc: "Configure alert preferences", accentAngle: "315deg" },
];

export default function SettingsPage() {
  const [config, setConfig] = useState<ApiConfig>(getApiConfig());
  const [saved, setSaved] = useState(false);
  const [clearing, setClearing] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    saveApiConfig(config);
    setSaved(true);
    toast({ title: "Settings saved", description: "API endpoints updated successfully." });
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClearData = async () => {
    if (!confirm("Are you sure you want to delete ALL data? This action cannot be undone and will clear Vector DB, Graph DB, Redis cache, and uploaded files.")) {
      return;
    }
    
    setClearing(true);
    try {
      const response = await fetch(`${config.ingestionUrl}/clear-data`, {
        method: 'POST',
      });
      
      if (!response.ok) throw new Error("Failed to clear data");
      
      toast({ 
        title: "System Reset Successful", 
        description: "All databases and uploaded files have been cleared.",
        variant: "default" 
      });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to clear system data. Check console for details.",
        variant: "destructive" 
      });
      console.error(error);
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 md:space-y-8 max-w-3xl overflow-y-auto h-full scrollbar-hide">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Settings</h2>
        <p className="text-muted-foreground text-sm mt-1">Manage your AB-RAG configuration</p>
      </div>

      {/* API Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="group relative rounded-2xl overflow-hidden"
      >
        <div
          className="absolute -inset-[1.5px] rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(45deg, hsl(var(--neon-pink)), hsl(var(--neon-violet)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))`,
            backgroundSize: "300% 300%",
            animation: "gradient-rotate 4s ease infinite",
          }}
        />
        <div className="relative rounded-2xl p-6 bg-surface m-[1.5px] overflow-hidden">
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 30% 20%, hsl(var(--neon-pink) / 0.08) 0%, transparent 60%)`,
            }}
          />
          <div className="relative z-10 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))`,
                  border: "1px solid hsl(var(--neon-pink) / 0.2)",
                }}
              >
                <Server className="h-5 w-5 text-neon-pink" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg">API Endpoints</h3>
                <p className="text-xs text-muted-foreground">Configure backend service URLs</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">Ingestion Service (Port 8000)</label>
                <input
                  className={inputClass}
                  value={config.ingestionUrl}
                  onChange={(e) => setConfig((c) => ({ ...c, ingestionUrl: e.target.value }))}
                  placeholder="http://localhost:8000"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">Chat Service (Port 8001)</label>
                <input
                  className={inputClass}
                  value={config.chatUrl}
                  onChange={(e) => setConfig((c) => ({ ...c, chatUrl: e.target.value }))}
                  placeholder="http://localhost:8001"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1 block">Retrieval Service (Port 8002)</label>
                <input
                  className={inputClass}
                  value={config.retrievalUrl}
                  onChange={(e) => setConfig((c) => ({ ...c, retrievalUrl: e.target.value }))}
                  placeholder="http://localhost:8002"
                />
              </div>
            </div>

            <Button variant="neon" onClick={handleSave} className="gap-2">
              {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              {saved ? "Saved!" : "Save Configuration"}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="group relative rounded-2xl overflow-hidden border border-red-500/20"
      >
        <div className="relative rounded-2xl p-6 bg-red-950/10 m-[1.5px] overflow-hidden">
          <div className="relative z-10 space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500/10 border border-red-500/20"
              >
                <Trash2 className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-semibold text-red-500 text-lg">Danger Zone</h3>
                <p className="text-xs text-muted-foreground">Irreversible system actions</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-foreground/80">
                This action will permanently delete all data from the system, including vector embeddings (Qdrant), knowledge graph nodes (Neo4j), chat history (Redis), and all uploaded files.
              </p>
            </div>

            <Button 
              variant="destructive" 
              onClick={handleClearData} 
              disabled={clearing}
              className="gap-2 bg-red-500/20 text-red-500 hover:bg-red-500/30 border border-red-500/50"
            >
              <Trash2 className="h-4 w-4" />
              {clearing ? "Clearing System..." : "Clear All System Data"}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Other settings cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
        {settingsCards.map((item, i) => (
          <motion.div
            key={item.label}
            className="group relative rounded-2xl cursor-pointer overflow-hidden"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.1 + 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className="absolute -inset-[1.5px] rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `linear-gradient(${item.accentAngle}, hsl(var(--neon-pink)), hsl(var(--neon-violet)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))`,
                backgroundSize: "300% 300%",
                animation: "gradient-rotate 4s ease infinite",
              }}
            />
            <div className="relative rounded-2xl p-6 bg-surface m-[1.5px] overflow-hidden">
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 30% 20%, hsl(var(--neon-pink) / 0.08) 0%, transparent 60%),
                               radial-gradient(circle at 80% 80%, hsl(var(--neon-violet) / 0.06) 0%, transparent 50%)`,
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                                    linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))`,
                      border: "1px solid hsl(var(--neon-pink) / 0.2)",
                    }}
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <item.icon className="h-5 w-5 text-neon-pink" />
                  </motion.div>
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-1 group-hover:neon-text transition-all duration-300">
                  {item.label}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

