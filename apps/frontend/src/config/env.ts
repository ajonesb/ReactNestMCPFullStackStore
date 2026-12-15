export const env = {
  productsApiUrl:
    (typeof process !== "undefined" && process.env.PRODUCTS_API_URL) ||
    "http://127.0.0.1:8082",
  mcpSseUrl:
    (typeof process !== "undefined" && process.env.MCP_SSE_URL) ||
    "http://127.0.0.1:8081/sse",
  ollamaBaseUrl:
    (typeof process !== "undefined" && process.env.OLLAMA_BASE_URL) ||
    "http://127.0.0.1:11434/v1",
  ollamaModel:
    (typeof process !== "undefined" && process.env.OLLAMA_MODEL) || "llama3.2",
} as const;
