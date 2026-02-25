// Mock Postgres data
export const postgresData = {
  tables: [
    {
      name: "customers",
      columns: ["id", "name", "email", "plan", "created_at"],
      rows: [
        { id: 1, name: "Alice Johnson", email: "alice@acme.co", plan: "Enterprise", created_at: "2024-11-02" },
        { id: 2, name: "Bob Chen", email: "bob@globex.io", plan: "Pro", created_at: "2024-12-15" },
        { id: 3, name: "Clara Rivera", email: "clara@initech.com", plan: "Starter", created_at: "2025-01-08" },
        { id: 4, name: "David Kim", email: "david@umbrella.org", plan: "Enterprise", created_at: "2025-01-20" },
        { id: 5, name: "Eve Nakamura", email: "eve@wayne.dev", plan: "Pro", created_at: "2025-02-01" },
        { id: 6, name: "Frank Torres", email: "frank@stark.ai", plan: "Starter", created_at: "2025-02-10" },
      ],
    },
    {
      name: "orders",
      columns: ["id", "customer_id", "amount", "status", "order_date"],
      rows: [
        { id: 101, customer_id: 1, amount: "$4,200.00", status: "completed", order_date: "2025-01-15" },
        { id: 102, customer_id: 2, amount: "$1,850.00", status: "completed", order_date: "2025-01-22" },
        { id: 103, customer_id: 3, amount: "$320.00", status: "pending", order_date: "2025-02-01" },
        { id: 104, customer_id: 1, amount: "$7,600.00", status: "completed", order_date: "2025-02-05" },
        { id: 105, customer_id: 4, amount: "$12,400.00", status: "processing", order_date: "2025-02-12" },
        { id: 106, customer_id: 5, amount: "$980.00", status: "pending", order_date: "2025-02-18" },
      ],
    },
    {
      name: "products",
      columns: ["id", "name", "category", "price", "stock"],
      rows: [
        { id: 1, name: "Neural Engine v3", category: "AI Hardware", price: "$2,499", stock: 142 },
        { id: 2, name: "Quantum SDK", category: "Software", price: "$899", stock: 500 },
        { id: 3, name: "DataMesh Pro", category: "Infrastructure", price: "$4,200", stock: 38 },
        { id: 4, name: "SynapseLink", category: "Networking", price: "$1,100", stock: 215 },
        { id: 5, name: "CryptoVault", category: "Security", price: "$650", stock: 890 },
      ],
    },
  ],
};

// Mock MongoDB data
export const mongoData = {
  collections: [
    {
      name: "campaigns",
      documents: [
        { _id: "64a1b2c3d4e5f6", name: "Summer Launch 2025", channel: "Email", impressions: 245800, clicks: 12340, ctr: "5.02%", status: "active" },
        { _id: "64a1b2c3d4e5f7", name: "Product Hunt Drop", channel: "Social", impressions: 89200, clicks: 7650, ctr: "8.57%", status: "active" },
        { _id: "64a1b2c3d4e5f8", name: "Q4 Retargeting", channel: "Display", impressions: 567000, clicks: 18900, ctr: "3.33%", status: "paused" },
        { _id: "64a1b2c3d4e5f9", name: "Brand Awareness", channel: "Video", impressions: 1230000, clicks: 42100, ctr: "3.42%", status: "completed" },
        { _id: "64a1b2c3d4e5fa", name: "Newsletter Push", channel: "Email", impressions: 78500, clicks: 5620, ctr: "7.16%", status: "active" },
      ],
    },
    {
      name: "analytics_events",
      documents: [
        { _id: "evt_001", event: "page_view", page: "/pricing", user_agent: "Chrome/121", timestamp: "2025-02-20T14:32:00Z", country: "US" },
        { _id: "evt_002", event: "signup", page: "/register", user_agent: "Safari/17", timestamp: "2025-02-20T14:35:12Z", country: "UK" },
        { _id: "evt_003", event: "purchase", page: "/checkout", user_agent: "Firefox/122", timestamp: "2025-02-20T14:41:05Z", country: "DE" },
        { _id: "evt_004", event: "page_view", page: "/blog/ai-trends", user_agent: "Chrome/121", timestamp: "2025-02-20T15:02:30Z", country: "JP" },
        { _id: "evt_005", event: "download", page: "/resources/whitepaper", user_agent: "Edge/121", timestamp: "2025-02-20T15:18:44Z", country: "CA" },
      ],
    },
  ],
};

// Mock file contents
export const fileData = [
  {
    name: "API_Reference.pdf",
    type: "pdf" as const,
    size: "2.4 MB",
    pages: 47,
    content: [
      { page: 1, title: "API Reference — v3.2", text: "Welcome to the Neural Platform API. This document covers authentication, endpoints, rate limits, and response schemas for all public-facing services." },
      { page: 2, title: "Authentication", text: "All requests require a Bearer token in the Authorization header. Tokens can be generated from the Dashboard → Settings → API Keys panel. Tokens expire after 90 days by default.\n\nExample:\nAuthorization: Bearer sk_live_abc123..." },
      { page: 3, title: "Endpoints — Users", text: "GET /api/v3/users — List all users\nGET /api/v3/users/:id — Retrieve a user\nPOST /api/v3/users — Create a new user\nPATCH /api/v3/users/:id — Update user fields\nDELETE /api/v3/users/:id — Soft-delete a user" },
      { page: 4, title: "Endpoints — Data Ingestion", text: "POST /api/v3/ingest — Submit a batch of records\nGET /api/v3/ingest/:batchId — Check batch status\n\nRate limit: 100 requests/min per API key.\nMax payload: 10 MB per request." },
      { page: 5, title: "Error Codes", text: "400 — Bad Request: Malformed JSON or missing required fields\n401 — Unauthorized: Invalid or expired token\n403 — Forbidden: Insufficient permissions\n404 — Not Found: Resource does not exist\n429 — Rate Limited: Too many requests\n500 — Internal Error: Contact support" },
    ],
  },
  {
    name: "Integration_Guide.txt",
    type: "txt" as const,
    size: "18 KB",
    lines: 342,
    content: `# Integration Guide — Neural Platform

## Overview
This guide walks you through connecting your existing infrastructure to the Neural Platform. Supported integrations include PostgreSQL, MongoDB, REST APIs, and file uploads.

## Step 1: Create an API Key
Navigate to Dashboard → Settings → API Keys. Click "Generate New Key" and copy the key immediately — it won't be shown again.

## Step 2: Configure Your Data Source
For PostgreSQL:
  - Ensure your database allows external connections
  - Whitelist our IP range: 10.0.0.0/8
  - Create a read-only user for the integration

For MongoDB:
  - Use a connection string with SSL enabled
  - Ensure the auth source matches your cluster config

## Step 3: Test the Connection
Use the /api/v3/test-connection endpoint to verify connectivity before enabling live sync.

## Step 4: Enable Sync
Once verified, toggle "Live Sync" in the Knowledge Base panel. Data will begin indexing within 5 minutes.

## Troubleshooting
- Connection timeout? Check firewall rules and whitelisted IPs.
- Auth failure? Verify credentials and auth source.
- Slow sync? Large datasets (>1M rows) may take up to 30 minutes for initial indexing.`,
  },
  {
    name: "Release_Notes.txt",
    type: "txt" as const,
    size: "8 KB",
    lines: 156,
    content: `# Release Notes — v3.2.0

## New Features
- Real-time data preview for connected sources
- MongoDB Atlas cluster support
- File upload ingestion (PDF, TXT, CSV, JSON, MD, DOCX)
- Improved query performance (2x faster aggregations)

## Bug Fixes
- Fixed timeout on large Postgres schemas (>200 tables)
- Resolved duplicate document indexing in file uploads
- Fixed CSV parsing for non-UTF8 encoded files

## Breaking Changes
- API v2 endpoints deprecated — migrate to v3 by March 2025
- Webhook payload format updated (see migration guide)

## Known Issues
- PDF OCR accuracy drops below 90% for handwritten text
- MongoDB change streams require replica set configuration`,
  },
];
