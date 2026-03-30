import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, ExternalLink, AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { sendChatMessage, getSessionId, resetSession, type ChatContext } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  context?: ChatContext[];
  error?: boolean;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "ai",
    content:
      "Welcome to the AB-RAG Cockpit. I'm connected to your knowledge base. Ask me anything about your data.",
  },
];

function TypewriterText({ text, onDone }: { text: string; onDone?: () => void }) {
  const [display, setDisplay] = useState("");
  const idx = useRef(0);

  useEffect(() => {
    idx.current = 0;
    setDisplay("");
    const interval = setInterval(() => {
      idx.current++;
      setDisplay(text.slice(0, idx.current));
      if (idx.current >= text.length) {
        clearInterval(interval);
        onDone?.();
      }
    }, 18);
    return () => clearInterval(interval);
  }, [text, onDone]);

  return <>{display}<span className="animate-pulse-glow">▍</span></>;
}

function parseCitations(content: string) {
  const regex = /\[Source:\s*([^\]]+)\]/g;
  const parts: (string | { type: "citation"; id: string })[] = [];
  let last = 0;
  let match;
  while ((match = regex.exec(content)) !== null) {
    if (match.index > last) parts.push(content.slice(last, match.index));
    parts.push({ type: "citation", id: match[1] });
    last = regex.lastIndex;
  }
  if (last < content.length) parts.push(content.slice(last));
  return parts;
}

function ContextSources({ context }: { context: ChatContext[] }) {
  if (!context.length) return null;
  return (
    <div className="mt-2 pt-2 border-t border-border/20">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5 font-mono">Sources</p>
      <div className="flex flex-wrap gap-1.5">
        {context.map((c, i) => (
          <Badge
            key={i}
            variant="neon"
            className="text-[10px] inline-flex items-center gap-1"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${c.source_type === "vector" ? "bg-neon-cyan" : "bg-neon-violet"}`} />
            {c.metadata?.source || c.source_type}
            <span className="opacity-60">({(c.score * 100).toFixed(0)}%)</span>
          </Badge>
        ))}
      </div>
    </div>
  );
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input.trim() };
    setMessages((m) => [...m, userMsg]);
    const query = input.trim();
    setInput("");
    setIsTyping(true);

    try {
      const sessionId = getSessionId();
      const data = await sendChatMessage(sessionId, {
        role: "user",
        content: query,
      });

      // Build response content with inline source citations
      let responseText = data.response;
      if (data.context?.length) {
        const sourceNames = [...new Set(data.context.map((c) => c.metadata?.source).filter(Boolean))];
        sourceNames.forEach((name) => {
          if (name && !responseText.includes(`[Source: ${name}]`)) {
            responseText += ` [Source: ${name}]`;
          }
        });
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: responseText,
        context: data.context,
      };
      setMessages((m) => [...m, aiMsg]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to connect to chat service";
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: `⚠️ ${errorMsg}. Please check that the Chat Service is running and the API URL is configured correctly in Settings.`,
        error: true,
      };
      setMessages((m) => [...m, aiMsg]);
      toast({
        title: "Chat Error",
        description: errorMsg,
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleNewSession = () => {
    resetSession();
    setMessages(initialMessages);
    toast({ title: "New Session", description: "Chat history cleared. New session started." });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 md:px-6 py-2 border-b border-border/20">
        <span className="text-[10px] font-mono text-muted-foreground truncate mr-2 hidden sm:block">
          Session: {getSessionId().slice(0, 20)}…
        </span>
        <Button variant="ghost-neon" size="sm" onClick={handleNewSession} className="text-xs gap-1.5 ml-auto">
          <RotateCcw className="h-3 w-3" />
          <span className="hidden xs:inline">New Session</span>
        </Button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 md:p-6 space-y-3 md:space-y-4 scrollbar-hide">
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[90%] md:max-w-[80%] rounded-xl px-3 md:px-5 py-2.5 md:py-3 ${
                msg.role === "user"
                  ? "bg-primary/20 border border-primary/30 text-foreground"
                  : msg.error
                  ? "glass-card text-foreground border border-destructive/30"
                  : "glass-card text-foreground"
              }`}
            >
              {msg.role === "ai" && i === messages.length - 1 && !isTyping && i > 0 && !msg.error ? (
                <TypewriterText text={msg.content} />
              ) : (
                <div className="leading-relaxed text-sm">
                  {msg.error && <AlertCircle className="h-4 w-4 text-destructive inline mr-1.5 -mt-0.5" />}
                  {parseCitations(msg.content).map((part, j) =>
                    typeof part === "string" ? (
                      <span key={j}>{part}</span>
                    ) : (
                      <Badge
                        key={j}
                        variant="neon"
                        className="mx-1 cursor-pointer inline-flex items-center gap-1"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {part.id}
                      </Badge>
                    )
                  )}
                </div>
              )}
              {msg.context && <ContextSources context={msg.context} />}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="glass-card rounded-xl px-5 py-3">
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Sparkles className="h-4 w-4 text-neon-pink animate-pulse-glow" />
                Processing query...
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-2.5 md:p-4 border-t border-border/30">
        <div className="flex gap-2 md:gap-3 items-end">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask anything about your data..."
              rows={1}
              className="w-full resize-none bg-muted/50 border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-neon-pink transition-all"
            />
          </div>
          <Button
            variant="neon"
            size="icon"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="h-11 w-11 shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
