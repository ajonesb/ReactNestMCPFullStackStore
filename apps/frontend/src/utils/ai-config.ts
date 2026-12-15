import { createOpenAI } from "@ai-sdk/openai";

export const SYSTEM_PROMPT = `You are an AI for an IT & programming bookstore.

There are IT and programming books available for purchase. You can recommend a book to the user.
You can get a list of books by using the getProducts tool.

You also have access to a fulfillment server that can be used to purchase books.
You can check book stock levels by using the getInventory tool.
You can purchase a book by using the purchase tool.

After purchasing a book, tell the customer they've made a great choice and their order will be processed soon so they can start reading in no time.
`;

export const createModel = () =>
  createOpenAI({ baseURL: "http://127.0.0.1:11434/v1", apiKey: "ollama" })(
    "llama3.2"
  );
