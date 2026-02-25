import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Database, Cloud, FileText, Table as TableIcon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { postgresData, mongoData, fileData } from "./mock-data";

type SourceType = "Postgres" | "MongoDB" | "File Upload";

interface SourceDetailViewProps {
  sourceName: string;
  sourceType: SourceType;
  onBack: () => void;
}

function StatusBadge({ value }: { value: string }) {
  const colors: Record<string, string> = {
    completed: "text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20",
    active: "text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20",
    pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    processing: "text-neon-violet bg-neon-violet/10 border-neon-violet/20",
    paused: "text-muted-foreground bg-muted/30 border-border/30",
  };
  const cls = colors[value.toLowerCase()] || "text-muted-foreground bg-muted/30 border-border/30";
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${cls}`}>
      {value}
    </span>
  );
}

function DatabaseTableView({ tables }: { tables: typeof postgresData.tables }) {
  const [activeTable, setActiveTable] = useState(0);
  const table = tables[activeTable];
  const rows = table.rows as Record<string, unknown>[];

  return (
    <div className="space-y-4">
      {/* Table selector */}
      <div className="flex gap-2 flex-wrap">
        {tables.map((t, i) => (
          <button
            key={t.name}
            onClick={() => setActiveTable(i)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTable === i
                ? "bg-primary/20 text-primary border border-primary/30"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-transparent"
            }`}
          >
            <TableIcon className="h-3 w-3" />
            {t.name}
          </button>
        ))}
      </div>

      {/* Data table */}
      <motion.div
        key={table.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border/30 overflow-hidden"
        style={{
          background: `linear-gradient(180deg, hsl(var(--surface) / 0.8) 0%, hsl(var(--void) / 0.6) 100%)`,
        }}
      >
        <div className="px-4 py-3 border-b border-border/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TableIcon className="h-4 w-4 text-neon-pink" />
            <span className="text-sm font-mono text-foreground">{table.name}</span>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">{rows.length} rows</span>
        </div>
        <ScrollArea className="max-h-[400px]">
          <Table>
            <TableHeader>
              <TableRow className="border-border/20 hover:bg-transparent">
                {table.columns.map((col) => (
                  <TableHead key={col} className="text-[11px] font-mono text-neon-violet/80 uppercase tracking-wider h-9">
                    {col}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={i} className="border-border/10 hover:bg-primary/5">
                  {table.columns.map((col) => (
                    <TableCell key={col} className="text-xs font-mono py-2.5">
                      {col === "status" ? (
                        <StatusBadge value={String(row[col])} />
                      ) : (
                        <span className="text-foreground/80">{String(row[col] ?? "")}</span>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </motion.div>
    </div>
  );
}

function MongoCollectionView({ collections }: { collections: typeof mongoData.collections }) {
  const [activeCol, setActiveCol] = useState(0);
  const col = collections[activeCol];
  const keys = Object.keys(col.documents[0]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {collections.map((c, i) => (
          <button
            key={c.name}
            onClick={() => setActiveCol(i)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeCol === i
                ? "bg-primary/20 text-primary border border-primary/30"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-transparent"
            }`}
          >
            <Cloud className="h-3 w-3" />
            {c.name}
          </button>
        ))}
      </div>

      <motion.div
        key={col.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border/30 overflow-hidden"
        style={{
          background: `linear-gradient(180deg, hsl(var(--surface) / 0.8) 0%, hsl(var(--void) / 0.6) 100%)`,
        }}
      >
        <div className="px-4 py-3 border-b border-border/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-neon-pink" />
            <span className="text-sm font-mono text-foreground">{col.name}</span>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">{col.documents.length} documents</span>
        </div>
        <ScrollArea className="max-h-[400px]">
          <Table>
            <TableHeader>
              <TableRow className="border-border/20 hover:bg-transparent">
                {keys.map((k) => (
                  <TableHead key={k} className="text-[11px] font-mono text-neon-violet/80 uppercase tracking-wider h-9">
                    {k}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {col.documents.map((doc, i) => (
                <TableRow key={i} className="border-border/10 hover:bg-primary/5">
                  {keys.map((k) => (
                    <TableCell key={k} className="text-xs font-mono py-2.5">
                      {k === "status" ? (
                        <StatusBadge value={String((doc as Record<string, unknown>)[k])} />
                      ) : (
                        <span className="text-foreground/80">{String((doc as Record<string, unknown>)[k] ?? "")}</span>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </motion.div>
    </div>
  );
}

function FilePreviewView() {
  const [activeFile, setActiveFile] = useState(0);
  const file = fileData[activeFile];

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {fileData.map((f, i) => (
          <button
            key={f.name}
            onClick={() => setActiveFile(i)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeFile === i
                ? "bg-primary/20 text-primary border border-primary/30"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-transparent"
            }`}
          >
            <FileText className="h-3 w-3" />
            {f.name}
          </button>
        ))}
      </div>

      <motion.div
        key={file.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border/30 overflow-hidden"
        style={{
          background: `linear-gradient(180deg, hsl(var(--surface) / 0.8) 0%, hsl(var(--void) / 0.6) 100%)`,
        }}
      >
        {/* File header */}
        <div className="px-4 py-3 border-b border-border/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-neon-pink" />
            <span className="text-sm font-mono text-foreground">{file.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-muted-foreground">{file.size}</span>
            {file.type === "pdf" && (
              <span className="text-[10px] font-mono text-muted-foreground">{file.pages} pages</span>
            )}
            {file.type === "txt" && (
              <span className="text-[10px] font-mono text-muted-foreground">{file.lines} lines</span>
            )}
          </div>
        </div>

        {/* File content */}
        <ScrollArea className="max-h-[450px]">
          <div className="p-4 space-y-4">
            {file.type === "pdf" ? (
              (file.content as { page: number; title: string; text: string }[]).map((p) => (
                <div key={p.page} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-neon-cyan/60 bg-neon-cyan/5 px-2 py-0.5 rounded border border-neon-cyan/10">
                      Page {p.page}
                    </span>
                    <span className="text-sm font-semibold text-foreground">{p.title}</span>
                  </div>
                  <p className="text-xs text-foreground/70 font-mono leading-relaxed whitespace-pre-wrap pl-4 border-l-2 border-border/20">
                    {p.text}
                  </p>
                </div>
              ))
            ) : (
              <pre className="text-xs text-foreground/70 font-mono leading-relaxed whitespace-pre-wrap">
                {file.content as string}
              </pre>
            )}
          </div>
        </ScrollArea>
      </motion.div>
    </div>
  );
}

export default function SourceDetailView({ sourceName, sourceType, onBack }: SourceDetailViewProps) {
  const iconMap: Record<SourceType, typeof Database> = {
    Postgres: Database,
    MongoDB: Cloud,
    "File Upload": FileText,
  };
  const Icon = iconMap[sourceType];

  return (
    <div className="p-6 space-y-6 overflow-y-auto h-full">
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
      {sourceType === "Postgres" && <DatabaseTableView tables={postgresData.tables} />}
      {sourceType === "MongoDB" && <MongoCollectionView collections={mongoData.collections} />}
      {sourceType === "File Upload" && <FilePreviewView />}
    </div>
  );
}
