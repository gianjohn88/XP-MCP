export const TOOLS = [
  {
    name: "gemini_generate_content",
    description: "Generate text content using Gemini.",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Model name (gemini-1.5-pro, gemini-1.5-flash)" },
        prompt: { type: "string", description: "The prompt to generate from" },
        systemInstruction: { type: "string", description: "System instruction" },
        temperature: { type: "number", description: "Temperature (0-2)" },
        maxOutputTokens: { type: "number", description: "Max output tokens" },
      },
      required: ["model", "prompt"],
    },
  },
  {
    name: "gemini_chat",
    description: "Multi-turn conversation with Gemini.",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Model name" },
        messages: { type: "array", items: { type: "object", properties: { role: { type: "string" }, content: { type: "string" } } }, description: "Chat messages" },
        temperature: { type: "number", description: "Temperature" },
      },
      required: ["model", "messages"],
    },
  },
  {
    name: "gemini_analyze_image",
    description: "Analyze an image with Gemini.",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Model name" },
        prompt: { type: "string", description: "Question about the image" },
        imageBase64: { type: "string", description: "Base64 encoded image" },
        mimeType: { type: "string", description: "Image MIME type (image/jpeg, image/png)" },
      },
      required: ["model", "prompt", "imageBase64", "mimeType"],
    },
  },
  {
    name: "gemini_embed_content",
    description: "Generate text embeddings.",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Embedding model (text-embedding-004)" },
        text: { type: "string", description: "Text to embed" },
        taskType: { type: "string", description: "Task type (RETRIEVAL_QUERY, RETRIEVAL_DOCUMENT, etc.)" },
      },
      required: ["model", "text"],
    },
  },
  {
    name: "gemini_list_models",
    description: "List available Gemini models.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "gemini_get_model",
    description: "Get model details.",
    inputSchema: {
      type: "object",
      properties: { model: { type: "string", description: "Model name" } },
      required: ["model"],
    },
  },
  {
    name: "gemini_count_tokens",
    description: "Count tokens in text.",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Model name" },
        text: { type: "string", description: "Text to count tokens" },
      },
      required: ["model", "text"],
    },
  },
  {
    name: "gemini_health_check",
    description: "Check Gemini API health.",
    inputSchema: { type: "object", properties: {} },
  },
];
