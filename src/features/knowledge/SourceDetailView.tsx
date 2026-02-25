import { motion } from "framer-motion";
import { ArrowLeft, Database, Cloud, FileText, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

type SourceType = "Postgres" | "MongoDB" | "File Upload";

interface SourceDetailViewProps {
  sourceName: string;
  sourceType: SourceType;
  onBack: () => void;
}

export default function SourceDetailView({ sourceName, sourceType, onBack }: SourceDetailViewProps) {
  const iconMap: Record<SourceType, typeof Database> = {
    Postgres: Database,
    MongoDB: Cloud,
    "File Upload": FileText,
  };
  const Icon = iconMap[sourceType];

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost-neon" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, hsl(var(--neon-pink) / 0.15), hsl(var(--neon-violet) / 0.15))`,
              border: "1px solid hsl(var(--neon-pink) / 0.2)",
            }}
          >
            <Icon className="h-5 w-5 text-neon-pink" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">{sourceName}</h2>
            <p className="text-xs text-muted-foreground font-mono">{sourceType} • Read-only</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 rounded-xl border border-border/30 flex flex-col items-center justify-center p-8 text-center"
        style={{
          background: `linear-gradient(180deg, hsl(var(--surface) / 0.8) 0%, hsl(var(--void) / 0.6) 100%)`,
        }}
      >
        <div className="w-16 h-16 rounded-full bg-muted/30 flex items-center justify-center mb-6 border border-border/20">
          <Lock className="h-8 w-8 text-muted-foreground/50" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Data Preview Restricted</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          {sourceType === "File Upload" 
            ? "File contents have been extracted via Document AI, vectorized into Qdrant, and converted into Graph nodes in Neo4j. Direct file preview is not available in the Knowledge Base."
            : `Real-time CDC streams from ${sourceType} are securely ingested into the Vector and Graph databases. For direct data exploration, please use your native database management tools.`}
        </p>
      </motion.div>
    </div>
  );
}
