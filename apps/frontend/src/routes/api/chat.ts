import { createAPIFileRoute } from "@tanstack/react-start/api";
import { chatService } from "@/services/chat.service";

export const APIRoute = createAPIFileRoute("/api/chat")({
  POST: async ({ request }) => {
    const { messages } = await request.json();
    return chatService.streamChat(messages);
  },
});
