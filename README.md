# MCP Client & Server — AI IT Bookstore (NestJS + TanStack Start)

A full-stack e-commerce reference application demonstrating how to integrate an AI shopping assistant with microservices using the **Model Context Protocol (MCP)**, **NestJS**, **TanStack Start**, **Vercel AI SDK**, and a local **Ollama** LLM.

Shoppers can browse IT, programming, and AI books, ask the AI assistant for recommendations (rendered as interactive Generative UI cards), check real-time inventory, and place orders—while an Admin dashboard reflects stock changes and new orders immediately.

<img width="1892" height="929" alt="image" src="https://github.com/user-attachments/assets/bb550cf9-79c2-4e81-b995-5c7fbba84a2c" />


---

## Architecture Overview

The monorepo is managed with **pnpm workspaces** and **Nx**, running five independent services:

| Service | Port | Stack | Responsibility |
| :--- | :---: | :--- | :--- |
| **`frontend`** | `3000` | TanStack Start, React 19, Vercel AI SDK | Customer storefront, AI Assistant chat UI, and **MCP Client** host |
| **`admin`** | `3001` | TanStack Start, TanStack Table | Operations dashboard for live inventory and order history |
| **`fulfillment-api`** | `8080` | NestJS 11 (Express) | Transactional inventory & order management service |
| **`mcp-order-server`** | `8081` | NestJS 11, `@modelcontextprotocol/sdk`, Zod | **MCP Server** (SSE & stdio) exposing fulfillment actions as AI tools |
| **`products-api`** | `8082` | NestJS 11 (Express) | Book catalog REST API with Open Library cover URLs |

```mermaid
flowchart TB
    Browser["Browser (Storefront + AI Assistant)"]
    AdminUI["Browser (Admin Dashboard)"]
    Ollama["Ollama Local LLM (llama3.2 :11434/v1)"]

    Frontend["frontend (:3000)\nTanStack Start + Vercel AI SDK\n• Local Tools: getProducts, recommendBook (UI)\n• MCP Client (SSE)"]
    Admin["admin (:3001)\nTanStack Start + TanStack Table"]

    McpServer["mcp-order-server (:8081)\nNestJS MCP Server (SSE / stdio)\n• Tools: getOrders, getInventory, purchase"]
    Fulfillment["fulfillment-api (:8080)\nNestJS REST API\n• /inventory, /orders, /purchase"]
    Products["products-api (:8082)\nNestJS REST API\n• /products + static images"]

    Browser <--> Frontend
    AdminUI <--> Admin

    Frontend <-->|"OpenAI-compatible API\nstreamText (maxSteps: 10)"| Ollama
    Frontend -->|"HTTP GET /products"| Products
    Frontend <-->|"MCP over SSE\n(/sse + /messages)"| McpServer

    McpServer -->|"HTTP REST"| Fulfillment
    Fulfillment -->|"Lazy catalog init"| Products

    Admin -->|"HTTP REST"| Products
    Admin -->|"HTTP REST"| Fulfillment
```

---

## How the Layers Work

### 1. Backend Microservices (NestJS)

Each backend follows a modular NestJS MVC + Dependency Injection structure with Jest unit tests:

* **`apps/products-api`** (`:8082`)
  * `ProductsController` exposes `GET /products` (with optional `?q=` keyword search and `?category=` filter) and `GET /products/:id`, delegating to `ProductsService`.
  * Serves a curated 22-book catalog focused on **AI & LLMs**, plus **Full Stack**, **Frontend**, **Programming Languages**, and **Architecture & Craft**, with verified Open Library cover URLs (`https://covers.openlibrary.org/b/isbn/<isbn>-L.jpg`).
* **`apps/fulfillment-api`** (`:8080`)
  * `FulfillmentController` exposes `GET /inventory`, `GET /orders`, and `POST /purchase`.
  * `FulfillmentService` owns in-memory inventory/orders state and lazily initializes it by fetching the catalog through an injectable `ProductsClientService` (`PRODUCTS_API_URL`, default `http://127.0.0.1:8082`).
  * Validates stock and payloads using NestJS `BadRequestException` and `NotFoundException`.
* **`apps/mcp-order-server`** (`:8081` & `stdio`)
  * **Transport (`McpController`)**: Exposes `GET /sse` and `POST /messages?sessionId=...`.
  * **Session Management (`McpSessionService`)**: Tracks per-client `{ transport, server }` sessions in a `Map`, passes `req.body` as the third argument to `SSEServerTransport.handlePostMessage()` (required because NestJS's Express JSON middleware pre-parses the body stream), and closes sessions cleanly on `OnModuleDestroy`.
  * **Tool Registration (`OrderToolsService` + `McpServerFactory`)**: Registers three Zod-validated MCP tools backed by an injectable `FulfillmentClientService` (`FULFILLMENT_API_URL`, default `http://127.0.0.1:8080`):
    * `getOrders` — Fetches all orders.
    * `getInventory` — Fetches current stock joined with book details.
    * `purchase` — Places an order (`customerName`, `items: [{ bookId, quantity }]`), with `z.preprocess` + `z.coerce.number()` coercion for local LLM resilience.
  * **Stdio Entrypoint (`src/stdio.ts`)**: Boots a headless NestJS DI container (`NestFactory.createApplicationContext`) wired to `StdioServerTransport` for local CLI/IDE MCP clients.

#### Why `*Service` vs. `*ClientService`?
Across the NestJS backends, we follow a consistent microservice naming pattern:
* **`*Service`** (e.g., `ProductsService`, `FulfillmentService`) **owns domain logic and state** inside its microservice.
* **`*ClientService`** (e.g., `ProductsClientService`, `FulfillmentClientService`) is a **thin, injectable HTTP proxy** that calls another microservice over the network—mirroring the target service's method names (`getOrders`, `getInventory`, `purchase`) with zero business logic.

This keeps `mcp-order-server` decoupled as a pure protocol adapter over `fulfillment-api` (mirroring real-world systems where an existing backend is wrapped by MCP without modifying it) and makes every service trivial to unit test by mocking its injected `*ClientService`.

### 2. Frontend Storefront, Service Layer & AI Host (`apps/frontend`)

The frontend is organized into a clean, DRY service-oriented structure:
* **Config & Types (`src/config/env.ts`, `src/types/book.ts`)**: Centralized service URLs/model config and shared `Book` / `BookCategory` types.
* **Services (`src/services/`)**:
  * `books.service.ts` — `BooksService` (`getAll`, `getById`) plus TanStack Query `booksQueryOptions` / `bookByIdQueryOptions`.
  * `mcp.service.ts` — `McpService.connectOrderTools()` manages the SSE `experimental_createMCPClient` connection and exposes a safe `close()` handle.
  * `chat.service.ts` — Single `ChatService.streamChat()` entrypoint used by `POST /api/chat` (configured against Ollama `llama3.2` with `maxSteps: 10`), merging three tool classes and closing the MCP SSE session in `onFinish`:
    1. **Remote MCP Tools** (`getOrders`, `getInventory`, `purchase`) discovered dynamically from `mcp-order-server:8081/sse`.
    2. **Local Server Tool** (`getProducts`) calling `booksService.getAll({ q, category })`.
    3. **Client-Side Generative UI Tool** (`recommendBook`) defined without an `execute` handler so `ChatMessages` renders an interactive `<BookRecommendation />` card backed by TanStack Query.
* **Discovery UI & Shared Components**:
  * `hooks/useBookCatalog.ts` + `components/books/` (`CatalogToolbar`, `BookShelf`, `BookCard`) power live search, trending topic chips, category filters, sorting, and curated shelves (**Latest in AI & Tech**, **Books We Think You'll Love**, **Most Popular in AI & Technology**).
  * `components/chat/` (`ChatMessages`, `ChatComposer`, `AIAssistant`, `BookRecommendation`) are shared between the header AI drawer and the full-page `/chat` route.

### 3. Admin Dashboard (`apps/admin`)

Connects directly to `products-api` and `fulfillment-api` to display live inventory counts (`/`) and a paginated orders table (`/orders`), allowing immediate verification of AI-driven purchases.

---

## Getting Started

### Prerequisites

* **Node.js** `>= 20` (tested on Node `22`)
* **pnpm** `>= 10`
* **Ollama** installed locally with the `llama3.2` model pulled (required for the AI chat assistant):
  ```bash
  ollama pull llama3.2
  ollama serve
  ```

### Install Dependencies

```bash
pnpm install
```

### Run Everything (Development)

Starts all 5 services in parallel via Nx:

```bash
pnpm dev
```

Once running, open:
* **Storefront & AI Assistant**: [http://localhost:3000](http://localhost:3000)
* **Admin Dashboard (Inventory & Orders)**: [http://localhost:3001](http://localhost:3001)
* **Products API**: [http://localhost:8082/products](http://localhost:8082/products)
* **Fulfillment API**: [http://localhost:8080/inventory](http://localhost:8080/inventory)
* **MCP SSE Endpoint**: [http://localhost:8081/sse](http://localhost:8081/sse)

---

## Testing & Building the NestJS Backends

### Run Unit & MCP Protocol Tests

All three NestJS apps use **Jest** and `@nestjs/testing`. `mcp-order-server` also exercises the full MCP `listTools` and `callTool` protocol over `InMemoryTransport`.

```bash
# Test all three NestJS backends
pnpm --filter products-api --filter fulfillment-api --filter mcp-order-server run test

# Or test an individual service
pnpm --filter mcp-order-server run test
```

### Production Builds

```bash
pnpm --filter products-api --filter fulfillment-api --filter mcp-order-server run build
```

### Running the MCP Server Over `stdio`

To connect an external desktop/CLI MCP host (e.g., Claude Desktop, Cursor, or MCP Inspector) over `stdio`:

```bash
pnpm --filter mcp-order-server run build
pnpm --filter mcp-order-server run start:stdio
```

---

## Environment Variables (Optional)

| Service | Variable | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `products-api` | `PORT` | `8082` | HTTP listening port |
| `fulfillment-api` | `PORT` | `8080` | HTTP listening port |
| `fulfillment-api` | `PRODUCTS_API_URL` | `http://127.0.0.1:8082` | Upstream catalog URL |
| `mcp-order-server` | `PORT` | `8081` | HTTP/SSE listening port |
| `mcp-order-server` | `FULFILLMENT_API_URL` | `http://127.0.0.1:8080` | Upstream fulfillment API URL |
| `frontend` | `PRODUCTS_API_URL` | `http://127.0.0.1:8082` | Catalog API base URL |
| `frontend` | `MCP_SSE_URL` | `http://127.0.0.1:8081/sse` | MCP server SSE endpoint |
| `frontend` | `OLLAMA_BASE_URL` | `http://127.0.0.1:11434/v1` | OpenAI-compatible LLM endpoint |
| `frontend` | `OLLAMA_MODEL` | `llama3.2` | Model name used by `ChatService` |

---

## Credits

Originally inspired by [Jack Herrington's MCP tutorial on YouTube](https://www.youtube.com/watch?v=eD0uBLr-eP8), and extended here with NestJS backend microservices, Jest unit & MCP protocol tests, local LLM tool-call resilience, and an IT & AI Bookstore domain.
