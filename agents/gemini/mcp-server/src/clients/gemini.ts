import { BaseClient } from "./base.js";

export interface GenerateContentResponse {
  candidates: Array<{
    content: { parts: Array<{ text: string }> };
    finishReason: string;
  }>;
  usageMetadata?: {
    promptTokenCount: number;
    candidatesTokenCount: number;
    totalTokenCount: number;
  };
}

export class GeminiClient extends BaseClient {
  constructor(apiKey: string) {
    super(apiKey);
  }

  async generateContent(params: {
    model: string;
    prompt: string;
    systemInstruction?: string;
    temperature?: number;
    maxOutputTokens?: number;
  }): Promise<GenerateContentResponse> {
    const body: any = {
      contents: [{ parts: [{ text: params.prompt }] }],
      generationConfig: {
        temperature: params.temperature ?? 0.7,
        maxOutputTokens: params.maxOutputTokens ?? 1024,
      },
    };
    if (params.systemInstruction) {
      body.systemInstruction = { parts: [{ text: params.systemInstruction }] };
    }
    return this.request({
      method: 'POST',
      path: `/models/${params.model}:generateContent`,
      body,
    });
  }

  async chat(params: {
    model: string;
    messages: Array<{ role: 'user' | 'model'; content: string }>;
    temperature?: number;
  }): Promise<GenerateContentResponse> {
    const contents = params.messages.map(m => ({
      role: m.role,
      parts: [{ text: m.content }],
    }));
    return this.request({
      method: 'POST',
      path: `/models/${params.model}:generateContent`,
      body: {
        contents,
        generationConfig: { temperature: params.temperature ?? 0.7 },
      },
    });
  }

  async analyzeImage(params: {
    model: string;
    prompt: string;
    imageBase64: string;
    mimeType: string;
  }): Promise<GenerateContentResponse> {
    return this.request({
      method: 'POST',
      path: `/models/${params.model}:generateContent`,
      body: {
        contents: [{
          parts: [
            { text: params.prompt },
            { inlineData: { mimeType: params.mimeType, data: params.imageBase64 } },
          ],
        }],
      },
    });
  }

  async embedContent(params: {
    model: string;
    text: string;
    taskType?: string;
  }): Promise<{ embedding: { values: number[] } }> {
    return this.request({
      method: 'POST',
      path: `/models/${params.model}:embedContent`,
      body: {
        model: `models/${params.model}`,
        content: { parts: [{ text: params.text }] },
        taskType: params.taskType,
      },
    });
  }

  async listModels(): Promise<{ models: Array<{ name: string; displayName: string; description: string }> }> {
    return this.request({ method: 'GET', path: '/models' });
  }

  async getModel(model: string): Promise<{ name: string; displayName: string; inputTokenLimit: number; outputTokenLimit: number }> {
    return this.request({ method: 'GET', path: `/models/${model}` });
  }

  async countTokens(params: { model: string; text: string }): Promise<{ totalTokens: number }> {
    return this.request({
      method: 'POST',
      path: `/models/${params.model}:countTokens`,
      body: { contents: [{ parts: [{ text: params.text }] }] },
    });
  }

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.listModels();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
