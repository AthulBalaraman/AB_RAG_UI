// AB-RAG API Client

const CONFIG_KEY = "ab_rag_api_config";

export interface ApiConfig {
  ingestionUrl: string;
  chatUrl: string;
  retrievalUrl: string;
}

const DEFAULT_CONFIG: ApiConfig = {
  ingestionUrl: "http://localhost:8000",
  chatUrl: "http://localhost:8001",
  retrievalUrl: "http://localhost:8002",
};

export function getApiConfig(): ApiConfig {
  try {
    const stored = localStorage.getItem(CONFIG_KEY);
    if (stored) return { ...DEFAULT_CONFIG, ...JSON.parse(stored) };
  } catch {}
  return DEFAULT_CONFIG;
}

export function saveApiConfig(config: ApiConfig) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

// ── Session ──

const SESSION_KEY = "ab_rag_session_id";

export function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function resetSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ── Ingestion Service ──

export interface ConnectPayload {
  type: "postgres" | "mongo";
  name: string;
  connection_details: Record<string, string | number>;
}

export interface ConnectResponse {
  status: string;
  source: string;
}

export async function connectSource(payload: ConnectPayload): Promise<ConnectResponse> {
  const { ingestionUrl } = getApiConfig();
  const res = await fetch(`${ingestionUrl}/connect`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Connect failed: ${res.status}`);
  return res.json();
}

export interface IngestPayload {
  source: string;
  content: string;
  metadata?: Record<string, string>;
}

export interface IngestResponse {
  status: string;
  document_id: string;
}

export async function ingestDocument(payload: IngestPayload): Promise<IngestResponse> {
  const { ingestionUrl } = getApiConfig();
  const res = await fetch(`${ingestionUrl}/ingest`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Ingest failed: ${res.status}`);
  return res.json();
}

export async function uploadDocument(file: File, sourceName: string, sourceId?: string): Promise<{status: string; filename: string; url?: string}> {
  const { ingestionUrl } = getApiConfig();
  const formData = new FormData();
  formData.append("file", file);
  formData.append("source_name", sourceName);
  if (sourceId) {
    formData.append("source_id", sourceId);
  }
  
  const res = await fetch(`${ingestionUrl}/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json();
}

// ── Chat Service ──

export interface ChatPayload {
  role: "user";
  content: string;
  sources?: string[];
}

export interface ChatContext {
  text: string;
  score: number;
  metadata: Record<string, string>;
  source_type: "vector" | "graph";
}

export interface ChatResponse {
  response: string;
  context: ChatContext[];
  rewritten_query: string;
}

export async function sendChatMessage(
  sessionId: string,
  payload: ChatPayload
): Promise<ChatResponse> {
  const { chatUrl } = getApiConfig();
  const res = await fetch(`${chatUrl}/chat/${sessionId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Chat failed: ${res.status}`);
  return res.json();
}

// ── Sources (backend tracking) ──

export interface TrackedSource {
  id: string;
  name: string;
  type: "Postgres" | "MongoDB" | "File Upload";
  status: "connected" | "syncing" | "error" | "processing";
  docs: number;
  createdAt: number;
  fileUrl?: string;
}

export async function getSavedSources(): Promise<TrackedSource[]> {
  const { ingestionUrl } = getApiConfig();
  try {
    const res = await fetch(`${ingestionUrl}/sources`);
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.error("Failed to load sources from backend", e);
  }
  return [];
}

export async function saveSource(source: TrackedSource): Promise<void> {
  const { ingestionUrl } = getApiConfig();
  try {
    await fetch(`${ingestionUrl}/sources`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(source),
    });
  } catch (e) {
    console.error("Failed to save source", e);
  }
}

export async function updateSourceStatus(id: string, status: TrackedSource["status"]): Promise<void> {
  const { ingestionUrl } = getApiConfig();
  try {
    await fetch(`${ingestionUrl}/sources/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  } catch (e) {
    console.error("Failed to update source status", e);
  }
}
