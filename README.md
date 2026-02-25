# AB-RAG Frontend UI

This directory contains the user interface for the AB-RAG system, built with a modern React stack. It provides a sleek, dark-mode, neon-accented interface for managing database connections, uploading documents, and interacting with the AI chat.

## 🛠️ Technology Stack

*   **Framework:** React 18, Vite, TypeScript
*   **Styling:** Tailwind CSS
*   **UI Components:** Shadcn UI (Radix UI primitives)
*   **Animations:** Framer Motion
*   **Icons:** Lucide React
*   **State / API:** Native Fetch API with `EventSource` for Server-Sent Events (SSE).

## ✨ Key Features

*   **Real-Time Data Management:** Connect your PostgreSQL or MongoDB databases directly from the UI. The interface subscribes to a Server-Sent Events (SSE) stream from the backend to display live toast notifications as Change Data Capture (CDC) events are processed.
*   **Intelligent File Uploads:** A drag-and-drop interface for PDFs, CSVs, and Text files. Files are streamed directly to the backend where Google Document AI parses them for vectorization.
*   **Context-Aware Chat:** A beautiful chat interface that maintains session history and displays the source references (Vector DB hits and Graph DB nodes) utilized by the AI to generate its answers.
*   **Secure Architecture:** Because data is synced in real-time under the hood, the UI does not expose raw database rows directly, ensuring a secure and focused RAG administration experience.

## 🚀 Running Locally

If you are running the backend services on your local machine and want to run the UI in development mode:

### 1. Install Dependencies
You can use `npm` or `bun`:
```bash
npm install
# or
bun install
```

### 2. Environment Variables
The application expects the backend API URLs to be available. By default, it looks for them on `localhost` via Vite proxies or default constants. You can configure them in an `.env` file if needed:
```env
VITE_INGESTION_URL=http://localhost:8000
VITE_CHAT_URL=http://localhost:8001
VITE_RETRIEVAL_URL=http://localhost:8002
```

### 3. Start Development Server
```bash
npm run dev
# or
bun run dev
```
Navigate to `http://localhost:5173` in your browser.

## 🐳 Running with Docker
The UI is included in the main project's `docker-compose.yml`. It uses a multi-stage `Dockerfile` to build the static Vite assets and serve them efficiently using the `serve` package. 

To run it via Docker, execute `docker-compose up --build` from the `AB_RAG_Agent_Main_Service` directory.