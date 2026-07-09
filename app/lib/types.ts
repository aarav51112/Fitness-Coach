export type ChatRequest = {
  message: string;
  sessionId: string;
};

export type ChatResponse = {
  reply: string;
  sessionId: string;
};

export type ChatErrorResponse = {
  error: string;
};
