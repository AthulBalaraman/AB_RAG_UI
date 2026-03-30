import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Database, FileText, Cloud, Plus, CheckCircle, Loader2, Activity, Upload, AlertCircle } from "lucide-react";
import SourceDetailView from "./SourceDetailView";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  connectSource,
  uploadDocument,
  getSavedSources,
  saveSource,
  getApiConfig,
  type TrackedSource,
} from "@/lib/api";

const defaultSources: TrackedSource[] = [];

const connectorTabs = [
  { id: "postgres", label: "Postgres", icon: Database },
  { id: "mongo", label: "MongoDB", icon: Cloud },
  { id: "file", label: "File Upload", icon: FileText },
] as const;

const postgresFields = [
  { name: "name", placeholder: "Source name (unique identifier)", type: "text" },
  { name: "host", placeholder: "Host (e.g. localhost)", type: "text" },
  { name: "port", placeholder: "Port (e.g. 5432)", type: "text" },
  { name: "database", placeholder: "Database name", type: "text" },
  { name: "user", placeholder: "Username", type: "text" },
  { name: "password", placeholder: "Password", type: "password" },
  { name: "table", placeholder: "Table (optional, leave empty for all)", type: "text" },
];

const mongoFields = [
  { name: "name", placeholder: "Source name (unique identifier)", type: "text" },
  { name: "host", placeholder: "Host (e.g. cluster0.mongodb.net or localhost)", type: "text" },
  { name: "port", placeholder: "Port (e.g. 27017, leave empty for Atlas)", type: "text" },
  { name: "user", placeholder: "Username", type: "text" },
  { name: "password", placeholder: "Password", type: "password" },
  { name: "database", placeholder: "Database name", type: "text" },
  { name: "collection", placeholder: "Collection name", type: "text" },
];

const fileFields = [
  { name: "source", placeholder: "Source name (unique identifier)", type: "text" },
];

const inputClass =
  "w-full bg-muted/50 border border-border/50 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors";

const iconMap: Record<string, typeof Database> = {
  Postgres: Database,
  MongoDB: Cloud,
  "File Upload": FileText,
};

const accentAngles = ["135deg", "225deg", "315deg", "45deg", "180deg", "270deg"];

export default function KnowledgeBase() {
  const [activeTab, setActiveTab] = useState<string>("postgres");
  const [open, setOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedSource, setSelectedSource] = useState<TrackedSource | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sources, setSources] = useState<TrackedSource[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function loadSources() {
      const saved = await getSavedSources();
      setSources(saved.length > 0 ? saved : defaultSources);
    }
    loadSources();

    // Setup SSE listener for real-time CDC updates
    const { ingestionUrl } = getApiConfig();
    const eventSource = new EventSource(`${ingestionUrl}/status/stream`);
    
    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.status !== "heartbeat") {
          toast({
            title: data.status === "processing" ? "Processing" : data.status === "connected" ? "Connected" : "Update",
            description: data.message || "Knowledge Base updated.",
          });
          
          if (data.source_id) {
            setSources((prev) => prev.map(s => s.id === data.source_id ? { ...s, status: data.status, docs: data.docs !== undefined ? data.docs : s.docs } : s));
          }
        }
      } catch (e) {
        console.error("Failed to parse SSE message", e);
      }
    };

    return () => {
      eventSource.close();
    };
  }, [toast]);

  const fields = activeTab === "postgres" ? postgresFields : activeTab === "mongo" ? mongoFields : fileFields;

  const handleFieldChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleConnect = async () => {
    setSubmitting(true);
    try {
      if (activeTab === "file") {
        // Read files and ingest as text
        if (selectedFiles.length === 0) {
          toast({ title: "No files selected", variant: "destructive" });
          return;
        }
        
        const { ingestionUrl } = getApiConfig();
        const newSources: TrackedSource[] = [];
        
        for (const file of selectedFiles) {
          const sourceId = `src_${Date.now()}_${Math.random().toString(36).substring(7)}`;
          const res = await uploadDocument(file, file.name, sourceId);
          const newSource: TrackedSource = {
            id: sourceId,
            name: file.name,
            type: "File Upload",
            status: "processing",
            docs: 1,
            createdAt: Date.now(),
            fileUrl: res.url ? `${ingestionUrl}${res.url}` : undefined,
          };
          newSources.push(newSource);
        }
        
        for (const ns of newSources) {
          await saveSource(ns);
        }
        setSources((prev) => [...prev, ...newSources]);
        toast({ title: "Files ingested", description: `${selectedFiles.length} file(s) queued for processing.` });
      } else {
        const sourceName = formData.name || `source_${Date.now()}`;
        const sourceId = `src_${sourceName}`;
        const connectionDetails: Record<string, string | number> = {};

        if (activeTab === "postgres") {
          connectionDetails.host = formData.host || "localhost";
          connectionDetails.port = parseInt(formData.port || "5432");
          connectionDetails.database = formData.database || "";
          connectionDetails.user = formData.user || "";
          connectionDetails.password = formData.password || "";
          if (formData.table) connectionDetails.table = formData.table;
        } else {
          connectionDetails.uri = formData.uri || "";
          connectionDetails.database = formData.database || "";
          connectionDetails.collection = formData.collection || "";
        }

        const newSource: TrackedSource = {
          id: sourceId,
          name: sourceName,
          type: activeTab === "postgres" ? "Postgres" : "MongoDB",
          status: "syncing",
          docs: 0,
          createdAt: Date.now(),
        };
        await saveSource(newSource);
        setSources((prev) => [...prev, newSource]);

        await connectSource({
          type: activeTab as "postgres" | "mongo",
          name: sourceName,
          connection_details: connectionDetails,
        });

        toast({
          title: "Connection started",
          description: `"${sourceName}" CDC stream is connected. Real-time sync starting.`,
        });
      }

      setOpen(false);
      setFormData({});
      setSelectedFiles([]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Connection failed";
      toast({ title: "Error", description: msg, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (selectedSource) {
    return (
      <SourceDetailView
        sourceName={selectedSource.name}
        sourceType={selectedSource.type as "Postgres" | "MongoDB" | "File Upload"}
        fileUrl={selectedSource.fileUrl}
        onBack={() => setSelectedSource(null)}
      />
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6 md:space-y-8 overflow-y-auto h-full scrollbar-hide">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Knowledge Base</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage your connected data sources</p>
        </div>
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setFormData({}); setSelectedFiles([]); } }}>
          <DialogTrigger asChild>
            <Button variant="neon">
              <Plus className="h-4 w-4 mr-2" />
              Ingest Source
            </Button>
          </DialogTrigger>
          <DialogContent
            className="max-w-md border-border/50 overflow-hidden"
            style={{
              background: `linear-gradient(160deg, hsl(var(--surface)) 0%, hsl(var(--void)) 50%, hsl(var(--surface)) 100%)`,
            }}
          >
            {/* Decorative glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                background: `radial-gradient(circle at 20% 10%, hsl(var(--neon-pink) / 0.12) 0%, transparent 50%),
                             radial-gradient(circle at 80% 90%, hsl(var(--neon-violet) / 0.1) 0%, transparent 50%)`,
              }}
            />
            <div className="relative z-10">
              <DialogHeader>
                <DialogTitle className="neon-text text-lg">Connect Data Source</DialogTitle>
              </DialogHeader>

              {/* Tabs */}
              <div className="flex gap-2 mt-4">
                {connectorTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setSelectedFiles([]); setFormData({}); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Fields */}
              <div className="mt-4 space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {activeTab === "file" ? (
                  <>
                    <input
                      placeholder="Source name (unique identifier)"
                      type="text"
                      value={formData.source || ""}
                      onChange={(e) => handleFieldChange("source", e.target.value)}
                      className={inputClass}
                    />
                    <input
                      ref={fileRef}
                      type="file"
                      multiple
                      accept=".pdf,.txt,.csv,.json,.md,.docx"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files) setSelectedFiles(Array.from(e.target.files));
                      }}
                    />
                    <button
                      onClick={() => fileRef.current?.click()}
                      className="w-full border-2 border-dashed border-border/50 hover:border-primary/40 rounded-xl p-6 flex flex-col items-center gap-3 transition-colors group cursor-pointer"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))`,
                          border: "1px solid hsl(var(--neon-pink) / 0.2)",
                        }}
                      >
                        <Upload className="h-5 w-5 text-neon-pink" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground group-hover:neon-text transition-all">
                          Click to browse files
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PDF, TXT, CSV, JSON, MD, DOCX
                        </p>
                      </div>
                    </button>
                    {selectedFiles.length > 0 && (
                      <div className="space-y-1.5">
                        {selectedFiles.map((f, idx) => (
                          <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30 border border-border/30">
                            <FileText className="h-3.5 w-3.5 text-neon-cyan shrink-0" />
                            <span className="text-xs text-foreground truncate">{f.name}</span>
                            <span className="text-[10px] text-muted-foreground ml-auto font-mono">
                              {(f.size / 1024).toFixed(1)}KB
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  fields.map((field) => (
                    <input
                      key={field.name}
                      placeholder={field.placeholder}
                      type={field.type}
                      value={formData[field.name] || ""}
                      onChange={(e) => handleFieldChange(field.name, e.target.value)}
                      className={inputClass}
                    />
                  ))
                )}
              </div>

              <Button
                variant="neon"
                className="w-full mt-4"
                onClick={handleConnect}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  "Connect & Ingest"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {sources.map((source, i) => {
          const Icon = iconMap[source.type] || Database;
          const angle = accentAngles[i % accentAngles.length];
          return (
            <motion.div
              key={source.id}
              className="group relative rounded-2xl cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.04, y: -6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedSource(source)}
            >
              {/* Animated gradient border */}
              <div
                className="absolute -inset-[1.5px] rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(${angle}, hsl(var(--neon-pink)), hsl(var(--neon-violet)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))`,
                  backgroundSize: "300% 300%",
                  animation: "gradient-rotate 4s ease infinite",
                }}
              />

              {/* Card body */}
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
                  <div className="flex items-start justify-between mb-5">
                    <motion.div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))`,
                        border: "1px solid hsl(var(--neon-pink) / 0.2)",
                      }}
                      whileHover={{ rotate: 8, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="h-5 w-5 text-neon-pink" />
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.12 + 0.3, type: "spring" }}
                    >
                      {source.status === "connected" ? (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20">
                          <CheckCircle className="h-3.5 w-3.5 text-neon-cyan" />
                          <span className="text-[10px] font-mono font-medium text-neon-cyan uppercase tracking-wider">Live</span>
                        </div>
                      ) : source.status === "error" ? (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-destructive/10 border border-destructive/20">
                          <AlertCircle className="h-3.5 w-3.5 text-destructive" />
                          <span className="text-[10px] font-mono font-medium text-destructive uppercase tracking-wider">Error</span>
                        </div>
                      ) : source.status === "processing" ? (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-violet/10 border border-neon-violet/20">
                          <Loader2 className="h-3.5 w-3.5 text-neon-violet animate-spin" />
                          <span className="text-[10px] font-mono font-medium text-neon-violet uppercase tracking-wider">Processing</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-violet/10 border border-neon-violet/20">
                          <Loader2 className="h-3.5 w-3.5 text-neon-violet animate-spin" />
                          <span className="text-[10px] font-mono font-medium text-neon-violet uppercase tracking-wider">Sync</span>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  <h3 className="font-semibold text-foreground text-lg mb-1 group-hover:neon-text transition-all duration-300">{source.name}</h3>
                  <p className="text-sm text-muted-foreground mb-5">{source.type}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-border/20">
                    <div className="flex items-center gap-2">
                      <Activity className="h-3.5 w-3.5 text-neon-pink/60" />
                      <span className="text-xs font-mono text-muted-foreground">
                        {source.docs.toLocaleString()} docs
                      </span>
                    </div>
                    <motion.div
                      className="h-1.5 w-16 rounded-full bg-muted/50 overflow-hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.12 + 0.4 }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, hsl(var(--neon-pink)), hsl(var(--neon-violet)))`,
                        }}
                        initial={{ width: "0%" }}
                        animate={{ width: source.status === "connected" ? "100%" : source.status === "error" ? "15%" : "65%" }}
                        transition={{ delay: i * 0.12 + 0.5, duration: 1, ease: "easeOut" }}
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
